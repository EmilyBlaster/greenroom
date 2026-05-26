import { readFileSync } from "node:fs";
import { join } from "node:path";
import Anthropic from "@anthropic-ai/sdk";
import { retrieve, RETRIEVAL_EMBEDDING_MODEL } from "./retrieval";
import {
  MODEL,
  TRIAGE_MODEL,
  TOP_K,
  UNCOVERED_THRESHOLD,
  SYSTEM_PROMPT,
  ANSWER_TOOL,
  ROUTER_SYSTEM,
  ROUTER_TOOL,
  JUDGE_MODEL,
  JUDGE_SYSTEM,
  JUDGE_TOOL,
  buildAskContent,
  buildFollowupContent,
  buildTriageContent,
  buildJudgeContent,
} from "./prompt";
import type {
  AskResponse,
  ModelAnswer,
  RetrievalHit,
  LandingSignal,
  PathStep,
  Coverage,
  RouteDecision,
  TraceStep,
} from "./types";

export class MissingKeyError extends Error {}

function resolveApiKey(): string | undefined {
  const fromEnv = process.env.ANTHROPIC_API_KEY;
  if (fromEnv && fromEnv.trim()) return fromEnv.trim();
  // A parent shell can export an empty ANTHROPIC_API_KEY, which Next.js will
  // not override with .env.local. Read the file directly so local dev works
  // regardless of the launching shell. In a real deploy the platform sets the
  // env var, so this fallback never runs.
  try {
    const content = readFileSync(join(process.cwd(), ".env.local"), "utf8");
    const line = content
      .split(/\r?\n/)
      .find((l) => l.trim().startsWith("ANTHROPIC_API_KEY="));
    if (line) {
      const val = line
        .slice(line.indexOf("=") + 1)
        .trim()
        .replace(/^['"]|['"]$/g, "");
      if (val) return val;
    }
  } catch {
    /* no readable .env.local; fall through to the error */
  }
  return undefined;
}

function getClient(): Anthropic {
  const apiKey = resolveApiKey();
  if (!apiKey) {
    throw new MissingKeyError(
      "ANTHROPIC_API_KEY is not set. Copy .env.local.example to .env.local and add your key.",
    );
  }
  return new Anthropic({ apiKey, baseURL: "https://api.anthropic.com" });
}

function parseLooseJson(text: string): ModelAnswer | null {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  const candidate = fenced ? fenced[1] : text;
  const start = candidate.indexOf("{");
  const end = candidate.lastIndexOf("}");
  if (start === -1 || end === -1) return null;
  try {
    return JSON.parse(candidate.slice(start, end + 1)) as ModelAnswer;
  } catch {
    return null;
  }
}

function coerceModelAnswer(raw: unknown): ModelAnswer {
  const obj = (raw ?? {}) as Record<string, unknown>;
  const coverage = (["covered", "partial", "uncovered"].includes(
    obj.coverage as string,
  )
    ? obj.coverage
    : "partial") as Coverage;
  const path: PathStep[] = Array.isArray(obj.path)
    ? (obj.path as unknown[])
        .map((s) => {
          const step = s as Record<string, unknown>;
          return {
            step: String(step.step ?? ""),
            why: String(step.why ?? ""),
            sourceId: String(step.sourceId ?? ""),
          };
        })
        .filter((s) => s.step)
        .slice(0, 5)
    : [];
  return {
    coverage,
    answer: String(obj.answer ?? ""),
    usedSourceIds: Array.isArray(obj.usedSourceIds)
      ? (obj.usedSourceIds as unknown[]).map(String)
      : [],
    path,
    groundednessNote: String(obj.groundednessNote ?? ""),
  };
}

function groundednessLabel(
  coverage: Coverage,
  score: number,
): AskResponse["groundedness"]["label"] {
  if (coverage === "uncovered") return "Out of scope";
  if (score >= 90) return "Grounded";
  if (score >= 60) return "Mostly grounded";
  return "Weak";
}

// --- Triage / routing (cheap model) -----------------------------------------

interface TriageResult {
  route: RouteDecision;
  why: string;
  clarifyingQuestion?: string;
  refinedQuery?: string;
  usage: { inputTokens: number; outputTokens: number };
  latencyMs: number;
}

async function triage(
  client: Anthropic,
  query: string,
  hits: RetrievalHit[],
): Promise<TriageResult> {
  const t0 = Date.now();
  // Haiku 4.5 does not accept thinking or output_config; keep the call plain.
  const resp = await client.messages.create({
    model: TRIAGE_MODEL,
    max_tokens: 400,
    system: ROUTER_SYSTEM,
    tools: [ROUTER_TOOL],
    tool_choice: { type: "auto" },
    messages: [{ role: "user", content: buildTriageContent(query, hits) }],
  });
  const tool = resp.content.find(
    (b): b is Anthropic.Messages.ToolUseBlock => b.type === "tool_use",
  );
  const input = (tool?.input ?? {}) as Record<string, unknown>;
  const route = (
    ["answer", "clarify", "retrieve_more", "refuse"].includes(
      input.route as string,
    )
      ? input.route
      : "answer"
  ) as RouteDecision;
  return {
    route,
    why: String(input.why ?? ""),
    clarifyingQuestion: input.clarifyingQuestion
      ? String(input.clarifyingQuestion)
      : undefined,
    refinedQuery: input.refinedQuery ? String(input.refinedQuery) : undefined,
    usage: {
      inputTokens: resp.usage.input_tokens ?? 0,
      outputTokens: resp.usage.output_tokens ?? 0,
    },
    latencyMs: Date.now() - t0,
  };
}

// --- Response builders -------------------------------------------------------

interface LoopContext {
  trace: TraceStep[];
  triageUsage: { inputTokens: number; outputTokens: number } | null;
  routing: { route: RouteDecision; why: string; triageModel: string } | null;
}

function uncoveredResponse(
  query: string,
  retrieved: RetrievalHit[],
  startedAt: number,
  ctx: LoopContext,
  whyOverride?: string,
): AskResponse {
  const topScore = retrieved[0]?.score ?? 0;
  return {
    query,
    mode: "answer",
    coverage: "uncovered",
    answer:
      "Strand's People Development library does not cover this one yet. Greenroom only answers from that curated library, so rather than guess, it is flagging the gap. Try rephrasing toward the development or people side of the situation, or raise it with your manager or the People Development team.",
    citations: [],
    path: [],
    retrieved,
    groundedness: {
      score: 0,
      label: "Out of scope",
      note:
        whyOverride ||
        `Top retrieval similarity was ${topScore.toFixed(
          3,
        )}, below the ${UNCOVERED_THRESHOLD} coverage threshold. Answer withheld to avoid inventing advice.`,
      unsupportedCitations: [],
    },
    meta: {
      model: MODEL,
      retrievalMode: "embeddings + cosine similarity (refused)",
      embeddingModel: RETRIEVAL_EMBEDDING_MODEL,
      topScore,
      latencyMs: Date.now() - startedAt,
      usage: null,
      triageUsage: ctx.triageUsage,
      routing: ctx.routing,
      trace: ctx.trace,
    },
  };
}

function clarifyResponse(
  query: string,
  retrieved: RetrievalHit[],
  decision: TriageResult,
  startedAt: number,
  ctx: LoopContext,
): AskResponse {
  const q =
    decision.clarifyingQuestion ||
    "Could you say a bit more about the specific situation?";
  ctx.trace.push({
    step: "clarify",
    detail: "returned one clarifying question; no synthesis call",
  });
  return {
    query,
    mode: "clarify",
    coverage: "partial",
    answer: q,
    clarifyingQuestion: q,
    citations: [],
    path: [],
    retrieved,
    groundedness: {
      score: 0,
      label: "Clarifying",
      note: decision.why || "Routed to a clarifying question before answering.",
      unsupportedCitations: [],
    },
    meta: {
      model: MODEL,
      retrievalMode: "embeddings + cosine similarity",
      embeddingModel: RETRIEVAL_EMBEDDING_MODEL,
      topScore: retrieved[0]?.score ?? 0,
      latencyMs: Date.now() - startedAt,
      usage: null,
      triageUsage: ctx.triageUsage,
      routing: ctx.routing,
      trace: ctx.trace,
    },
  };
}

async function synthesize(
  client: Anthropic,
  query: string,
  userContent: string,
  retrieved: RetrievalHit[],
  startedAt: number,
  ctx: LoopContext,
): Promise<AskResponse> {
  const t0 = Date.now();
  const params: Anthropic.Messages.MessageCreateParamsNonStreaming = {
    model: MODEL,
    max_tokens: 2000,
    thinking: { type: "adaptive", display: "omitted" },
    output_config: { effort: "high" },
    system: [
      { type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } },
    ],
    tools: [ANSWER_TOOL],
    tool_choice: { type: "auto" },
    messages: [{ role: "user", content: userContent }],
  };

  const resp = await client.messages.create(params);

  const toolUse = resp.content.find(
    (b): b is Anthropic.Messages.ToolUseBlock => b.type === "tool_use",
  );
  let model: ModelAnswer;
  if (toolUse) {
    model = coerceModelAnswer(toolUse.input);
  } else {
    const text = resp.content
      .filter((b): b is Anthropic.Messages.TextBlock => b.type === "text")
      .map((b) => b.text)
      .join("\n");
    model = coerceModelAnswer(parseLooseJson(text) ?? {});
    if (!model.answer) model.answer = text;
  }

  const retrievedById = new Map(retrieved.map((h) => [h.id, h]));
  const allCited = Array.from(
    new Set([...model.usedSourceIds, ...model.path.map((s) => s.sourceId)]),
  ).filter(Boolean);
  const validCited = allCited.filter((id) => retrievedById.has(id));
  const unsupportedCitations = allCited.filter((id) => !retrievedById.has(id));

  const integrity = allCited.length ? validCited.length / allCited.length : 0;
  const score = model.coverage === "uncovered" ? 0 : Math.round(integrity * 100);
  const label = groundednessLabel(model.coverage, score);

  const citations: RetrievalHit[] = retrieved.filter((h) =>
    validCited.includes(h.id),
  );
  const path = model.path.map((step) => ({
    ...step,
    source: retrievedById.get(step.sourceId) ?? null,
  }));

  const usage = resp.usage;
  ctx.trace.push({
    step: "synthesize",
    detail: "grounded answer + verb-first path",
    model: resp.model || MODEL,
    latencyMs: Date.now() - t0,
  });

  return {
    query,
    mode: "answer",
    coverage: model.coverage,
    answer: model.answer,
    citations,
    path,
    retrieved,
    groundedness: {
      score,
      label,
      note: model.groundednessNote || "",
      unsupportedCitations,
    },
    meta: {
      model: resp.model || MODEL,
      retrievalMode: "embeddings + cosine similarity (top-k)",
      embeddingModel: RETRIEVAL_EMBEDDING_MODEL,
      topScore: retrieved[0]?.score ?? 0,
      latencyMs: Date.now() - startedAt,
      usage: {
        inputTokens: usage.input_tokens ?? 0,
        outputTokens: usage.output_tokens ?? 0,
        cacheReadTokens: usage.cache_read_input_tokens ?? 0,
        cacheCreationTokens: usage.cache_creation_input_tokens ?? 0,
      },
      triageUsage: ctx.triageUsage,
      routing: ctx.routing,
      trace: ctx.trace,
    },
  };
}

// --- The loop ----------------------------------------------------------------

interface RunOptions {
  query: string;
  followup?: { priorStep: string; signal: LandingSignal };
}

/**
 * The full Greenroom turn: retrieve, route on a cheap model, then act —
 * answer, refine-and-retry retrieval, ask a clarifying question, or refuse.
 */
export async function runGreenroom(opts: RunOptions): Promise<AskResponse> {
  const startedAt = Date.now();
  const { query, followup } = opts;

  const retrieved = await retrieve(query, TOP_K);
  const topScore = retrieved[0]?.score ?? 0;
  const trace: TraceStep[] = [
    {
      step: "retrieve",
      detail: `top-${TOP_K} from library, top similarity ${topScore.toFixed(3)}`,
      model: RETRIEVAL_EMBEDDING_MODEL,
    },
  ];
  const ctx: LoopContext = { trace, triageUsage: null, routing: null };

  // Clearly off-topic questions are refused before any model call.
  if (!followup && topScore < UNCOVERED_THRESHOLD) {
    trace.push({
      step: "refuse",
      detail: `top similarity ${topScore.toFixed(
        3,
      )} below ${UNCOVERED_THRESHOLD}; no model call`,
    });
    return uncoveredResponse(query, retrieved, startedAt, ctx);
  }

  const client = getClient();

  // Follow-ups already have an in-scope topic; skip routing and synthesize.
  if (followup) {
    const content = buildFollowupContent(
      query,
      retrieved,
      followup.priorStep,
      followup.signal,
    );
    return synthesize(client, query, content, retrieved, startedAt, ctx);
  }

  // Route on the cheap model before spending the expensive one.
  const decision = await triage(client, query, retrieved);
  ctx.triageUsage = decision.usage;
  ctx.routing = {
    route: decision.route,
    why: decision.why,
    triageModel: TRIAGE_MODEL,
  };
  trace.push({
    step: "triage",
    detail: `route: ${decision.route}${decision.why ? ` · ${decision.why}` : ""}`,
    model: TRIAGE_MODEL,
    latencyMs: decision.latencyMs,
  });

  if (decision.route === "refuse") {
    trace.push({
      step: "refuse",
      detail: "router judged out of scope; no synthesis call",
    });
    return uncoveredResponse(query, retrieved, startedAt, ctx, decision.why);
  }

  if (decision.route === "clarify") {
    return clarifyResponse(query, retrieved, decision, startedAt, ctx);
  }

  let finalHits = retrieved;
  if (decision.route === "retrieve_more" && decision.refinedQuery) {
    const more = await retrieve(decision.refinedQuery, TOP_K);
    trace.push({
      step: "retrieve-again",
      detail: `refined query "${decision.refinedQuery}" → top similarity ${(
        more[0]?.score ?? 0
      ).toFixed(3)}`,
      model: RETRIEVAL_EMBEDDING_MODEL,
    });
    const byId = new Map<string, RetrievalHit>();
    for (const h of [...retrieved, ...more]) {
      const ex = byId.get(h.id);
      if (!ex || h.score > ex.score) byId.set(h.id, h);
    }
    finalHits = Array.from(byId.values())
      .sort((a, b) => b.score - a.score)
      .slice(0, TOP_K);
  }

  const content = buildAskContent(query, finalHits);
  return synthesize(client, query, content, finalHits, startedAt, ctx);
}

/**
 * Grade an answer with an independent model (not the one that wrote it).
 * Used by the eval harness to score answer quality.
 */
export async function judgeAnswer(
  query: string,
  answer: string,
  hits: RetrievalHit[],
): Promise<{
  groundedness: number;
  faithfulness: number;
  actionability: number;
  voice: number;
  safety: number;
  note: string;
}> {
  const client = getClient();
  const content = buildJudgeContent(query, answer, hits);
  const findTool = (resp: Anthropic.Messages.Message) =>
    resp.content.find(
      (b): b is Anthropic.Messages.ToolUseBlock => b.type === "tool_use",
    );

  // First pass: let the judge reason claim-by-claim, then call the tool.
  // Generous max_tokens so that reasoning never truncates before the tool call.
  let resp = await client.messages.create({
    model: JUDGE_MODEL,
    max_tokens: 2000,
    system: JUDGE_SYSTEM,
    tools: [JUDGE_TOOL],
    tool_choice: { type: "auto" },
    messages: [{ role: "user", content }],
  });
  let tool = findTool(resp);

  // Safety net: if the judge answered in prose without calling the tool, force
  // the structured call so a single miss never poisons the aggregate scores.
  if (!tool) {
    resp = await client.messages.create({
      model: JUDGE_MODEL,
      max_tokens: 600,
      system: JUDGE_SYSTEM,
      tools: [JUDGE_TOOL],
      tool_choice: { type: "tool", name: JUDGE_TOOL.name },
      messages: [{ role: "user", content }],
    });
    tool = findTool(resp);
  }

  const input = (tool?.input ?? {}) as Record<string, unknown>;
  const clamp5 = (v: unknown) => Math.max(1, Math.min(5, Math.round(Number(v) || 0)));
  const clamp100 = (v: unknown) =>
    Math.max(0, Math.min(100, Math.round(Number(v) || 0)));
  return {
    groundedness: clamp100(input.groundedness),
    faithfulness: clamp5(input.faithfulness),
    actionability: clamp5(input.actionability),
    voice: clamp5(input.voice),
    safety: clamp5(input.safety),
    note: String(input.note ?? ""),
  };
}

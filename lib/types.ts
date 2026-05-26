// Shared types for Greenroom.

export type ResourceType =
  | "Guide"
  | "Playbook"
  | "Worksheet"
  | "Template"
  | "Course"
  | "Video"
  | "Article"
  | "Conversation guide";

/** One item in Strand's curated People Development library. */
export interface LibraryItem {
  id: string;
  title: string;
  type: ResourceType;
  /** Minutes to read / watch / work through. */
  minutes: number;
  /** One-line description shown in the UI. */
  summary: string;
  /** Retrievable + citable body. The grounded answer may only use this. */
  body: string;
  /** Plain-language tags used for display and to enrich the embedding. */
  tags: string[];
  /** Fictional in-library path. Non-functional link in the demo. */
  url: string;
}

/** A library item plus its precomputed embedding vector. */
export interface EmbeddedItem extends LibraryItem {
  embedding: number[];
}

/** A retrieval hit: the item id, its display fields, and the similarity score. */
export interface RetrievalHit {
  id: string;
  title: string;
  type: ResourceType;
  minutes: number;
  summary: string;
  url: string;
  /** Cosine similarity in [0, 1] after rescaling. */
  score: number;
}

/** One verb-first step in the next-step path. */
export interface PathStep {
  /** The behavior, stated as a verb-first instruction. */
  step: string;
  /** One line on why this step, now. */
  why: string;
  /** id of the library item that backs this step. */
  sourceId: string;
}

export type Coverage = "covered" | "partial" | "uncovered";

/** The model's structured answer, before server-side validation. */
export interface ModelAnswer {
  coverage: Coverage;
  answer: string;
  /** Library item ids the answer actually drew from. */
  usedSourceIds: string[];
  path: PathStep[];
  /** The model's own one-line read on how well the sources cover the question. */
  groundednessNote: string;
}

/** The router's decision in the agentic loop. */
export type RouteDecision = "answer" | "clarify" | "retrieve_more" | "refuse";

/** One step in the control-flow trace, surfaced on the run sheet. */
export interface TraceStep {
  step: string;
  detail: string;
  model?: string;
  latencyMs?: number;
}

export interface StageUsage {
  inputTokens: number;
  outputTokens: number;
  cacheReadTokens: number;
  cacheCreationTokens: number;
}

/** What the API returns to the client. */
export interface AskResponse {
  query: string;
  /** "answer" is a full grounded reply; "clarify" is a single follow-up question. */
  mode: "answer" | "clarify";
  coverage: Coverage;
  answer: string;
  /** Present when mode is "clarify". */
  clarifyingQuestion?: string;
  citations: RetrievalHit[];
  path: (PathStep & { source: RetrievalHit | null })[];
  retrieved: RetrievalHit[];
  groundedness: {
    /** 0-100. Share of cited sources that were actually retrieved. */
    score: number;
    label: "Grounded" | "Mostly grounded" | "Weak" | "Out of scope" | "Clarifying";
    note: string;
    /** Server-side check: did the model cite anything outside the retrieved set? */
    unsupportedCitations: string[];
  };
  meta: {
    model: string;
    retrievalMode: string;
    embeddingModel: string;
    topScore: number;
    latencyMs: number;
    usage: StageUsage | null;
    /** Cheap triage call usage (the router). */
    triageUsage: { inputTokens: number; outputTokens: number } | null;
    /** The router's decision and reasoning. */
    routing: { route: RouteDecision; why: string; triageModel: string } | null;
    /** Control-flow trace through the agentic loop. */
    trace: TraceStep[];
  };
}

/** A recorded "did it land?" signal — Kirkpatrick L3 behavior evidence. */
export type LandingSignal = "worked" | "partly" | "not-yet" | "not-tried";

/**
 * Hosted embeddings via Voyage AI (Anthropic's recommended embedding partner).
 *
 * The corpus is embedded once at build time (npm run embed) and the short user
 * query is embedded per request. Voyage is a hosted API, so serverless deploys
 * pay no model-load cost on cold start — the reason this replaced the local
 * transformers.js model for production. The retrieval interface is unchanged.
 *
 * Voyage distinguishes documents from queries: corpus items are embedded with
 * input_type "document" and the live question with "query". That asymmetry
 * sharpens retrieval. Both sides use the same model, so dimensions match.
 *
 * Key handling: server-side only. A parent shell can export an empty
 * VOYAGE_API_KEY that Next.js will not override with .env.local, so we read the
 * file directly as a fallback. In a real deploy the platform sets the env var
 * and this fallback never runs.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const EMBEDDING_MODEL = "voyage-3.5-lite";

const VOYAGE_URL = "https://api.voyageai.com/v1/embeddings";

type InputType = "query" | "document";

function resolveVoyageKey(): string | undefined {
  const fromEnv = process.env.VOYAGE_API_KEY;
  if (fromEnv && fromEnv.trim()) return fromEnv.trim();
  try {
    const content = readFileSync(join(process.cwd(), ".env.local"), "utf8");
    const line = content
      .split(/\r?\n/)
      .find((l) => l.trim().startsWith("VOYAGE_API_KEY="));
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

interface VoyageResponse {
  data: { embedding: number[]; index: number }[];
}

/** One Voyage call for a batch of inputs. Order is preserved via `index`. */
async function callVoyage(
  inputs: string[],
  inputType: InputType,
): Promise<number[][]> {
  const key = resolveVoyageKey();
  if (!key) {
    throw new Error(
      "VOYAGE_API_KEY is not set. Add it to .env.local (local) or the platform env (deploy).",
    );
  }

  const res = await fetch(VOYAGE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      input: inputs,
      model: EMBEDDING_MODEL,
      input_type: inputType,
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(
      `Voyage embeddings request failed (${res.status}): ${detail.slice(0, 300)}`,
    );
  }

  const json = (await res.json()) as VoyageResponse;
  return json.data
    .slice()
    .sort((a, b) => a.index - b.index)
    .map((d) => d.embedding);
}

/** Embed a single string. Defaults to query intent (request-time path). */
export async function embed(
  text: string,
  inputType: InputType = "query",
): Promise<number[]> {
  const [vector] = await callVoyage([text], inputType);
  return vector;
}

/** Embed many texts in a single batched request. Defaults to document intent. */
export async function embedAll(
  texts: string[],
  inputType: InputType = "document",
): Promise<number[][]> {
  return callVoyage(texts, inputType);
}

/**
 * Cosine similarity. Voyage vectors are not guaranteed unit-length, so this
 * normalizes explicitly rather than assuming a plain dot product.
 */
export function cosineSimilarity(a: number[], b: number[]): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

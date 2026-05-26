import { embed, cosineSimilarity, EMBEDDING_MODEL } from "./embeddings";
import { LIBRARY_BY_ID } from "./library";
import type { RetrievalHit } from "./types";
import embeddingData from "./library-embeddings.json";

interface EmbeddingFile {
  model: string;
  dim: number;
  generatedAt: string;
  items: { id: string; embedding: number[] }[];
}

const DATA = embeddingData as EmbeddingFile;

export const RETRIEVAL_EMBEDDING_MODEL = DATA.model || EMBEDDING_MODEL;

/**
 * Retrieve the most similar library items for a query.
 * Returns hits sorted by cosine similarity, highest first.
 */
export async function retrieve(
  query: string,
  topK = 4,
): Promise<RetrievalHit[]> {
  const queryVector = await embed(query);

  const scored = DATA.items
    .map(({ id, embedding }) => {
      const item = LIBRARY_BY_ID[id];
      if (!item) return null;
      const score = cosineSimilarity(queryVector, embedding);
      const hit: RetrievalHit = {
        id: item.id,
        title: item.title,
        type: item.type,
        minutes: item.minutes,
        summary: item.summary,
        url: item.url,
        score: Number(score.toFixed(4)),
      };
      return hit;
    })
    .filter((hit): hit is RetrievalHit => hit !== null);

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, topK);
}

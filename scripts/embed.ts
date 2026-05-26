/**
 * Precompute embeddings for the curated library.
 *
 *   npm run embed
 *
 * Writes lib/library-embeddings.json. Re-run whenever lib/library.ts changes.
 * Embeds the whole corpus as documents in a single Voyage request. Needs
 * VOYAGE_API_KEY in .env.local.
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { LIBRARY, embeddingText } from "../lib/library";
import { embedAll, EMBEDDING_MODEL } from "../lib/embeddings";

async function main() {
  console.log(`Embedding ${LIBRARY.length} items with ${EMBEDDING_MODEL}...`);

  const vectors = await embedAll(LIBRARY.map((item) => embeddingText(item)));
  const records = LIBRARY.map((item, i) => ({
    id: item.id,
    embedding: vectors[i],
  }));
  records.forEach((r) =>
    console.log(`  ok  ${r.id}  (${r.embedding.length} dims)`),
  );

  const payload = {
    model: EMBEDDING_MODEL,
    dim: records[0]?.embedding.length ?? 0,
    generatedAt: new Date().toISOString(),
    items: records,
  };

  const outPath = join(process.cwd(), "lib", "library-embeddings.json");
  writeFileSync(outPath, JSON.stringify(payload), "utf8");
  console.log(`\nWrote ${records.length} embeddings to ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

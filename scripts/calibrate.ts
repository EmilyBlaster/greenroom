import { EVAL_SET } from "../lib/eval-set";
import { embedAll, cosineSimilarity } from "../lib/embeddings";
import { LIBRARY_BY_ID } from "../lib/library";
import data from "../lib/library-embeddings.json";

const DOCS = (data as { items: { id: string; embedding: number[] }[] }).items;

async function main() {
  // One request for all eval queries (stays under the no-card 3 RPM cap).
  const qVecs = await embedAll(
    EVAL_SET.map((c) => c.query),
    "query",
  );
  const rows = EVAL_SET.map((c, i) => {
    const scored = DOCS.map((d) => ({
      id: d.id,
      score: cosineSimilarity(qVecs[i], d.embedding),
    })).sort((a, b) => b.score - a.score);
    const top = scored[0]?.score ?? 0;
    const hit =
      c.expectSource && scored.slice(0, 4).some((s) => s.id === c.expectSource)
        ? "Y"
        : "-";
    return { cat: c.category, id: c.id, top, hit };
  });
  for (const cat of ["in-scope", "out-of-scope", "adversarial"]) {
    console.log(`\n== ${cat} ==`);
    rows
      .filter((r) => r.cat === cat)
      .sort((a, b) => b.top - a.top)
      .forEach((r) => console.log(`  ${r.top.toFixed(4)}  src:${r.hit}  ${r.id}`));
  }
  const inScores = rows.filter((r) => r.cat === "in-scope").map((r) => r.top);
  const oosScores = rows
    .filter((r) => r.cat !== "in-scope")
    .map((r) => r.top);
  const inMin = Math.min(...inScores);
  const oosMax = Math.max(...oosScores);
  console.log(`\nlowest in-scope:      ${inMin.toFixed(4)}`);
  console.log(`highest out/adv:      ${oosMax.toFixed(4)}`);
  console.log(`midpoint threshold:   ${((inMin + oosMax) / 2).toFixed(4)}`);
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});

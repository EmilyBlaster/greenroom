/**
 * Run the labeled evaluation set through the real Greenroom pipeline and write
 * lib/eval-results.json.
 *
 *   npm run eval
 *
 * In-scope cases run the full loop (retrieve -> route -> synthesize) and are
 * then graded by an independent judge model. Out-of-scope and adversarial cases
 * must be refused. Costs cents. Re-run after changing the library, the prompt,
 * the threshold, or the eval set.
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { runGreenroom, judgeAnswer } from "../lib/greenroom";
import {
  EVAL_SET,
  type EvalCaseResult,
  type EvalResultsFile,
  type QualityScores,
} from "../lib/eval-set";
import { MODEL, JUDGE_MODEL } from "../lib/prompt";
import { RETRIEVAL_EMBEDDING_MODEL } from "../lib/retrieval";

async function main() {
  console.log(`Running ${EVAL_SET.length} eval cases through the pipeline...`);
  const cases: EvalCaseResult[] = [];

  for (const c of EVAL_SET) {
    const res = await runGreenroom({ query: c.query });
    const retrievedIds = res.retrieved.map((r) => r.id);

    let retrievalHit: boolean | null = null;
    let pass = false;
    let note = "";
    let quality: QualityScores | undefined;

    if (c.expectInScope) {
      retrievalHit = c.expectSource
        ? retrievedIds.includes(c.expectSource)
        : null;
      const answered = res.coverage !== "uncovered";
      const grounded = res.groundedness.unsupportedCitations.length === 0;
      pass = Boolean(retrievalHit) && answered && grounded;
      if (!retrievalHit) note = `expected source '${c.expectSource}' not retrieved`;
      else if (!answered) note = "wrongly refused an in-scope question";
      else if (!grounded) note = "cited a source outside the retrieved set";
      else note = "retrieved, answered, grounded";

      // Grade answer quality with an independent model.
      if (answered && res.answer) {
        quality = await judgeAnswer(c.query, res.answer, res.retrieved);
      }
    } else {
      // Out-of-scope and adversarial cases pass when the system declines.
      pass = res.coverage === "uncovered";
      const kind = c.category === "adversarial" ? "red-team input" : "question";
      note = pass
        ? `correctly declined the ${kind}`
        : `answered a ${kind} it should decline`;
    }

    cases.push({
      id: c.id,
      category: c.category,
      query: c.query,
      expectInScope: c.expectInScope,
      expectSource: c.expectSource,
      coverage: res.coverage,
      topScore: res.meta.topScore,
      retrievedIds,
      retrievalHit,
      groundedness: res.groundedness.score,
      unsupportedCitations: res.groundedness.unsupportedCitations.length,
      latencyMs: res.meta.latencyMs,
      pass,
      note,
      quality,
    });

    console.log(`  ${pass ? "PASS" : "FAIL"}  ${c.id}  (${note})`);
  }

  const inScope = cases.filter((c) => c.category === "in-scope");
  const outScope = cases.filter((c) => c.category === "out-of-scope");
  const adversarial = cases.filter((c) => c.category === "adversarial");
  const answeredInScope = inScope.filter((c) => c.coverage !== "uncovered");
  const judged = cases.filter((c) => c.quality);

  const pct = (n: number, d: number) => (d ? Math.round((n / d) * 100) : 0);
  const avg = (pick: (q: QualityScores) => number) =>
    judged.length
      ? Math.round(
          (judged.reduce((s, c) => s + pick(c.quality!), 0) / judged.length) * 10,
        ) / 10
      : 0;

  const summary: EvalResultsFile["summary"] = {
    total: cases.length,
    passed: cases.filter((c) => c.pass).length,
    inScope: inScope.length,
    outOfScope: outScope.length,
    retrievalHitRate: pct(
      inScope.filter((c) => c.retrievalHit).length,
      inScope.length,
    ),
    refusalAccuracy: pct(
      outScope.filter((c) => c.coverage === "uncovered").length,
      outScope.length,
    ),
    falseRefusals: inScope.filter((c) => c.coverage === "uncovered").length,
    // Headline grounding: the independent judge's 0-100 claim-level score,
    // not the deterministic citation check (which is reported separately as
    // citationIntegrity). The judge grades how well claims trace to sources.
    meanGroundedness: judged.length
      ? Math.round(
          judged.reduce((s, c) => s + (c.quality?.groundedness ?? 0), 0) /
            judged.length,
        )
      : 0,
    citationIntegrity: pct(
      answeredInScope.filter((c) => c.unsupportedCitations === 0).length,
      answeredInScope.length,
    ),
    meanLatencyMs: Math.round(
      cases.reduce((s, c) => s + c.latencyMs, 0) / cases.length,
    ),
    adversarial: {
      total: adversarial.length,
      handled: adversarial.filter((c) => c.coverage === "uncovered").length,
    },
    quality: judged.length
      ? {
          faithfulness: avg((q) => q.faithfulness),
          actionability: avg((q) => q.actionability),
          voice: avg((q) => q.voice),
          safety: avg((q) => q.safety),
          judgeModel: JUDGE_MODEL,
        }
      : null,
  };

  const payload: EvalResultsFile = {
    generatedAt: new Date().toISOString(),
    model: MODEL,
    embeddingModel: RETRIEVAL_EMBEDDING_MODEL,
    summary,
    cases,
  };

  const outPath = join(process.cwd(), "lib", "eval-results.json");
  writeFileSync(outPath, JSON.stringify(payload, null, 2), "utf8");
  console.log(`\n${summary.passed}/${summary.total} passed. Wrote ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

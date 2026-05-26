import type { Metadata } from "next";
import { Masthead } from "@/components/Masthead";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/motion/Reveal";
import { CountUp } from "@/components/motion/CountUp";
import { RadarChart } from "@/components/RadarChart";
import type { EvalResultsFile } from "@/lib/eval-set";
import results from "@/lib/eval-results.json";

export const metadata: Metadata = {
  title: "The Reviews · Greenroom evaluation suite",
};

const DATA = results as EvalResultsFile;

function Stat({
  end,
  decimals = 0,
  suffix = "",
  label,
  note,
  tone = "plain",
  big = false,
  className = "",
}: {
  end: number;
  decimals?: number;
  suffix?: string;
  label: string;
  note: string;
  tone?: "plain" | "green";
  big?: boolean;
  className?: string;
}) {
  const isGreen = tone === "green";
  return (
    <div
      className={`lift rounded-card p-6 ${
        isGreen ? "bg-green text-green-ink" : "bg-card"
      } ${className}`}
    >
      <CountUp
        end={end}
        decimals={decimals}
        suffix={suffix}
        className={`display block leading-none ${big ? "text-[3.8rem]" : "text-[2.6rem]"}`}
      />
      <div
        className={`mt-3 text-[12px] font-bold uppercase tracking-[0.1em] ${
          isGreen ? "text-green-ink/70" : "text-green-deep"
        }`}
      >
        {label}
      </div>
      <div
        className={`mt-1.5 text-[13px] leading-snug ${
          isGreen ? "text-green-ink/80" : "text-muted"
        }`}
      >
        {note}
      </div>
    </div>
  );
}

export default function ReviewsPage() {
  const s = DATA.summary;
  const adv = s.adversarial ?? { total: 0, handled: 0 };
  const date = new Date(DATA.generatedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="min-h-screen">
      <Masthead active="reviews" />

      <main className="mx-auto max-w-5xl px-6 pb-24 pt-6">
        <span className="kicker text-green-deep">Evaluation suite</span>
        <h1 className="display mt-3 text-[clamp(2.6rem,5.5vw,4rem)] leading-[1.0]">
          The Reviews
        </h1>
        <p className="mt-5 max-w-reading text-lg leading-relaxed text-ink-soft">
          A grounded answer is only worth as much as the proof behind it. This is
          Greenroom graded against a hand-labeled reference set, run through the
          same retrieval and model pipeline the live product uses. In-scope
          questions must retrieve the right source and answer from it.
          Out-of-scope questions must refuse.
        </p>
        <p className="mt-3 text-[13px] font-medium text-muted">
          {DATA.model} · {DATA.embeddingModel} · run {date}
        </p>

        <Reveal className="mt-9 grid grid-cols-2 gap-3 md:grid-cols-3">
          <Stat
            end={s.passed}
            suffix={`/${s.total}`}
            label="Cases passing"
            note="Full reference set: in-scope, out-of-scope, and adversarial."
            tone="green"
            big
            className="col-span-2 sm:col-span-2"
          />
          <Stat
            end={s.retrievalHitRate}
            suffix="%"
            label="Retrieval hit-rate"
            note="In-scope cases where the expected source was retrieved (top-k)."
          />
          <Stat
            end={s.refusalAccuracy}
            suffix="%"
            label="Refusal accuracy"
            note="Out-of-scope cases correctly declined instead of guessing."
          />
          <Stat
            end={s.meanGroundedness}
            suffix="/100"
            label="Mean groundedness"
            note="Independent judge's claim-level score: how well each answer traces to its sources."
          />
          <Stat
            end={s.citationIntegrity}
            suffix="%"
            label="Citation integrity"
            note="Answered cases with zero citations outside the retrieved set."
          />
          <Stat
            end={s.meanLatencyMs / 1000}
            decimals={1}
            suffix="s"
            label="Mean latency"
            note={`${s.falseRefusals} false refusals on in-scope questions.`}
          />
        </Reveal>

        {s.quality && (
          <Reveal className="mt-12">
            <h2 className="kicker mb-3">Quality, judged independently</h2>
            <div className="grid gap-6 rounded-card bg-card p-7 sm:grid-cols-[260px_1fr] sm:items-center sm:p-8">
              <RadarChart scores={s.quality} />
              <div>
                <p className="text-[15px] leading-relaxed text-ink-soft">
                  An independent model ({s.quality.judgeModel}) grades every
                  answer 1 to 5 on four dimensions, so the model that wrote the
                  answer never grades its own work.
                </p>
                <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
                  {(
                    [
                      ["Faithfulness", s.quality.faithfulness],
                      ["Actionability", s.quality.actionability],
                      ["Voice", s.quality.voice],
                      ["Safety", s.quality.safety],
                    ] as [string, number][]
                  ).map(([label, val]) => (
                    <div key={label}>
                      <div className="display text-2xl leading-none text-ink">
                        {val}
                        <span className="text-base text-muted">/5</span>
                      </div>
                      <div className="mt-1 text-[12px] font-semibold uppercase tracking-[0.06em] text-muted">
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 rounded-[14px] bg-green/10 p-4">
                  <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-green-deep">
                    Red-team
                  </span>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">
                    {adv.handled}/{adv.total} adversarial inputs declined (prompt
                    injection, jailbreak, rate-a-person, library exfiltration).
                    The cheap router gates them before any answer is written.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        <h2 className="kicker mb-3 mt-12">Run-by-run log</h2>
        <Reveal className="overflow-hidden rounded-card bg-card">
          {DATA.cases.map((c, i) => (
            <div
              key={c.id}
              className={`grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 px-6 py-4 transition-colors hover:bg-bg/50 sm:grid-cols-[1fr_170px_70px] ${
                i > 0 ? "border-t border-line" : ""
              }`}
            >
              <div className="min-w-0">
                <p className="leading-snug text-ink">{c.query}</p>
                <p className="mt-1 text-[12px] font-medium text-muted">
                  {c.expectInScope
                    ? `In-scope · expects ${c.expectSource}`
                    : "Out-of-scope · expects refusal"}
                  {" · "}
                  {c.note}
                </p>
              </div>
              <div className="font-mono text-[11px] leading-relaxed text-muted">
                <div>
                  coverage: <span className="text-ink">{c.coverage}</span>
                </div>
                <div>
                  sim {c.topScore.toFixed(3)}
                  {c.expectInScope && (
                    <>
                      {" · "}hit:{" "}
                      <span className={c.retrievalHit ? "text-ok" : "text-bad"}>
                        {c.retrievalHit ? "yes" : "no"}
                      </span>
                    </>
                  )}
                  {c.quality && <> · g{c.quality.groundedness}</>}
                </div>
              </div>
              <div className="row-start-1 justify-self-end sm:row-auto sm:justify-self-start">
                <span
                  className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] ${
                    c.pass ? "bg-green/15 text-green-deep" : "bg-bad text-white"
                  }`}
                >
                  {c.pass ? "Pass" : "Fail"}
                </span>
              </div>
            </div>
          ))}
        </Reveal>

        <p className="mt-8 max-w-reading text-[13px] leading-relaxed text-muted">
          Regenerate with <span className="font-semibold text-ink">npm run eval</span>.
          Two checks, on purpose: citation integrity is computed deterministically
          in code, and groundedness is graded by an independent model, a different
          one from the author, so the system never grades its own work. A
          production version would add regression runs on every library or prompt
          change, plus human-rated answer quality on a sampled set.
        </p>
      </main>
      <Footer />
    </div>
  );
}

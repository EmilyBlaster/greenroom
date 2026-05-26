"use client";

import { motion } from "framer-motion";
import { ChevronDown, CircleAlert } from "lucide-react";
import type { AskResponse } from "@/lib/types";

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.14em] text-bg/40">
        {label}
      </div>
      <div className="mt-1 text-bg/90">{value}</div>
    </div>
  );
}

function scoreColor(label: AskResponse["groundedness"]["label"]): string {
  switch (label) {
    case "Grounded":
    case "Mostly grounded":
      return "text-green";
    case "Weak":
      return "text-yellow";
    default:
      return "text-bg/50";
  }
}

export function WiredPanel({ result }: { result: AskResponse }) {
  const { meta, retrieved, groundedness, coverage } = result;
  const usage = meta.usage;

  return (
    <details className="group overflow-hidden rounded-card bg-ink font-mono text-[12px] text-bg/80">
      <summary className="flex cursor-pointer list-none items-center gap-3 px-6 py-4 [&::-webkit-details-marker]:hidden">
        <span className="inline-block h-2 w-2 rounded-full bg-green" />
        <span className="text-[11px] uppercase tracking-[0.16em] text-bg/90">
          Run sheet · how this answer was wired
        </span>
        <span
          className={`ml-auto text-[11px] uppercase tracking-[0.12em] ${scoreColor(
            groundedness.label,
          )}`}
        >
          {groundedness.label}
        </span>
        <ChevronDown className="run-chevron h-4 w-4 text-bg/50 transition-transform" />
      </summary>

      <div className="space-y-7 border-t border-bg/15 px-6 py-6">
        {/* Control flow */}
        <section>
          <div className="mb-3 text-[11px] uppercase tracking-[0.16em] text-bg/45">
            01 · Control flow
          </div>
          {meta.routing && (
            <div className="mb-3 rounded bg-bg/5 p-3 leading-relaxed">
              <span className="text-green">route: {meta.routing.route}</span>
              {meta.routing.why && (
                <span className="text-bg/65"> · {meta.routing.why}</span>
              )}
              <div className="mt-1 text-bg/40">
                router {meta.routing.triageModel}
                {meta.triageUsage
                  ? ` · ${meta.triageUsage.inputTokens}/${meta.triageUsage.outputTokens} tok, a cheap gate before the expensive synthesis`
                  : ""}
              </div>
            </div>
          )}
          <ol className="space-y-1.5">
            {meta.trace.map((t, i) => (
              <li key={i} className="flex gap-3">
                <span className="w-4 shrink-0 text-bg/40">{i + 1}</span>
                <span className="w-24 shrink-0 text-bg/85">{t.step}</span>
                <span className="flex-1 text-bg/60">
                  {t.detail}
                  {t.model ? ` · ${t.model}` : ""}
                  {t.latencyMs ? ` · ${(t.latencyMs / 1000).toFixed(1)}s` : ""}
                </span>
              </li>
            ))}
          </ol>
        </section>

        {/* Retrieval */}
        <section>
          <div className="mb-3 text-[11px] uppercase tracking-[0.16em] text-bg/45">
            02 · Retrieval
          </div>
          <div className="mb-4 grid grid-cols-2 gap-y-3 sm:grid-cols-3">
            <Stat label="Mode" value={meta.retrievalMode} />
            <Stat label="Embeddings" value={meta.embeddingModel} />
            <Stat label="Top similarity" value={meta.topScore.toFixed(3)} />
          </div>
          <div className="space-y-1.5">
            {retrieved.map((hit, idx) => (
              <div key={hit.id} className="flex items-center gap-3">
                <span className="w-40 shrink-0 truncate text-bg/65">{hit.id}</span>
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-bg/10">
                  <motion.span
                    className="block h-full rounded-full bg-green"
                    style={{
                      width: `${Math.min(100, Math.max(3, hit.score * 140))}%`,
                      transformOrigin: "left",
                    }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.6,
                      ease: [0.2, 0.7, 0.2, 1],
                      delay: idx * 0.06,
                    }}
                  />
                </span>
                <span className="w-12 shrink-0 text-right text-bg/65">
                  {hit.score.toFixed(3)}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Generation */}
        <section>
          <div className="mb-3 text-[11px] uppercase tracking-[0.16em] text-bg/45">
            03 · Generation
          </div>
          <div className="grid grid-cols-2 gap-y-3 sm:grid-cols-4">
            <Stat label="Model" value={meta.model} />
            <Stat label="Latency" value={`${(meta.latencyMs / 1000).toFixed(1)}s`} />
            {usage ? (
              <>
                <Stat
                  label="Tokens in / out"
                  value={`${usage.inputTokens} / ${usage.outputTokens}`}
                />
                <Stat
                  label="Cache read / write"
                  value={`${usage.cacheReadTokens} / ${usage.cacheCreationTokens}`}
                />
              </>
            ) : (
              <Stat label="Synthesis" value="skipped by router" />
            )}
          </div>
        </section>

        {/* Citation integrity */}
        <section>
          <div className="mb-3 text-[11px] uppercase tracking-[0.16em] text-bg/45">
            04 · Citation integrity
          </div>
          <div className="flex items-baseline gap-3">
            <span className={`font-display text-3xl font-extrabold ${scoreColor(groundedness.label)}`}>
              {groundedness.score}
            </span>
            <span className="text-bg/50">/ 100</span>
            <span className="text-bg/50">coverage: {coverage}</span>
          </div>
          {groundedness.note && (
            <p className="mt-2 leading-relaxed text-bg/65">{groundedness.note}</p>
          )}
          <p className="mt-2 text-[11px] leading-relaxed text-bg/40">
            Share of the model&rsquo;s cited sources that retrieval actually
            surfaced, computed server-side. Deeper claim-level groundedness is
            graded by an independent model in The Reviews.
          </p>
          {groundedness.unsupportedCitations.length > 0 && (
            <p className="mt-2 flex items-center gap-2 text-yellow">
              <CircleAlert className="h-3.5 w-3.5" />
              Flagged citations outside the retrieved set:{" "}
              {groundedness.unsupportedCitations.join(", ")}
            </p>
          )}
        </section>
      </div>
    </details>
  );
}

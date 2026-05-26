import type { AskResponse } from "@/lib/types";
import { SourceCard } from "./SourceCard";

function CoverageBadge({ result }: { result: AskResponse }) {
  const { coverage, citations } = result;
  let cls = "bg-green/15 text-green-deep";
  let dot = "bg-green";
  let label = `Grounded in ${citations.length} ${
    citations.length === 1 ? "source" : "sources"
  }`;
  if (coverage === "partial") {
    cls = "bg-yellow/30 text-yellow-ink";
    dot = "bg-yellow";
    label = "Partly covered: answered only what the library supports";
  } else if (coverage === "uncovered") {
    cls = "bg-bad/10 text-bad";
    dot = "bg-bad";
    label = "Outside the library";
  }
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[12px] font-bold ${cls}`}
    >
      <span className={`h-2 w-2 rounded-full ${dot}`} />
      {label}
    </span>
  );
}

export function Answer({ result }: { result: AskResponse }) {
  const paragraphs = result.answer
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="rounded-card bg-card p-7 sm:p-8">
      <CoverageBadge result={result} />
      <div className="prose-answer mt-5">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      {result.citations.length > 0 && (
        <div className="mt-7 border-t border-line pt-5">
          <h3 className="kicker mb-1">Sources</h3>
          <div className="divide-y divide-line">
            {result.citations.map((hit) => (
              <SourceCard key={hit.id} hit={hit} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

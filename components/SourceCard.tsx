import { ArrowUpRight } from "lucide-react";
import type { RetrievalHit } from "@/lib/types";

/**
 * A cited source rendered as a ruled list row (not a nested card). Meant to sit
 * inside a `divide-y` list within the answer.
 */
export function SourceCard({
  hit,
  showScore = false,
}: {
  hit: RetrievalHit;
  showScore?: boolean;
}) {
  return (
    <a
      href={hit.url}
      onClick={(e) => e.preventDefault()}
      className="group -mx-2 flex items-start gap-3 rounded-[10px] px-2 py-3.5 transition-colors hover:bg-green/5"
    >
      <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-green" />
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.08em] text-muted">
          <span>{hit.type}</span>
          <span aria-hidden>·</span>
          <span>{hit.minutes} min</span>
          {showScore && (
            <>
              <span aria-hidden>·</span>
              <span className="text-green-deep">sim {hit.score.toFixed(3)}</span>
            </>
          )}
        </span>
        <span className="mt-0.5 block font-semibold leading-snug text-ink">
          {hit.title}
        </span>
        <span className="mt-0.5 block text-sm leading-snug text-muted">
          {hit.summary}
        </span>
      </span>
      <ArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0 text-muted opacity-0 transition-opacity group-hover:opacity-60" />
    </a>
  );
}

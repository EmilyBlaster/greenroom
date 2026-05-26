import { ArrowUpRight } from "lucide-react";
import type { AskResponse } from "@/lib/types";

export function PathSteps({
  path,
  title = "The running order",
}: {
  path: AskResponse["path"];
  title?: string;
}) {
  if (!path.length) return null;

  return (
    <div className="rounded-card bg-card p-7 sm:p-8">
      <h3 className="display text-xl">{title}</h3>
      <ol className="mt-5 space-y-5">
        {path.map((step, i) => (
          <li key={i} className="flex gap-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green text-[14px] font-bold text-green-ink">
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-medium leading-snug text-ink">{step.step}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{step.why}</p>
              {step.source && (
                <a
                  href={step.source.url}
                  onClick={(e) => e.preventDefault()}
                  className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-green-deep underline decoration-green/40 underline-offset-4 transition-colors hover:decoration-green-deep"
                >
                  {step.source.title}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

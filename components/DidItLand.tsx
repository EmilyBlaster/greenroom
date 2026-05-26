"use client";

import { Check } from "lucide-react";
import type { LandingSignal } from "@/lib/types";

const OPTIONS: { signal: LandingSignal; label: string }[] = [
  { signal: "worked", label: "It worked" },
  { signal: "partly", label: "Partly" },
  { signal: "not-yet", label: "Not yet" },
  { signal: "not-tried", label: "Haven't tried" },
];

export function DidItLand({
  step,
  recorded,
  pending,
  onSignal,
}: {
  step: string;
  recorded: LandingSignal | null;
  pending: boolean;
  onSignal: (signal: LandingSignal) => void;
}) {
  return (
    <div className="rounded-card bg-green/10 p-7 sm:p-8">
      <h3 className="display text-xl">Did it land?</h3>
      <p className="mt-2 max-w-reading text-sm leading-relaxed text-ink-soft">
        Once you have tried the first step, tell Greenroom how it went. The answer
        routes what comes next and is recorded as evidence the behavior happened,
        not just that you opened a resource.
      </p>
      <p className="mt-4 border-t border-ink/10 pt-4 text-[17px] italic leading-snug text-ink">
        {step}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {OPTIONS.map((opt) => {
          const isChosen = recorded === opt.signal;
          return (
            <button
              key={opt.signal}
              type="button"
              disabled={recorded !== null || pending}
              onClick={() => onSignal(opt.signal)}
              className={`rounded-full px-4 py-2.5 text-[13px] font-semibold transition active:scale-95 ${
                isChosen
                  ? "bg-ink text-bg"
                  : "border border-ink/20 bg-card text-ink hover:border-ink disabled:opacity-50"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {recorded && (
        <p className="mt-4 flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.08em] text-green-deep">
          <Check className="h-4 w-4" />
          Recorded as behavior evidence · Kirkpatrick L3
        </p>
      )}
    </div>
  );
}

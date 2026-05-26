"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

const EXAMPLES = [
  "I just became a manager and I'm overwhelmed",
  "I'm returning from leave next week and feel behind",
  "I have a hard conversation coming up with a peer",
  "My 1:1s feel like pointless status updates",
];

export function AskForm({
  onAsk,
  loading,
  compact = false,
}: {
  onAsk: (query: string) => void;
  loading: boolean;
  compact?: boolean;
}) {
  const [value, setValue] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const q = value.trim();
    if (q && !loading) onAsk(q);
  }

  return (
    <div>
      <form onSubmit={submit}>
        <div className="rounded-card border border-line bg-bg/50 p-2 transition-colors focus-within:border-green">
          <textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) submit(e);
            }}
            rows={compact ? 2 : 3}
            maxLength={600}
            aria-label="Describe the development moment you're in"
            placeholder="Describe the development moment you're in."
            className="w-full resize-none bg-transparent px-3 pt-2 text-[17px] leading-relaxed text-ink outline-none placeholder:text-muted/70"
          />
          <div className="flex items-center justify-between px-3 pb-1">
            <span className="text-[12px] text-muted">Plain words are fine</span>
            <button
              type="submit"
              disabled={loading || !value.trim()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-green px-5 py-2.5 text-[14px] font-semibold text-green-ink transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-green-deep hover:text-bg active:scale-95 disabled:translate-y-0 disabled:bg-line disabled:text-muted"
            >
              Ask
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </form>

      {!compact && (
        <div className="mt-4 flex flex-wrap gap-2">
          {EXAMPLES.map((ex) => (
            <button
              key={ex}
              type="button"
              disabled={loading}
              onClick={() => {
                setValue(ex);
                onAsk(ex);
              }}
              className="rounded-full border border-line bg-card px-4 py-2.5 text-left text-[13.5px] text-ink-soft transition hover:border-green hover:bg-green/10 active:scale-[0.98] disabled:opacity-50"
            >
              {ex}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

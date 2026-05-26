"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

/** Shown when the router asks one clarifying question before answering. */
export function ClarifyCard({
  question,
  onReply,
  disabled,
}: {
  question: string;
  onReply: (reply: string) => void;
  disabled: boolean;
}) {
  const [value, setValue] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const v = value.trim();
    if (v && !disabled) onReply(v);
  }

  return (
    <div className="rounded-card border border-line bg-card p-6 sm:p-7">
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-yellow" />
        <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-muted">
          Greenroom needs one detail
        </span>
      </div>
      <p className="mt-3 max-w-reading text-[19px] font-medium leading-snug text-ink">
        {question}
      </p>
      <form onSubmit={submit} className="mt-4">
        <div className="flex items-center gap-2 rounded-full border border-ink/15 bg-bg/40 p-1.5 pl-4">
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Add the detail…"
            aria-label="Add the detail to clarify your question"
            maxLength={300}
            className="min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-muted/70"
          />
          <button
            type="submit"
            disabled={disabled || !value.trim()}
            className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-bg transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 disabled:translate-y-0 disabled:opacity-40"
          >
            Send
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </form>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { LandingSignal } from "@/lib/types";

const EVIDENCE_KEY = "greenroom:evidence";

interface EvidenceRecord {
  ts: number;
  query: string;
  step: string;
  signal: LandingSignal;
}

const LABELS: Record<LandingSignal, string> = {
  worked: "Worked",
  partly: "Partly",
  "not-yet": "Not yet",
  "not-tried": "Not tried",
};

export function SessionEvidence() {
  const [records, setRecords] = useState<EvidenceRecord[] | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(EVIDENCE_KEY);
      setRecords(raw ? (JSON.parse(raw) as EvidenceRecord[]) : []);
    } catch {
      setRecords([]);
    }
  }, []);

  // Pre-hydration: reserve space, render nothing decisive.
  if (records === null) {
    return <div className="rounded-card bg-card p-7 sm:p-8" aria-hidden />;
  }

  if (records.length === 0) {
    return (
      <div className="rounded-card bg-card p-7 sm:p-8">
        <h3 className="display text-xl">From this very session</h3>
        <p className="mt-2 max-w-reading text-[15px] leading-relaxed text-muted">
          No behavior signals captured yet. Ask a question on The Show and mark
          whether the first cue landed. It shows up here as L3 evidence, the kind
          a static library can never produce.
        </p>
        <Link
          href="/"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-green-deep underline decoration-green/40 underline-offset-4 hover:decoration-green-deep"
        >
          Try it on The Show
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  const counts = records.reduce<Record<string, number>>((acc, r) => {
    acc[r.signal] = (acc[r.signal] ?? 0) + 1;
    return acc;
  }, {});
  const order: LandingSignal[] = ["worked", "partly", "not-yet", "not-tried"];

  return (
    <div className="rounded-card bg-card p-7 sm:p-8">
      <h3 className="display text-xl">From this very session</h3>
      <p className="mt-2 max-w-reading text-[15px] leading-relaxed text-muted">
        Captured live in your browser as you used The Show. This is behavior
        evidence (Kirkpatrick L3), not a count of documents opened.
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        <span className="flex items-baseline gap-2">
          <span className="display text-4xl leading-none text-green-deep">
            {records.length}
          </span>
          <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-muted">
            signals captured
          </span>
        </span>
        {order
          .filter((s) => counts[s])
          .map((s) => (
            <span
              key={s}
              className="rounded-full border border-line bg-bg/40 px-4 py-2 text-[13px] font-semibold text-ink"
            >
              {LABELS[s]} · {counts[s]}
            </span>
          ))}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import {
  Smile,
  CornerUpLeft,
  MoreHorizontal,
  Send,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";
import { GreenroomMark } from "./Wordmark";
import type { AskResponse } from "@/lib/types";

const SCENARIO =
  "I have a 1:1 tomorrow with Priya, who is three weeks into her first manager role. Help me prep.";

type Status = "idle" | "typing" | "done" | "dismissed" | "error";

/** A message row with a Slack-style hover toolbar (decorative). */
function Message({
  children,
  time,
  reaction = false,
}: {
  children: React.ReactNode;
  time: string;
  reaction?: boolean;
}) {
  return (
    <div className="group relative -mx-2 flex items-start gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-bg/50">
      <div
        aria-hidden
        className="absolute -top-3.5 right-1 hidden items-center gap-0.5 rounded-lg border border-line bg-card px-1 py-0.5 shadow-[0_4px_14px_-6px_rgba(20,19,18,0.25)] group-hover:flex"
      >
        <span className="rounded p-1 text-muted">
          <Smile className="h-3.5 w-3.5" />
        </span>
        <span className="rounded p-1 text-muted">
          <CornerUpLeft className="h-3.5 w-3.5" />
        </span>
        <span className="rounded p-1 text-muted">
          <MoreHorizontal className="h-3.5 w-3.5" />
        </span>
      </div>
      <span className="mt-0.5 shrink-0">
        <GreenroomMark className="h-8 w-8" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-ink">Greenroom</span>
          <span className="rounded bg-line px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-muted">
            App
          </span>
          <span className="text-[12px] text-muted">{time}</span>
        </div>
        <div className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">
          {children}
        </div>
        {reaction && (
          <div className="mt-3 flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full border border-green/40 bg-green/10 px-2 py-0.5 text-[12px] font-semibold text-green-deep">
              <span aria-hidden>✅</span> 1
            </span>
            <span
              aria-hidden
              className="inline-flex h-5 w-6 items-center justify-center rounded-full border border-line text-muted"
            >
              <Smile className="h-3 w-3" />
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export function WingsSlackDemo() {
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<AskResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  async function prep() {
    setStatus("typing");
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: SCENARIO }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(
          res.status === 503
            ? "Add your ANTHROPIC_API_KEY to run this live."
            : data.error ?? "Something went wrong.",
        );
        setStatus("error");
        return;
      }
      setResult(data as AskResponse);
      setStatus("done");
    } catch {
      setErrorMsg("Could not reach Greenroom.");
      setStatus("error");
    }
  }

  return (
    <div className="rounded-card bg-card p-5 sm:p-6">
      {/* DM header */}
      <div className="flex items-center gap-2.5 border-b border-line pb-3">
        <GreenroomMark className="h-6 w-6" />
        <div className="leading-tight">
          <div className="flex items-center gap-1.5 text-[14px] font-semibold text-ink">
            Greenroom
            <span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden />
          </div>
          <div className="text-[11px] text-muted">Direct message · Slack</div>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        {/* The triggered nudge */}
        <Message time="9:02 AM">
          You have a 1:1 with Priya tomorrow at 10:00. She is three weeks into her
          first manager role. Want a two-minute prep from the library?
          {status === "idle" && (
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={prep}
                className="rounded-full bg-green px-4 py-2 text-[13px] font-semibold text-green-ink transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
              >
                Prep me
              </button>
              <button
                type="button"
                onClick={() => setStatus("dismissed")}
                className="rounded-full border border-ink/20 px-4 py-2 text-[13px] font-semibold text-ink transition active:scale-95 hover:border-ink"
              >
                Not now
              </button>
            </div>
          )}
          {status === "dismissed" && (
            <p className="mt-3 text-[13px] text-muted">
              Okay. Greenroom will check back the morning of.{" "}
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="font-semibold text-green-deep underline underline-offset-2"
              >
                Actually, prep me
              </button>
            </p>
          )}
        </Message>

        {/* Typing indicator */}
        {status === "typing" && (
          <Message time="now">
            <span className="inline-flex items-center gap-1.5 text-muted">
              <span className="flex gap-1">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted [animation-delay:-0.2s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted [animation-delay:-0.1s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted" />
              </span>
              reading the library and grounding a prep
            </span>
          </Message>
        )}

        {/* Error */}
        {status === "error" && (
          <Message time="now">
            <span className="text-bad">{errorMsg}</span>
          </Message>
        )}

        {/* The grounded reply, from the real engine */}
        {status === "done" && result && (
          <Message time="now" reaction>
            <div className="prose-answer text-[15px] leading-relaxed">
              {result.answer
                .split(/\n{2,}/)
                .map((p) => p.trim())
                .filter(Boolean)
                .slice(0, 2)
                .map((p, i) => (
                  <p key={i} className="mb-2 last:mb-0">
                    {p}
                  </p>
                ))}
            </div>
            {result.path.length > 0 && (
              <ol className="mt-3 space-y-2">
                {result.path.slice(0, 3).map((step, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green text-[12px] font-bold text-green-ink">
                      {i + 1}
                    </span>
                    <span className="text-[14px] leading-snug text-ink">
                      {step.step}
                    </span>
                  </li>
                ))}
              </ol>
            )}
            {result.citations[0] && (
              <p className="mt-3 text-[12px] font-semibold uppercase tracking-[0.06em] text-green-deep">
                from {result.citations[0].title}
              </p>
            )}
            <Link
              href="/"
              className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
            >
              Open the full prep in Greenroom
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </Message>
        )}
      </div>

      {/* Composer (decorative) */}
      <div
        aria-hidden
        className="mt-4 flex items-center gap-2 rounded-[12px] border border-line bg-bg/40 px-3 py-2.5"
      >
        <span className="flex-1 text-[14px] text-muted/70">Message Greenroom</span>
        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-green/20 text-green-deep">
          <Send className="h-3.5 w-3.5" />
        </span>
      </div>

      <p className="mt-4 text-[12px] leading-relaxed text-muted">
        The Slack chrome is illustrative. The prep is a real Greenroom call, the
        same engine as The Show, reached through a door you already have open.
      </p>
    </div>
  );
}

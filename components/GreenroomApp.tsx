"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, RotateCcw, Loader2 } from "lucide-react";
import type { AskResponse, LandingSignal } from "@/lib/types";
import evalResults from "@/lib/eval-results.json";
import { Masthead } from "./Masthead";
import { AskForm } from "./AskForm";
import { Answer } from "./Answer";
import { PathSteps } from "./PathSteps";
import { WiredPanel } from "./WiredPanel";
import { DidItLand } from "./DidItLand";
import { ClarifyCard } from "./ClarifyCard";
import { Footer } from "./Footer";
import { SprintingDoodle } from "./SprintingDoodle";
import { Stagger, StaggerItem } from "./motion/Stagger";
import { RevealFrom } from "./motion/RevealFrom";

const PIPELINE = ["Embed", "Retrieve", "Ground", "Compose"];

const PHASES = [
  "Embedding your question",
  "Searching the library",
  "Grounding the answer",
  "Writing the running order",
];

const EVIDENCE_KEY = "greenroom:evidence";
const MEAN_GROUNDEDNESS = (evalResults as { summary: { meanGroundedness: number } })
  .summary.meanGroundedness;

interface EvidenceRecord {
  ts: number;
  query: string;
  step: string;
  signal: LandingSignal;
}

const BEATS = [
  {
    badge: "bg-green text-green-ink",
    n: "1",
    title: "Ask",
    body: "One plain-language question. No catalog to browse, no forms.",
  },
  {
    badge: "bg-yellow text-ink",
    n: "2",
    title: "Grounded answer",
    body: "Pulled from the library with sources, or an honest “not covered.”",
  },
  {
    badge: "bg-coral text-ink",
    n: "3",
    title: "Did it land?",
    body: "A check that records the behavior, not just that you opened a doc.",
  },
];

export function GreenroomApp() {
  const [turns, setTurns] = useState<AskResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [pendingQuery, setPendingQuery] = useState("");
  const [followPending, setFollowPending] = useState(false);
  const [error, setError] = useState<{ message: string; missingKey: boolean } | null>(
    null,
  );
  const [signals, setSignals] = useState<Record<number, LandingSignal>>({});
  const [phase, setPhase] = useState(0);
  const [evidenceCount, setEvidenceCount] = useState(0);
  const [hydrated, setHydrated] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHydrated(true);
    try {
      const raw = localStorage.getItem(EVIDENCE_KEY);
      if (raw) setEvidenceCount((JSON.parse(raw) as EvidenceRecord[]).length);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    if (!loading) {
      setPhase(0);
      return;
    }
    const id = setInterval(
      () => setPhase((p) => Math.min(p + 1, PHASES.length - 1)),
      1100,
    );
    return () => clearInterval(id);
  }, [loading]);

  const started = turns.length > 0 || loading;
  const shownQuery = turns[0]?.query ?? pendingQuery;

  async function ask(query: string) {
    setLoading(true);
    setPendingQuery(query);
    setError(null);
    setTurns([]);
    setSignals({});
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError({ message: data.error ?? "Something went wrong.", missingKey: res.status === 503 });
        return;
      }
      setTurns([data as AskResponse]);
    } catch {
      setError({ message: "Could not reach Greenroom. Is the dev server running?", missingKey: false });
    } finally {
      setLoading(false);
      requestAnimationFrame(() =>
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      );
    }
  }

  function recordEvidence(rec: EvidenceRecord) {
    try {
      const raw = localStorage.getItem(EVIDENCE_KEY);
      const list = raw ? (JSON.parse(raw) as EvidenceRecord[]) : [];
      list.push(rec);
      localStorage.setItem(EVIDENCE_KEY, JSON.stringify(list));
      setEvidenceCount(list.length);
    } catch {
      setEvidenceCount((c) => c + 1);
    }
  }

  async function handleSignal(
    turnIndex: number,
    step: string,
    signal: LandingSignal,
  ) {
    if (signals[turnIndex]) return;
    setSignals((prev) => ({ ...prev, [turnIndex]: signal }));
    recordEvidence({ ts: Date.now(), query: shownQuery, step, signal });

    setFollowPending(true);
    try {
      const res = await fetch("/api/followup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: shownQuery, priorStep: step, signal }),
      });
      const data = await res.json();
      if (res.ok) setTurns((prev) => [...prev, data as AskResponse]);
    } catch {
      /* keep the recorded signal even if the follow-up call fails */
    } finally {
      setFollowPending(false);
    }
  }

  function reset() {
    setTurns([]);
    setSignals({});
    setError(null);
    setPendingQuery("");
  }

  return (
    <div className="min-h-screen">
      <Masthead active="show" />

      {/* The cover — first load */}
      {!started && (
        <main className="mx-auto max-w-6xl px-6 pb-20">
          <section className="grid animate-rise items-center gap-8 rounded-hero bg-card p-7 sm:p-12 lg:grid-cols-[1.45fr_1fr] lg:gap-12">
            <div>
              <span className="kicker text-green-deep">
                Now playing · your development
              </span>
              <h1 className="display mt-4 text-[clamp(2rem,5vw,3.9rem)] leading-[1.05]">
                <span className="whitespace-nowrap">
                  From <span className="ink-pill">stuck</span>
                </span>{" "}
                <span className="whitespace-nowrap">
                  to a <span className="mint-hl">next move</span>
                </span>{" "}
                <span className="whitespace-nowrap">you&rsquo;ll take</span>
              </h1>
              <p className="mt-5 max-w-reading text-lg leading-relaxed text-muted">
                Describe the moment in plain words. Greenroom answers from
                Strand&rsquo;s own development library, shows its sources, and
                writes you a running order you can follow.
              </p>
              <div className="mt-7">
                <AskForm onAsk={ask} loading={loading} />
              </div>
            </div>

            <div className="rounded-card bg-green p-8 text-green-ink">
              <p className="display text-[1.9rem] leading-[1.15]">
                Every answer cites its sources, and scored{" "}
                <span className="whitespace-nowrap">{MEAN_GROUNDEDNESS}/100</span>{" "}
                for groundedness across the eval set.
              </p>
              <p className="mt-4 text-sm font-medium leading-relaxed text-green-ink/80">
                Real RAG over Strand&rsquo;s library, graded by an independent
                model and a red-team pass.
              </p>
              <Link
                href="/evals"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-green-ink underline decoration-green-ink/30 underline-offset-4 hover:decoration-green-ink"
              >
                See the reviews
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </section>

          {/* A light beat between the cover and the steps: someone in motion,
              from stuck to the next move. Decorative, runs in from the left. */}
          <RevealFrom direction="left" className="mt-2 sm:mt-4">
            <SprintingDoodle className="h-auto w-[clamp(180px,30vw,300px)]" />
          </RevealFrom>

          <section className="mt-2 grid gap-5 sm:grid-cols-3">
            {BEATS.map((b) => (
              <div key={b.n} className="lift rounded-card bg-card p-7">
                <span
                  className={`tile-icon flex h-10 w-10 items-center justify-center rounded-full text-[15px] font-bold ${b.badge}`}
                >
                  {b.n}
                </span>
                <h3 className="display mt-5 text-xl">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{b.body}</p>
              </div>
            ))}
          </section>

          <RevealFrom direction="right" className="mt-5">
            <Link
              href="/wings"
              className="lift group flex flex-col gap-6 rounded-hero bg-ink p-8 text-bg sm:flex-row sm:items-center sm:justify-between sm:p-10"
            >
              <div>
                <span className="kicker text-green">In the flow of work</span>
                <p className="display mt-2 text-[clamp(1.5rem,3vw,1.9rem)] leading-tight">
                  Greenroom doesn&rsquo;t wait to be visited.
                </p>
                <p className="mt-2 max-w-reading text-[15px] leading-relaxed text-bg/65">
                  Same engine, surfaced where you already are. A nudge in Slack
                  before the 1:1, the prep before a hard conversation.
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-green px-5 py-3 text-sm font-bold text-green-ink transition-transform duration-200 group-hover:translate-x-1 sm:self-auto">
                See it reach you in Slack
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </RevealFrom>
        </main>
      )}

      {/* The working view — after the ask */}
      {started && (
        <main className="mx-auto max-w-3xl px-6 pb-24 pt-6">
          {shownQuery && (
            <div className="flex items-start justify-between gap-5">
              <div>
                <span className="kicker text-green-deep">The ask</span>
                <p className="mt-2 text-[clamp(1.5rem,3vw,2rem)] font-bold leading-tight tracking-[-0.01em] text-ink">
                  {shownQuery}
                </p>
              </div>
              <button
                type="button"
                onClick={reset}
                className="mt-1 flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-card px-4 py-2 text-[13px] font-medium text-ink-soft transition-colors hover:border-ink"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                New question
              </button>
            </div>
          )}

          <div ref={resultsRef}>
            {error && (
              <div className="mt-8 rounded-card border-2 border-bad bg-bad/5 p-6">
                <p className="font-display text-lg font-bold text-bad">
                  Greenroom hit a snag
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {error.message}
                </p>
                {error.missingKey && (
                  <p className="mt-2 font-mono text-[12px] leading-relaxed text-muted">
                    Copy .env.local.example to .env.local, add your
                    ANTHROPIC_API_KEY, then restart the dev server.
                  </p>
                )}
              </div>
            )}

            {loading && (
              <div className="mt-8 animate-rise rounded-card bg-card p-7">
                <div className="flex items-center gap-2.5 text-[13px] font-semibold text-green-deep">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {PHASES[phase]}…
                </div>
                {/* pipeline indicator: embed -> retrieve -> ground -> compose */}
                <div className="mt-5 flex items-center gap-1.5">
                  {PIPELINE.map((label, i) => (
                    <div key={label} className="flex flex-1 items-center gap-1.5">
                      <div className="flex flex-col items-center gap-1.5">
                        <span
                          className={`h-2.5 w-2.5 rounded-full transition-colors duration-300 ${
                            i <= phase ? "bg-green" : "bg-line"
                          }`}
                        />
                        <span
                          className={`text-[10px] font-bold uppercase tracking-[0.08em] transition-colors duration-300 ${
                            i <= phase ? "text-green-deep" : "text-muted/60"
                          }`}
                        >
                          {label}
                        </span>
                      </div>
                      {i < PIPELINE.length - 1 && (
                        <span className="mb-4 h-px flex-1 overflow-hidden bg-line">
                          <span
                            className={`block h-full bg-green transition-all duration-500 ${
                              i < phase ? "w-full" : "w-0"
                            }`}
                          />
                        </span>
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-6 space-y-3">
                  <div className="skeleton h-4 w-3/4 rounded" />
                  <div className="skeleton h-4 w-full rounded" />
                  <div className="skeleton h-4 w-5/6 rounded" />
                </div>
              </div>
            )}

            {turns.map((turn, i) => {
              const showLoop = turn.path.length > 0;
              return (
                <div key={i}>
                  {i > 0 && (
                    <div className="mb-1 mt-12 flex items-center gap-3">
                      <span className="kicker text-coral-deep">
                        Encore · based on how it landed
                      </span>
                      <span className="h-px flex-1 bg-line" />
                    </div>
                  )}
                  <Stagger className="mt-6 space-y-5">
                    {turn.mode === "clarify" ? (
                      <StaggerItem>
                        <ClarifyCard
                          question={turn.clarifyingQuestion ?? turn.answer}
                          disabled={loading}
                          onReply={(reply) => ask(`${shownQuery} (${reply})`)}
                        />
                      </StaggerItem>
                    ) : (
                      <>
                        <StaggerItem>
                          <Answer result={turn} />
                        </StaggerItem>
                        {turn.path.length > 0 && (
                          <StaggerItem>
                            <PathSteps
                              path={turn.path}
                              title={
                                i === 0 ? "The running order" : "Revised running order"
                              }
                            />
                          </StaggerItem>
                        )}
                        {showLoop && (
                          <StaggerItem>
                            <DidItLand
                              step={turn.path[0].step}
                              recorded={signals[i] ?? null}
                              pending={followPending && i === turns.length - 1}
                              onSignal={(sig) =>
                                handleSignal(i, turn.path[0].step, sig)
                              }
                            />
                          </StaggerItem>
                        )}
                      </>
                    )}
                    <StaggerItem>
                      <WiredPanel result={turn} />
                    </StaggerItem>
                  </Stagger>
                </div>
              );
            })}

            {followPending && (
              <div className="mt-6 flex items-center gap-2.5 text-[13px] font-semibold text-green-deep">
                <Loader2 className="h-4 w-4 animate-spin" />
                Adjusting based on how it landed…
              </div>
            )}

            {hydrated && evidenceCount > 0 && (
              <p className="mt-8 text-center text-[12px] font-medium text-muted">
                {evidenceCount} behavior signal{evidenceCount === 1 ? "" : "s"}{" "}
                logged this session · Kirkpatrick L3
              </p>
            )}
          </div>
        </main>
      )}

      <Footer />
    </div>
  );
}

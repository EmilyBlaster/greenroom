import type { Metadata } from "next";
import {
  Database,
  Gauge,
  GitBranch,
  Activity,
  Rocket,
  Scale,
  type LucideIcon,
} from "lucide-react";
import { Masthead } from "@/components/Masthead";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/motion/Reveal";
import { RevealFrom } from "@/components/motion/RevealFrom";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { SessionEvidence } from "@/components/SessionEvidence";

export const metadata: Metadata = {
  title: "The Transfer · outcomes and the road to production",
};

const LEVELS: {
  level: string;
  question: string;
  measure: string;
  status: "Live" | "Planned";
  tone: "green" | "plain";
}[] = [
  {
    level: "L1 · Reaction",
    question: "Was it worth opening?",
    measure: "A lightweight useful / not-useful on each answer.",
    status: "Planned",
    tone: "plain",
  },
  {
    level: "L2 · Learning",
    question: "Did the idea land?",
    measure: "Whether the person can restate the next step in their words.",
    status: "Planned",
    tone: "plain",
  },
  {
    level: "L3 · Behavior",
    question: "Did they actually do it?",
    measure:
      "The did-it-land signal on the first cue. This is the one Greenroom captures today.",
    status: "Live",
    tone: "green",
  },
  {
    level: "L4 · Results",
    question: "Did anything change?",
    measure:
      "Peer and manager-observed change, aggregated over time across a team.",
    status: "Planned",
    tone: "plain",
  },
];

const HANDOFF: {
  tag: string;
  title: string;
  body: string;
  Icon: LucideIcon;
}[] = [
  {
    tag: "Data & content",
    Icon: Database,
    title: "A governed store the Talent team owns",
    body: "The seeded library becomes a content store the team authors into, behind a real vector index. Calendar and Slack supply the triggers.",
  },
  {
    tag: "Latency & cost",
    Icon: Gauge,
    title: "Seconds and cents per answer",
    body: "~10s per answer today, a few cents a session, with a cached system prefix and capped output. Streaming and batching tighten it further at scale.",
  },
  {
    tag: "Evaluation in CI",
    Icon: GitBranch,
    title: "The Reviews become a release gate",
    body: "The labeled eval set runs on every library or prompt change. Ship only if retrieval, refusal, and groundedness hold. Add human-rated sampling.",
  },
  {
    tag: "Monitoring",
    Icon: Activity,
    title: "Watch groundedness and refusals live",
    body: "Production dashboards on groundedness, refusal rate, and retrieval drift, with alerts when the curve moves.",
  },
  {
    tag: "Rollout",
    Icon: Rocket,
    title: "Pilot one team, measure the L3 lift, expand",
    body: "Start with a single team, prove a behavior-change lift, then widen. The Slack and calendar surfaces ride existing tools, so adoption is low-friction.",
  },
  {
    tag: "Buy vs build",
    Icon: Scale,
    title: "Build the judgment, buy the commodities",
    body: "Build the orchestration and the evals (the real IP). Buy the model and embeddings, integrate the vector store, Slack, calendar, and HRIS.",
  },
];

export default function TransferPage() {
  return (
    <div className="min-h-screen">
      <Masthead active="transfer" />

      <main className="mx-auto max-w-5xl overflow-x-clip px-6 pb-24 pt-6">
        <span className="kicker text-green-deep">Outcomes &amp; production</span>
        <h1 className="display mt-3 text-[clamp(2.6rem,5.5vw,4rem)] leading-[1.0]">
          The Transfer
        </h1>
        <p className="mt-5 max-w-reading text-lg leading-relaxed text-ink-soft">
          A prototype earns a transfer to the main stage when two things are
          true: you can show it changes behavior, and you know exactly how it
          ships. Here is how Greenroom would measure success, and what it takes
          to move it from this demo to production.
        </p>

        {/* Measurement framework */}
        <h2 className="kicker mb-3 mt-12">How we&rsquo;d know it works</h2>
        <Reveal className="grid gap-4 sm:grid-cols-2">
          {LEVELS.map((l) => {
            const green = l.tone === "green";
            return (
              <div
                key={l.level}
                className={`rounded-card p-7 ${green ? "bg-green text-green-ink" : "bg-card"}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`text-[12px] font-bold uppercase tracking-[0.1em] ${
                      green ? "text-green-ink/70" : "text-green-deep"
                    }`}
                  >
                    {l.level}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] ${
                      l.status === "Live"
                        ? green
                          ? "bg-green-ink text-green"
                          : "bg-green/15 text-green-deep"
                        : "bg-bg text-muted"
                    }`}
                  >
                    {l.status}
                  </span>
                </div>
                <p
                  className={`display mt-4 text-xl leading-tight ${green ? "text-green-ink" : "text-ink"}`}
                >
                  {l.question}
                </p>
                <p
                  className={`mt-2 text-[15px] leading-relaxed ${green ? "text-green-ink/85" : "text-muted"}`}
                >
                  {l.measure}
                </p>
              </div>
            );
          })}
        </Reveal>

        <p className="mt-5 max-w-reading text-[15px] leading-relaxed text-ink-soft">
          The bet is simple: a static library can prove L1, that someone opened a
          page. Greenroom is built to prove L3, that the behavior happened. That
          is the difference between content delivery and behavior change.
        </p>

        {/* Live session evidence */}
        <div className="mt-6">
          <SessionEvidence />
        </div>

        {/* Production handoff */}
        <h2 className="kicker mb-3 mt-14">From this demo to production</h2>
        <Stagger inView className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {HANDOFF.map((h) => (
            <StaggerItem key={h.tag} className="h-full">
              <div className="lift flex h-full flex-col rounded-card bg-card p-6">
                <span className="tile-icon mb-4 flex h-10 w-10 items-center justify-center rounded-[12px] bg-green/12 text-green-deep">
                  <h.Icon className="h-5 w-5" strokeWidth={2} />
                </span>
                <div className="text-[12px] font-bold uppercase tracking-[0.1em] text-green-deep">
                  {h.tag}
                </div>
                <h3 className="display mt-3 text-lg leading-tight">{h.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">
                  {h.body}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <RevealFrom direction="right" className="mt-6">
        <div className="rounded-card bg-ink px-7 py-8 text-bg sm:px-9">
          <h2 className="display text-2xl">Governance, before launch</h2>
          <p className="mt-3 max-w-reading text-[15px] leading-relaxed text-bg/80">
            The same posture as House Rules, made formal: a privacy and fairness
            review with Legal and Infosec, consented and aggregated outcome data,
            and a governed content store the Talent team owns. The measurement
            serves the person&rsquo;s growth, never surveillance.
          </p>
        </div>
        </RevealFrom>

        <p className="mt-8 max-w-reading text-[13px] leading-relaxed text-muted">
          Greenroom is a portfolio prototype. The outcomes framework and
          production plan are how a real Talent AI feature would move from demo to
          deployment, written to be acted on, not just admired.
        </p>
      </main>
      <Footer />
    </div>
  );
}

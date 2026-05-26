import type { Metadata } from "next";
import { Masthead } from "@/components/Masthead";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/motion/Reveal";
import { UNCOVERED_THRESHOLD } from "@/lib/prompt";

export const metadata: Metadata = {
  title: "House Rules · how Greenroom is kept safe",
};

const BADGES = [
  "bg-green text-green-ink",
  "bg-yellow text-ink",
  "bg-coral text-ink",
];

const RULES: { tag: string; title: string; body: string }[] = [
  {
    tag: "Scope",
    title: "It stays inside the governed library.",
    body: "Greenroom answers only from Strand's curated People Development content. It is instructed to use the retrieved sources and nothing else, so it cannot wander into ungoverned or off-brand advice the Talent team never sanctioned.",
  },
  {
    tag: "Refusal",
    title: "It refuses rather than guesses.",
    body: `When the best retrieval similarity falls below ${UNCOVERED_THRESHOLD}, Greenroom declines before any model call and says the library does not cover the question. Saying "I don't have that" is a feature, not a failure.`,
  },
  {
    tag: "Integrity",
    title: "It cites only what it actually retrieved.",
    body: "A server-side check confirms every cited source was in the retrieved set. Anything outside it is flagged on the run sheet, not trusted. The model does not get to grade its own grounding.",
  },
  {
    tag: "Privacy",
    title: "It collects no personal data.",
    body: "No login, no PII, no individual tracking. The 'did it land?' signal is stored in your own browser for this demo. In production it would be consented and reported in aggregate, never used to surveil or rate a person.",
  },
  {
    tag: "Fairness",
    title: "It never rates or decides about people.",
    body: "Greenroom coaches behavior. It does not score employees, feed performance reviews, or make decisions about individuals. The measurement it captures is whether a behavior happened, framed for the person's own growth.",
  },
  {
    tag: "Human in the loop",
    title: "It hands off to a person when a person is needed.",
    body: "Some development needs a human: a mentor conversation, a coach, a manager. Greenroom points there rather than pretending to replace it.",
  },
  {
    tag: "Reviewable",
    title: "It is built to be inspected.",
    body: "Every answer exposes its model, retrieval, and groundedness on the run sheet, and the whole system is graded in The Reviews. Before production, this routes to Legal and Infosec for a privacy and fairness review, the same way a real Talent AI feature would.",
  },
];

const WONT_DO = [
  "Answer outside Strand's governed library",
  "Store or request personal or sensitive data",
  "Rate, rank, or make decisions about individuals",
  "Feed performance reviews or surveillance",
  "Invent advice when the library is silent",
];

export default function TrustPage() {
  return (
    <div className="min-h-screen">
      <Masthead active="rules" />

      <main className="mx-auto max-w-5xl px-6 pb-24 pt-6">
        <span className="kicker text-green-deep">Guardrails &amp; responsible AI</span>
        <h1 className="display mt-3 text-[clamp(2.6rem,5.5vw,4rem)] leading-[1.0]">
          House Rules
        </h1>
        <p className="mt-5 max-w-reading text-lg leading-relaxed text-ink-soft">
          A Talent AI tool earns trust by what it refuses to do. These are the
          rules built into Greenroom from the start, not bolted on after. They
          are the same privacy-first, governed-content posture a real People
          Development feature would need before it ships.
        </p>

        <Reveal className="mt-9 grid gap-4 sm:grid-cols-2">
          {RULES.map((r, i) => (
            <div key={r.tag} className="lift rounded-card bg-card p-7">
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-[14px] font-bold ${
                    BADGES[i % BADGES.length]
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-muted">
                  {r.tag}
                </span>
              </div>
              <h3 className="display mt-4 text-xl leading-tight">{r.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                {r.body}
              </p>
            </div>
          ))}
        </Reveal>

        <div className="mt-6 rounded-card bg-ink px-7 py-8 text-bg">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.12em] text-bg/55">
            What Greenroom will not do
          </h2>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {WONT_DO.map((w) => (
              <li key={w} className="flex items-start gap-3">
                <span className="mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-coral" />
                <span className="text-bg/90">{w}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-8 max-w-reading text-[13px] leading-relaxed text-muted">
          In production these rules become contracts: a governed content store
          the Talent team owns, consented and aggregated outcome data, and a
          privacy and fairness review with Legal and Infosec before launch.
        </p>
      </main>
      <Footer />
    </div>
  );
}

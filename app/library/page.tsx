import type { Metadata } from "next";
import { Masthead } from "@/components/Masthead";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/motion/Reveal";
import { LIBRARY } from "@/lib/library";
import { RETRIEVAL_EMBEDDING_MODEL } from "@/lib/retrieval";

export const metadata: Metadata = {
  title: "The Library · Strand's governed People Development corpus",
};

export default function LibraryPage() {
  const count = LIBRARY.length;
  const totalMin = LIBRARY.reduce((s, i) => s + i.minutes, 0);
  const formats = new Set(LIBRARY.map((i) => i.type)).size;

  return (
    <div className="min-h-screen">
      <Masthead active="library" />

      <main className="mx-auto max-w-5xl px-6 pb-24 pt-6">
        <span className="kicker text-green-deep">The corpus</span>
        <h1 className="display mt-3 text-[clamp(2.6rem,5.5vw,4rem)] leading-[1.0]">
          The Library
        </h1>
        <p className="mt-5 max-w-reading text-lg leading-relaxed text-ink-soft">
          This is the governed content Greenroom answers from. Every reply on The
          Show is grounded in one of these items, surfaced by embedding
          similarity. Nothing here, nothing in the answer. That is the whole
          point of the guardrail: the model cannot wander past what the People
          Development team has sanctioned.
        </p>

        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-[13px] font-medium text-muted">
          <span>
            <span className="font-bold text-ink">{count}</span> items
          </span>
          <span>
            <span className="font-bold text-ink">{totalMin}</span> minutes of
            content
          </span>
          <span>
            <span className="font-bold text-ink">{formats}</span> formats
          </span>
          <span>embedded with {RETRIEVAL_EMBEDDING_MODEL}</span>
        </div>

        <Reveal className="mt-9 overflow-hidden rounded-card bg-card">
          {LIBRARY.map((item, i) => (
            <div
              key={item.id}
              className={`px-6 py-5 transition-colors hover:bg-green/5 ${
                i > 0 ? "border-t border-line" : ""
              }`}
            >
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.08em] text-muted">
                <span className="h-2 w-2 rounded-full bg-green" />
                <span>{item.type}</span>
                <span aria-hidden>·</span>
                <span>{item.minutes} min</span>
              </div>
              <h2 className="mt-1.5 text-[17px] font-semibold leading-snug text-ink">
                {item.title}
              </h2>
              <p className="mt-1 text-sm leading-snug text-muted">
                {item.summary}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {item.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-line px-2 py-0.5 text-[11px] font-medium text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </Reveal>

        <p className="mt-8 max-w-reading text-[13px] leading-relaxed text-muted">
          All items are illustrative, written for this prototype. In production
          this becomes a content store the Talent team authors into, behind a
          real vector index, with the same retrieval and grounding contract used
          here.
        </p>
      </main>
      <Footer />
    </div>
  );
}

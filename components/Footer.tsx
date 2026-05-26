import { Mail } from "lucide-react";
import { GreenroomMark } from "./Wordmark";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-7 px-6 py-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <GreenroomMark className="h-5 w-5" />
            <span className="font-display text-[17px] font-extrabold tracking-[-0.02em] text-ink">
              Greenroom
            </span>
          </div>
          <p className="mt-3 max-w-reading text-[13px] leading-relaxed text-muted">
            A portfolio prototype by Emily Green at caboodle design. Strand is a
            fictional streaming company and the library is illustrative. The
            retrieval is real (all-MiniLM-L6-v2 embeddings, cosine similarity)
            and the answers are real Claude calls. Built solo.
          </p>
          <a
            href="mailto:hello@caboodledesign.info"
            className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink transition-colors hover:text-green-deep"
          >
            <Mail className="h-3.5 w-3.5" />
            hello@caboodledesign.info
          </a>
        </div>

        <div className="flex shrink-0 items-center gap-2.5 sm:justify-end">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green text-[15px] font-bold text-green-ink">
            &copy;
          </span>
          <span className="text-[12px] font-medium leading-tight text-muted">
            2026
            <br />
            caboodle&nbsp;design
          </span>
        </div>
      </div>
    </footer>
  );
}

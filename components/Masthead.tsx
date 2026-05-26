import Link from "next/link";
import { Wordmark } from "./Wordmark";

type Active =
  | "show"
  | "library"
  | "wings"
  | "reviews"
  | "rules"
  | "transfer";

const NAV: { key: Active; href: string; label: string }[] = [
  { key: "show", href: "/", label: "The Show" },
  { key: "wings", href: "/wings", label: "The Wings" },
  { key: "library", href: "/library", label: "The Library" },
  { key: "reviews", href: "/evals", label: "The Reviews" },
  { key: "rules", href: "/trust", label: "House Rules" },
  { key: "transfer", href: "/transfer", label: "The Transfer" },
];

export function Masthead({ active }: { active: Active }) {
  return (
    <header className="sticky top-0 z-20 bg-bg/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link href="/" aria-label="Greenroom home">
          <Wordmark />
        </Link>
        <nav className="-mr-1 flex items-center gap-3 overflow-x-auto sm:gap-6">
          {NAV.map((item) => {
            const isActive = item.key === active;
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`whitespace-nowrap py-1.5 text-[13px] font-medium transition-colors sm:text-[14px] ${
                  isActive
                    ? "text-ink underline decoration-green decoration-2 underline-offset-[6px]"
                    : "text-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/"
            className="hidden shrink-0 rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-bg transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 sm:inline-block"
          >
            What&rsquo;s the move?
          </Link>
        </nav>
      </div>
    </header>
  );
}

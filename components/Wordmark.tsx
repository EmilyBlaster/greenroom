/** Greenroom mark: a green dot with an ink core. Simple, modern, confident. */
export function GreenroomMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="#35C878" />
      <circle cx="16" cy="16" r="6" fill="#141312" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <div className="flex items-center gap-2.5">
      <GreenroomMark className="h-7 w-7" />
      <span className="font-display text-[22px] font-extrabold tracking-[-0.02em] text-ink">
        Greenroom
      </span>
    </div>
  );
}

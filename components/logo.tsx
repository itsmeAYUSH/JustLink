/**
 * The JustLink logo: a "j" whose tail curls round into a link, with a dot above it.
 * The curl is indigo and the dot coral. app/icon.svg draws the same shapes for the
 * browser tab.
 */
const CURL = "M47.5 26.5V39A16.5 16.5 0 0 1 14.5 39A8.75 8.75 0 0 1 32 39";

export function LogoMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d={CURL} fill="none" stroke="var(--color-primary)" strokeWidth="11" strokeLinecap="round" />
      <circle cx="47.5" cy="10" r="7.75" fill="var(--color-accent)" />
    </svg>
  );
}

/** Mark and name together. The mark tips over when the link around it is hovered. */
export function Logo() {
  return (
    <span className="inline-flex items-center gap-2">
      <LogoMark className="size-7 transition-[rotate] duration-500 group-hover:-rotate-[20deg]" />
      <span className="text-lg font-bold tracking-[-0.04em]">justlink</span>
    </span>
  );
}

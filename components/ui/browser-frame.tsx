import type { ReactNode } from "react";

/**
 * A quiet window around a screen recording. The outer corner is the inner one plus the
 * padding, so the two curves run parallel.
 */
export function BrowserFrame({
  children,
  bar = true,
}: {
  children: ReactNode;
  /** Off for a recording that shows a browser bar of its own. */
  bar?: boolean;
}) {
  return (
    <div className="rounded-[20px] border border-line bg-soft p-2 shadow-[0_40px_80px_-48px_rgb(12_12_13/0.35)]">
      {bar && (
        <div className="flex h-8 items-center gap-1.5 px-2" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-accent" />
          <span className="size-2.5 rounded-full bg-secondary" />
          <span className="size-2.5 rounded-full bg-primary" />
        </div>
      )}
      <div className="overflow-hidden rounded-xl border border-line">{children}</div>
    </div>
  );
}

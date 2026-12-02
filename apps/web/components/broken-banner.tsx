import { recheckBrokenLinks } from "@/app/actions";
import { AlertIcon } from "./icons";
import { SubmitButton } from "./submit-button";

/** The top of the Broken links view: what counts as broken, and a button to check them all again. */
export function BrokenBanner({ count }: { count: number }) {
  return (
    <section className="mb-4 flex flex-wrap items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-sm text-muted">
      <AlertIcon className="size-4 shrink-0 text-accent-ink" />
      <p className="min-w-60 flex-1">
        {count === 0
          ? "No broken links. Every saved page loaded the last time it was checked."
          : "These pages failed to load or answered with an error the last time they were checked. Check again to see which ones are back."}
      </p>
      {count > 0 && (
        <form action={recheckBrokenLinks}>
          <SubmitButton variant="secondary" pendingText="Checking…" className="px-4 py-1.5 text-xs">
            Check again
          </SubmitButton>
        </form>
      )}
    </section>
  );
}

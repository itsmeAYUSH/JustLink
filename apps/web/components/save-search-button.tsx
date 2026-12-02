"use client";

import { useState } from "react";
import { saveSearch } from "@/app/actions";
import type { Filters } from "@/lib/filters";
import { SearchIcon } from "./icons";
import { SubmitButton } from "./submit-button";

/** Keeps the search on screen under a name in the sidebar. */
export function SaveSearchButton({ filters, suggestion }: { filters: Filters; suggestion: string }) {
  const [open, setOpen] = useState(false);

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-sm text-muted transition-colors hover:bg-subtle hover:text-ink focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:outline-none"
      >
        <SearchIcon className="size-3.5" />
        Save search
      </button>
    );
  }

  return (
    <form
      action={async (formData) => {
        await saveSearch(formData);
        setOpen(false);
      }}
      className="flex items-center gap-1.5"
    >
      <input type="hidden" name="q" value={filters.q} />
      <input type="hidden" name="tag" value={filters.tag ?? ""} />
      <input type="hidden" name="scope" value={filters.scope} />
      <input type="hidden" name="collection" value={filters.collection ?? ""} />
      <input
        name="name"
        defaultValue={suggestion}
        maxLength={60}
        required
        autoFocus
        aria-label="Name for this search"
        onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
        className="h-9 w-40 rounded-lg border border-line bg-surface px-3 text-sm outline-none focus:border-brand/50 focus:ring-3 focus:ring-brand/15"
      />
      <SubmitButton pendingText="Saving…" className="h-9">
        Save
      </SubmitButton>
      <button type="button" onClick={() => setOpen(false)} className="h-9 rounded-lg px-3 text-sm text-muted hover:text-ink">
        Cancel
      </button>
    </form>
  );
}

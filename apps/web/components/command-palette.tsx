"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { applyTheme } from "@/lib/theme";
import { SearchIcon } from "./icons";

export type PaletteItem = {
  id: string;
  label: string;
  /** A group heading: "Go to", "Folders", "Saved searches", "Do". */
  group: string;
  /** Where it goes. Items without one run an `action`. */
  href?: string;
  action?: "search" | "add" | "theme-light" | "theme-dark" | "theme-system";
  /** Words that also find it. */
  keywords?: string;
  hint?: string;
};

const OPEN_EVENT = "justlink:palette";

/** Opens the palette from anywhere (the header button). */
export function openPalette() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

function typing(target: EventTarget | null): boolean {
  const element = target as HTMLElement | null;
  return Boolean(element?.closest?.("input, textarea, select, [contenteditable='true']"));
}

/**
 * The command palette (Ctrl or Cmd + K) and the single-key shortcuts:
 * "/" jumps to search, "n" to the add-link box, "?" shows this help.
 */
export function CommandPalette({ items }: { items: PaletteItem[] }) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);

  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (words.length === 0) return items;
    return items.filter((item) => {
      const haystack = `${item.label} ${item.group} ${item.keywords ?? ""}`.toLowerCase();
      return words.every((word) => haystack.includes(word));
    });
  }, [items, query]);

  function show() {
    setQuery("");
    setActive(0);
    if (!dialogRef.current?.open) dialogRef.current?.showModal();
    setOpen(true);
    requestAnimationFrame(() => inputRef.current?.focus());
  }

  function hide() {
    dialogRef.current?.close();
  }

  function focusLater(selector: string) {
    let tries = 0;
    const attempt = () => {
      const element = document.querySelector<HTMLElement>(selector);
      if (element) {
        element.focus();
        element.scrollIntoView({ block: "nearest" });
      } else if (tries++ < 20) setTimeout(attempt, 100);
    };
    attempt();
  }

  function run(item: PaletteItem) {
    hide();
    if (item.href) router.push(item.href);
    else if (item.action === "theme-light") applyTheme("light");
    else if (item.action === "theme-dark") applyTheme("dark");
    else if (item.action === "theme-system") applyTheme("system");
    else if (item.action === "search") focusLater("input[type='search']");
    else if (item.action === "add") {
      if (document.querySelector("#url")) focusLater("#url");
      else {
        router.push("/");
        focusLater("#url");
      }
    }
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialogRef.current?.open) hide();
        else show();
        return;
      }
      if (event.ctrlKey || event.metaKey || event.altKey || typing(event.target) || dialogRef.current?.open) return;
      if (event.key === "/") {
        event.preventDefault();
        focusLater("input[type='search']");
      } else if (event.key === "n") {
        event.preventDefault();
        focusLater("#url");
      } else if (event.key === "?") {
        event.preventDefault();
        show();
      }
    };
    const onOpen = () => show();
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    document.getElementById(`palette-item-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  function onInputKey(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index) => Math.min(index + 1, results.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) => Math.max(index - 1, 0));
    } else if (event.key === "Enter" && !event.nativeEvent.isComposing) {
      event.preventDefault();
      const item = results[active];
      if (item) run(item);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Command palette"
      onClose={() => setOpen(false)}
      onClick={(event) => {
        if (event.target === event.currentTarget) hide();
      }}
      className="m-0 mx-auto mt-[12vh] w-[calc(100%-2rem)] max-w-xl overflow-hidden rounded-xl border border-line bg-surface p-0 text-left text-base font-normal text-ink shadow-2xl backdrop:bg-black/40 backdrop:backdrop-blur-sm open:motion-safe:animate-fade-up"
    >
      {open && (
        <>
          <div className="flex items-center gap-3 border-b border-line px-4">
            <SearchIcon className="size-4 shrink-0 text-muted" />
            <input
              ref={inputRef}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
              }}
              onKeyDown={onInputKey}
              placeholder="Go to a folder, search, or run a command…"
              aria-label="Command"
              role="combobox"
              aria-expanded="true"
              aria-controls="palette-list"
              className="h-12 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted/80"
            />
            <kbd className="rounded-md border border-line px-1.5 py-0.5 text-[11px] text-muted">Esc</kbd>
          </div>
          <ul id="palette-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
            {results.length === 0 && <li className="px-3 py-8 text-center text-sm text-muted">Nothing matches “{query}”.</li>}
            {results.map((item, index) => {
              const heading = index === 0 || results[index - 1]!.group !== item.group;
              return (
                <li key={item.id} role="presentation">
                  {heading && (
                    <p className="px-3 pt-2 pb-1 text-[11px] font-medium tracking-wider text-muted uppercase">{item.group}</p>
                  )}
                  <button
                    type="button"
                    id={`palette-item-${index}`}
                    role="option"
                    aria-selected={index === active}
                    onMouseMove={() => setActive(index)}
                    onClick={() => run(item)}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                      index === active ? "bg-brand-soft text-brand-ink" : "text-ink/90"
                    }`}
                  >
                    <span className="min-w-0 truncate">{item.label}</span>
                    {item.hint && <kbd className="rounded-md border border-line px-1.5 py-0.5 text-[11px] text-muted">{item.hint}</kbd>}
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="flex flex-wrap gap-x-4 gap-y-1 border-t border-line px-4 py-2.5 text-xs text-muted">
            <span><kbd className="font-sans">/</kbd> search</span>
            <span><kbd className="font-sans">n</kbd> add a link</span>
            <span><kbd className="font-sans">Ctrl</kbd> + <kbd className="font-sans">K</kbd> this menu</span>
            <span><kbd className="font-sans">↑↓</kbd> choose · <kbd className="font-sans">Enter</kbd> open</span>
          </p>
        </>
      )}
    </dialog>
  );
}

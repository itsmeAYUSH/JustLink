"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Layers, Lock, Puzzle, Search } from "lucide-react";
import { BrowserFrame } from "@/components/ui/browser-frame";
import { DemoVideo } from "@/components/ui/demo-video";
import { Reveal } from "@/components/ui/reveal";
import { CLIPS } from "@/lib/clips";

/** Each tab has one of the three colours: its pill, and the glow behind its recording. */
const TABS = [
  { clip: CLIPS.search, title: "Search", icon: Search, pill: "bg-primary", text: "text-white", glow: "bg-primary" },
  { clip: CLIPS.lock, title: "Lock", icon: Lock, pill: "bg-accent", text: "text-ink", glow: "bg-accent" },
  { clip: CLIPS.select, title: "Organize", icon: Layers, pill: "bg-secondary-ink", text: "text-white", glow: "bg-secondary" },
  { clip: CLIPS.extension, title: "Extension", icon: Puzzle, pill: "bg-primary", text: "text-white", glow: "bg-primary" },
];

/** Four recordings behind four tabs; each moves on to the next when it ends. */
export function Showcase() {
  const [active, setActive] = useState(0);
  /** The visitor picked a tab: stay on it and loop. */
  const [held, setHeld] = useState(false);
  const bar = useRef<HTMLSpanElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const tab = TABS[active];

  function show(index: number) {
    if (bar.current) bar.current.style.scale = "0 1";
    setActive(index);
  }

  function choose(index: number) {
    show(index);
    setHeld(true);
  }

  function onKeyDown(event: KeyboardEvent) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + TABS.length) % TABS.length;
    choose(next);
    buttons.current[next]?.focus();
  }

  return (
    <section id="demo" className="shell py-24 sm:py-32 lg:py-40">
      <Reveal className="text-center">
        <h2 className="heading">
          See it work<span className="text-accent">.</span>
        </h2>

        <div className="mt-10 rounded-full border border-line bg-soft p-1.5 sm:mx-auto sm:max-w-2xl">
          <div role="tablist" aria-label="Demos" onKeyDown={onKeyDown} className="relative grid grid-cols-4">
            {/* One pill that slides to the chosen tab and fills as its clip plays. */}
            <span
              aria-hidden="true"
              className={`absolute inset-y-0 left-0 w-1/4 overflow-hidden rounded-full shadow-md transition-[translate,background-color] duration-500 ease-[cubic-bezier(0.34,1.3,0.5,1)] ${tab.pill}`}
              style={{ translate: `${active * 100}% 0` }}
            >
              <span ref={bar} className="absolute inset-x-0 bottom-0 h-1 origin-left bg-white/70 transition-[scale] duration-300 ease-linear" style={{ scale: "0 1" }} />
            </span>

            {TABS.map(({ clip, title, icon: Icon, text }, index) => {
              const selected = index === active;
              return (
                <button
                  key={clip.name}
                  ref={(element) => {
                    buttons.current[index] = element;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${clip.name}`}
                  aria-selected={selected}
                  aria-controls="demo-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => choose(index)}
                  className={`relative flex h-14 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-full text-[11px] font-semibold transition-[color] duration-300 sm:h-12 sm:flex-row sm:gap-2 sm:text-sm ${
                    selected ? text : "text-muted hover:text-ink"
                  }`}
                >
                  <Icon aria-hidden="true" className="size-4" />
                  {title}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-14">
        <div id="demo-panel" role="tabpanel" aria-labelledby={`tab-${tab.clip.name}`} className="relative isolate">
          <div
            aria-hidden="true"
            className={`absolute inset-x-10 top-10 bottom-0 -z-10 rounded-[3rem] opacity-30 blur-3xl transition-[background-color] duration-700 ${tab.glow}`}
          />
          <div key={tab.clip.name} className="animate-rise">
            <BrowserFrame bar={tab.clip !== CLIPS.extension}>
              <DemoVideo
                clip={tab.clip}
                loop={held}
                onProgress={(fraction) => {
                  if (bar.current) bar.current.style.scale = `${fraction} 1`;
                }}
                onEnded={() => show((active + 1) % TABS.length)}
              />
            </BrowserFrame>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

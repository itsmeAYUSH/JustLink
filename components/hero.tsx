import { ArrowRight } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { BrowserFrame } from "@/components/ui/browser-frame";
import { DemoVideo } from "@/components/ui/demo-video";
import { CLIPS } from "@/lib/clips";
import { APP_URL } from "@/lib/config";

const delay = (ms: number) => ({ animationDelay: `${ms}ms` });
const orb = (colour: string, extra?: CSSProperties) => ({ "--orb": colour, ...extra }) as CSSProperties;

/** A word of the headline, rising into place after the ones before it. */
function Word({ order, children }: { order: number; children: ReactNode }) {
  return (
    <span className="inline-block animate-rise" style={delay(80 + order * 80)}>
      {children}
    </span>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-x-clip pt-16 sm:pt-20 lg:pt-24">
      {/* Three soft colours drifting behind the headline. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <div className="orb -top-56 -left-40 size-[42rem] animate-drift" style={orb("rgb(79 70 229 / 0.22)")} />
        <div className="orb -top-40 -right-44 size-[38rem] animate-drift-slow" style={orb("rgb(255 122 89 / 0.24)")} />
        <div
          className="orb top-[22rem] left-1/4 size-[34rem] animate-drift"
          style={orb("rgb(13 148 136 / 0.18)", { animationDelay: "-6s" })}
        />
      </div>

      <div className="shell text-center">
        <h1 className="text-[clamp(2.5rem,6.2vw,4.75rem)] leading-[1.14] tracking-[-0.04em]">
          <span className="block">
            <Word order={0}>Save</Word> <Word order={1}>every</Word>{" "}
            <Word order={2}>
              <span className="relative inline-block">
                link.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 20"
                  preserveAspectRatio="none"
                  className="scribble absolute -bottom-[0.08em] left-0 h-[0.2em] w-full"
                >
                  <path
                    d="M4 14C46 5 118 3 196 11"
                    pathLength="1"
                    fill="none"
                    stroke="var(--color-accent)"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </Word>
          </span>
          <span className="block">
            <Word order={3}>Find</Word> <Word order={4}>it</Word> <Word order={5}>in</Word>{" "}
            <Word order={6}>
              <span className="grad inline-block">seconds.</span>
            </Word>
          </span>
        </h1>

        <p className="mx-auto mt-7 max-w-md animate-rise text-lg text-muted" style={delay(700)}>
          A calm, visual home for your bookmarks.
        </p>
        <div className="mt-10 flex animate-rise flex-wrap items-center justify-center gap-3" style={delay(800)}>
          <a href={APP_URL} className="btn btn-solid shine group px-7">
            Start free
            <ArrowRight className="size-4 transition-[translate] group-hover:translate-x-1" />
          </a>
          <a href="#demo" className="btn btn-outline px-7">
            See how it works
          </a>
        </div>

        <div className="mt-16 animate-rise text-left sm:mt-20" style={delay(900)}>
          <div className="tilt relative">
            {/* Colour glowing out from behind the window. */}
            <div
              aria-hidden="true"
              className="absolute inset-x-8 top-8 bottom-0 -z-10 rounded-[3rem] bg-gradient-to-r from-primary via-secondary to-accent opacity-30 blur-3xl"
            />
            <BrowserFrame>
              <DemoVideo clip={CLIPS.save} priority />
            </BrowserFrame>
          </div>
        </div>
      </div>
    </section>
  );
}

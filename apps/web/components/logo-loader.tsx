"use client";

import { useSyncExternalStore } from "react";

/**
 * The loading mark: the "j" curls up into a ring while it spins, then slowly unwinds back into
 * the "j". The curl and the ring are the same path in two shapes, so the browser can draw
 * every step between them; the dot rides the ring on the way round.
 */
const J = "M47.5 26.5V39A16.5 16.5 0 0 1 14.5 39A8.75 8.75 0 0 1 32 39";
const RING = "M48 32V32A16 16 0 0 1 16 32A16 16 0 0 1 48 32";

/** Loop length. Hold the "j", curl and spin into the ring, hold, then unwind slowly. */
const DURATION = "3s";
const TIMES = "0;0.1;0.34;0.42;1";
const SPLINES = "0 0 1 1;0.4 0 0.2 1;0 0 1 1;0.45 0 0.2 1";

function subscribe(onChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

export function LogoLoader({ className = "size-14", label = "Loading" }: { className?: string; label?: string }) {
  const still = useReducedMotion();
  const timing = { dur: DURATION, repeatCount: "indefinite", calcMode: "spline", keyTimes: TIMES, keySplines: SPLINES } as const;

  return (
    <svg viewBox="0 0 64 64" role="status" aria-label={label} className={`shrink-0 ${className}`}>
      <g>
        {!still && (
          <animateTransform
            attributeName="transform"
            type="rotate"
            values="0 32 32;0 32 32;360 32 32;360 32 32;720 32 32"
            {...timing}
          />
        )}
        <path d={J} fill="none" stroke="var(--color-brand)" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round">
          {!still && <animate attributeName="d" values={`${J};${J};${RING};${RING};${J}`} {...timing} />}
        </path>
        <circle cx="47.5" cy="10" r="7.75" fill="var(--color-accent)">
          {!still && (
            <>
              <animate attributeName="cx" values="47.5;47.5;32;32;47.5" {...timing} />
              <animate attributeName="cy" values="10;10;16;16;10" {...timing} />
              <animate attributeName="r" values="7.75;7.75;6;6;7.75" {...timing} />
            </>
          )}
        </circle>
      </g>
    </svg>
  );
}

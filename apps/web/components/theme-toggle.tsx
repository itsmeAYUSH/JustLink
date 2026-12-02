"use client";

import { useSyncExternalStore } from "react";
import { applyTheme, currentTheme, subscribeTheme } from "@/lib/theme";
import type { Theme } from "@/lib/preferences";
import { MonitorIcon, MoonIcon, SunIcon } from "./icons";

const CHOICES: { theme: Theme; label: string; icon: typeof SunIcon }[] = [
  { theme: "light", label: "Light", icon: SunIcon },
  { theme: "system", label: "System", icon: MonitorIcon },
  { theme: "dark", label: "Dark", icon: MoonIcon },
];

function useTheme(): Theme {
  return useSyncExternalStore(subscribeTheme, currentTheme, () => "system");
}

/**
 * Light, dark, or match the device. "segmented" shows all three (the sidebar); "icon" is one
 * button that steps through them (the sign-in page).
 */
export function ThemeToggle({ variant = "segmented" }: { variant?: "segmented" | "icon" }) {
  const theme = useTheme();

  if (variant === "icon") {
    const index = CHOICES.findIndex((choice) => choice.theme === theme);
    const next = CHOICES[(index + 1) % CHOICES.length]!;
    const Current = CHOICES[index]!.icon;
    return (
      <button
        type="button"
        onClick={() => applyTheme(next.theme)}
        title={`Theme: ${CHOICES[index]!.label}. Click for ${next.label}.`}
        aria-label={`Theme: ${CHOICES[index]!.label}. Switch to ${next.label}.`}
        className="grid size-10 place-items-center rounded-lg border border-line bg-surface text-muted shadow-sm transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:outline-none"
      >
        <Current className="size-[18px]" />
      </button>
    );
  }

  return (
    <div role="radiogroup" aria-label="Theme" className="grid grid-cols-3 gap-0.5 rounded-lg bg-subtle p-0.5">
      {CHOICES.map(({ theme: value, label, icon: ChoiceIcon }) => {
        const active = theme === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            title={`${label} theme`}
            onClick={() => applyTheme(value)}
            className={`flex h-8 items-center justify-center gap-1.5 rounded-md text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:outline-none ${
              active ? "bg-surface text-ink shadow-xs" : "text-muted hover:text-ink"
            }`}
          >
            <ChoiceIcon className="size-3.5" />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}

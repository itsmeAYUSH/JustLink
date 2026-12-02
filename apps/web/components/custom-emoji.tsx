"use client";

import { useId, useState } from "react";
import { firstEmoji } from "@/lib/emoji";

/**
 * A box for an icon that isn't in the list: type, paste or pick any emoji (Win + . or
 * Ctrl + Cmd + Space opens the system picker) and it becomes the folder's icon.
 */
export function CustomEmoji({ onPick }: { onPick: (emoji: string) => void }) {
  const id = useId();
  const [rejected, setRejected] = useState(false);

  return (
    <div className="mt-3">
      <label htmlFor={id} className="sr-only">
        Use your own emoji
      </label>
      <input
        id={id}
        type="text"
        inputMode="text"
        autoComplete="off"
        placeholder="Or paste your own emoji"
        aria-describedby={`${id}-help`}
        onChange={(event) => {
          const text = event.target.value;
          if (!text) return setRejected(false);
          const emoji = firstEmoji(text);
          setRejected(!emoji);
          if (emoji) {
            onPick(emoji);
            event.target.value = "";
          }
        }}
        onKeyDown={(event) => event.key === "Enter" && event.preventDefault()}
        className="h-10 w-full rounded-lg border border-line bg-surface px-3 text-sm outline-none placeholder:text-muted/80 focus:border-brand/50 focus:ring-3 focus:ring-brand/15"
      />
      <p id={`${id}-help`} role="status" className={`mt-1.5 px-1 text-[11px] leading-snug ${rejected ? "text-danger" : "text-muted"}`}>
        {rejected ? "That isn’t an emoji." : "Tip: press Win + . for the emoji picker (Mac: Ctrl + Cmd + Space)"}
      </p>
    </div>
  );
}

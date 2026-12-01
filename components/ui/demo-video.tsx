"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Pause, Play } from "lucide-react";
import type { Clip } from "@/lib/clips";

const REDUCED = "(prefers-reduced-motion: reduce)";

function useReducedMotion(): boolean {
  return useSyncExternalStore(
    (notify) => {
      const query = window.matchMedia(REDUCED);
      query.addEventListener("change", notify);
      return () => query.removeEventListener("change", notify);
    },
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );
}

/**
 * A silent screen recording of the app. It downloads and plays only while on screen,
 * can always be paused, and waits for a click when the visitor prefers less motion.
 */
export function DemoVideo({
  clip,
  loop = true,
  priority = false,
  onEnded,
  onProgress,
}: {
  clip: Clip;
  loop?: boolean;
  /** Above the fold: fetch the poster straight away. */
  priority?: boolean;
  onEnded?: () => void;
  /** How far through the recording playback is, from 0 to 1. */
  onProgress?: (fraction: number) => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [inView, setInView] = useState(false);
  /** The visitor's own choice; null until they use the button. */
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const wanted = choice ? choice === "play" : !reduced;

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // A low bar, so the first recording is already moving where it peeks into the opening screen.
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (inView && wanted) {
      video.muted = true;
      // A browser may refuse autoplay (power saving): the button then starts it. Other
      // rejections just mean it was paused again before it began, as on a fast scroll.
      video.play().catch((error: DOMException) => {
        if (error.name === "NotAllowedError") setChoice("pause");
      });
    } else video.pause();
  }, [inView, wanted]);

  return (
    <div className="group/video relative aspect-[16/10] w-full overflow-hidden bg-soft">
      {priority && <link rel="preload" as="image" href={clip.poster} />}
      <video
        ref={ref}
        className="size-full object-cover"
        poster={clip.poster}
        preload="none"
        muted
        playsInline
        loop={loop}
        aria-label={clip.alt}
        onEnded={onEnded}
        onTimeUpdate={(event) => onProgress?.(Math.min(1, event.currentTarget.currentTime / clip.seconds))}
      >
        <source src={`/videos/${clip.name}.webm`} type="video/webm" />
        <source src={`/videos/${clip.name}.mp4`} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={() => setChoice(wanted ? "pause" : "play")}
        aria-label={wanted ? "Pause video" : "Play video"}
        className={`absolute right-3 bottom-3 grid size-10 cursor-pointer place-items-center rounded-full border border-line bg-white/90 text-ink shadow-sm backdrop-blur-md transition-[opacity,scale] active:scale-95 ${
          wanted
            ? "pointer-fine:opacity-0 pointer-fine:group-hover/video:opacity-100 focus-visible:opacity-100"
            : "opacity-100"
        }`}
      >
        {wanted ? <Pause className="size-4" /> : <Play className="size-4 translate-x-px" />}
      </button>
    </div>
  );
}

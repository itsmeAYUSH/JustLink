/** The screen recordings in public/videos, each as .webm and .mp4. */
export type Clip = {
  name: string;
  /** Shown before the video loads: its first frame. */
  poster: string;
  /** Length in seconds. Browser-recorded files don't reliably report it themselves. */
  seconds: number;
  /** What happens in it, for screen readers. */
  alt: string;
};

const LIBRARY = "/videos/library.jpg";

export const CLIPS = {
  save: {
    name: "save",
    poster: LIBRARY,
    seconds: 9.6,
    alt: "Pasting a link into JustLink; its preview card appears at the top of the library.",
  },
  extension: {
    name: "extension",
    poster: "/videos/extension.jpg",
    seconds: 13.9,
    alt: "Saving the current page with the browser extension: pick a folder, add tags, save.",
  },
  search: {
    name: "search",
    poster: LIBRARY,
    seconds: 13,
    alt: "Searching with #design, excluding a word, then switching to the list view.",
  },
  lock: {
    name: "lock",
    poster: LIBRARY,
    seconds: 11.8,
    alt: "Opening a locked folder with a 4-digit PIN; it locks again on leaving.",
  },
  select: {
    name: "select",
    poster: LIBRARY,
    seconds: 12.9,
    alt: "Selecting several links at once, then hiding and showing preview images.",
  },
} satisfies Record<string, Clip>;

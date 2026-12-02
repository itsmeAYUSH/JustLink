import { INFO_PAGES } from "@/lib/content";

/** Everything search engines, social cards and AI crawlers read about the site, in one place. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://justlink.vercel.app").replace(/\/$/, "");
export const SITE_NAME = "JustLink";
export const TAGLINE = "Save every link. Find it in seconds.";
export const SITE_DESCRIPTION =
  "JustLink is a visual bookmark manager with rich previews, web-style search, PIN-locked folders, one-link sharing and a Chrome and Edge extension. Import from any browser and export any time.";

export const KEYWORDS = [
  "bookmark manager",
  "visual bookmarks",
  "link manager",
  "save links",
  "read it later",
  "Chrome bookmark extension",
  "Edge bookmark extension",
  "private bookmarks",
  "locked folders",
  "import bookmarks",
  "Raindrop alternative",
  "Pocket alternative",
];

export const FAQS = [
  { q: "Can I bring my bookmarks?", a: "Yes, from the major browsers, Raindrop, Pocket, linkding or a list of URLs." },
  { q: "How private are locked folders?", a: "The database hides them until you enter your PIN. It isn’t encryption." },
  { q: "Do I need the extension?", a: "No. It just makes saving quicker in Chrome and Edge." },
  { q: "Can I take my links out?", a: "Any time, as HTML or JSON." },
];

export const PAGES = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  ...INFO_PAGES.map(({ slug, group }) => ({
    path: `/${slug}`,
    priority: group === "Company" ? 0.6 : 0.4,
    changeFrequency: "yearly" as const,
  })),
];

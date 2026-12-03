import { APP_URL } from "@/lib/config";
import { INFO_PAGES } from "@/lib/content";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

/** A plain-text summary for AI crawlers, built from the same copy as the pages so it never drifts. */
export function GET() {
  const body = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    "## App",
    `- [Open ${SITE_NAME}](${APP_URL}): the web app itself`,
    "",
    "## Pages",
    `- [Home](${SITE_URL}/): what ${SITE_NAME} is, demos, features and FAQ`,
    ...INFO_PAGES.map((page) => `- [${page.title}](${SITE_URL}/${page.slug}): ${page.description}`),
    "",
    "## Facts",
    "- Import from browsers, Raindrop, Pocket, linkding or a URL list; export as HTML or JSON.",
    "- Trash keeps deleted links for seven days.",
    "- Locked folders hide links behind a PIN; this is not encryption.",
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

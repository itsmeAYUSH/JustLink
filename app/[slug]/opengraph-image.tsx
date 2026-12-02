import { INFO_BY_SLUG, INFO_PAGES } from "@/lib/content";
import { renderOg, OG_SIZE, OG_TYPE } from "@/lib/og";

export const alt = "JustLink";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export function generateStaticParams() {
  return INFO_PAGES.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const page = INFO_BY_SLUG.get((await params).slug);
  return renderOg(page?.title ?? "JustLink", page?.ogText ?? "Save every link. Find it in seconds.");
}

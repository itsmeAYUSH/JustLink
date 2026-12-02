import { getShared } from "@/lib/shared";
import { renderOg, OG_SIZE, OG_TYPE } from "@/lib/og";

export const alt = "A folder shared with JustLink";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default async function Image({ params }: { params: Promise<{ shareId: string }> }) {
  const shared = await getShared((await params).shareId);
  if (!shared) return renderOg("Folder not found", "This shared folder does not exist or is no longer public.");
  const count = shared.links.length;
  return renderOg(shared.name, `${count} ${count === 1 ? "link" : "links"} shared with JustLink`, shared.icon);
}

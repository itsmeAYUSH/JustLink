import { renderOg, OG_SIZE, OG_TYPE } from "@/lib/og";

export const alt = "JustLink: save every link, find it in seconds";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return renderOg("Save every link. Find it in seconds.", "Your personal link library, with rich previews, search and locked folders.");
}

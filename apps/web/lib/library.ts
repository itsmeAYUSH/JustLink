import { fetchMetadata, MetadataError } from "@justlink/metadata";
import { metadataToColumns } from "./links";
import type { createClient } from "./supabase/server";

type Client = Awaited<ReturnType<typeof createClient>>;

/** Why an HTTP error status means there's no preview, as the sentence shown on the card. */
function httpErrorMessage(status: number): string {
  if (status === 404 || status === 410) return `The page no longer exists (HTTP ${status}).`;
  if (status === 401 || status === 403 || status === 429 || status === 503) {
    return `The site blocked the preview request (HTTP ${status}). Save it from the browser extension instead.`;
  }
  return `The site answered with an error (HTTP ${status}).`;
}

/**
 * Fetches a URL's metadata and returns the columns to store. Never throws: a
 * failure is recorded in `fetch_error`. `fallback` fills gaps when the page has
 * no title/description of its own (e.g. the title from an imported bookmark),
 * and is the link's current title/description when its preview is refreshed.
 */
export async function scrape(
  url: string,
  fallback: { title?: string | null; description?: string | null } = {},
) {
  const failed = (message: string) => ({
    fetch_error: message,
    fetch_status: "failed" as const,
    fetched_at: new Date().toISOString(),
  });

  try {
    const meta = await fetchMetadata(url);

    // An error page ("Oops, page not found!", a bot check) describes the error, not
    // the link: keep the title and image the link has, and only take the site's icon.
    if (meta.statusCode !== null && meta.statusCode >= 400) {
      return {
        ...failed(httpErrorMessage(meta.statusCode)),
        ...(meta.favicon ? { favicon: meta.favicon } : {}),
        ...(meta.siteName ? { site_name: meta.siteName } : {}),
        // An earlier fetch may have saved the error page's own title and description.
        ...(meta.title && fallback.title === meta.title ? { title: null } : {}),
        ...(meta.description && fallback.description === meta.description ? { description: null } : {}),
      };
    }

    const columns = metadataToColumns(meta);
    columns.title ??= fallback.title ?? null;
    columns.description ??= fallback.description ?? null;
    return columns;
  } catch (error) {
    return failed(error instanceof MetadataError ? error.message : "Could not fetch a preview for this URL.");
  }
}

/**
 * Fetches previews for links still marked 'pending' (from imports), a few at a
 * time, until none are left or the time budget runs out. Run it inside `after()`
 * so the user doesn't wait. Safe to run twice: a link is just fetched again.
 */
export async function processPendingLinks(
  supabase: Client,
  { budgetMs = 250_000, concurrency = 6, batchSize = 60 } = {},
): Promise<number> {
  const deadline = Date.now() + budgetMs;
  let processed = 0;

  while (Date.now() < deadline) {
    const { data: batch } = await supabase
      .from("links")
      .select("id, url, title, description")
      .eq("fetch_status", "pending")
      .is("deleted_at", null)
      .order("created_at", { ascending: false })
      .limit(batchSize);
    if (!batch?.length) break;

    let next = 0;
    const worker = async () => {
      while (next < batch.length && Date.now() < deadline) {
        const link = batch[next++]!;
        const columns = await scrape(link.url, link);
        await supabase.from("links").update(columns).eq("id", link.id);
        processed++;
      }
    };
    await Promise.all(Array.from({ length: Math.min(concurrency, batch.length) }, worker));
  }

  return processed;
}

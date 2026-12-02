import type { Filters } from "./filters";
import { sectionHref } from "./filters";

/** A search kept under a name in the sidebar. */
export type SavedSearch = {
  id: string;
  name: string;
  q: string;
  tag: string | null;
  scope: Filters["scope"];
  collection_id: string | null;
};

export const SAVED_SEARCH_COLUMNS = "id, name, q, tag, scope, collection_id" as const;

/** The library URL a saved search opens. */
export function savedSearchHref(search: SavedSearch, current: Filters): string {
  return sectionHref(current, {
    scope: search.scope,
    collection: search.collection_id,
    tag: search.tag,
    q: search.q,
  });
}

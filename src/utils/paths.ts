/** Single source of truth for journal URLs, so links cannot drift from routes. */
export const journalPaths = {
  home: '/journal',
  entry: (slug: string) => `/journal/${slug}`,
  manage: '/journal/manage',
  newEntry: '/journal/manage/new',
  editEntry: (id: string) => `/journal/manage/${id}`,
  archive: '/journal/manage/archive',
} as const;

/**
 * Route segments that must never be used as an entry slug or id.
 * `/journal/:slug` and `/journal/manage/:id` would otherwise be ambiguous with
 * the static routes. React Router ranks static segments above dynamic ones, so
 * existing routes keep working, but the backend (M2) must reject these values.
 */
export const RESERVED_SEGMENTS = ['manage', 'new', 'archive'] as const;

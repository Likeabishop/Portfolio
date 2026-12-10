/** Single source of truth for journal URLs. */
export const journalPaths = {
  home: '/journal',
  entry: (slug: string) => '/journal/' + slug,
  manage: '/journal/manage',
  newEntry: '/journal/manage/new',
  editEntry: (id: string) => '/journal/manage/' + id,
  archive: '/journal/manage/archive',
  login: '/journal/manage/login',
} as const;

export const RESERVED_SEGMENTS = ['manage', 'new', 'archive', 'login'] as const;

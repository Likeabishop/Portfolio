/**
 * Fragments domain types. API dates are ISO-8601 strings.
 * Literal unions are used instead of TypeScript enums for erasableSyntaxOnly.
 */
export const ENTRY_TYPES = ['REFLECTION', 'OBSERVATION', 'IDEA', 'EXPERIENCE', 'ESSAY'] as const;
export type EntryType = (typeof ENTRY_TYPES)[number];

export const EXPRESSION_FORMATS = ['WRITTEN', 'SPOKEN', 'VISUAL', 'MULTIMEDIA'] as const;
export type ExpressionFormat = (typeof EXPRESSION_FORMATS)[number];

export const VISIBILITIES = ['PRIVATE', 'UNLISTED', 'PUBLIC'] as const;
export type Visibility = (typeof VISIBILITIES)[number];

export const ENTRY_STATUSES = ['DRAFT', 'PUBLISHED'] as const;
export type EntryStatus = (typeof ENTRY_STATUSES)[number];

export const MEDIA_KINDS = ['IMAGE', 'VIDEO'] as const;
export type MediaKind = (typeof MEDIA_KINDS)[number];

export interface JournalMedia {
  id: string;
  kind: MediaKind;
  url: string;
  format: string;
  fileSizeBytes: number;
  alt: string | null;
  caption: string | null;
  durationSeconds: number | null;
  featured: boolean;
  createdAt: string;
}

export interface JournalEntry {
  id: string;
  title: string | null;
  slug: string | null;
  content: string;
  excerpt: string;
  entryType: EntryType;
  expressionFormat: ExpressionFormat;
  visibility: Visibility;
  status: EntryStatus;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
  tags: string[];
  media: JournalMedia[];
  /** Optimistic-locking counter returned by the API. */
  version: number;
}

export type PublishedJournalEntry = JournalEntry & {
  status: 'PUBLISHED';
  slug: string;
  publishedAt: string;
};

export type JournalEntrySummary = Pick<
  JournalEntry,
  | 'id'
  | 'title'
  | 'slug'
  | 'excerpt'
  | 'entryType'
  | 'expressionFormat'
  | 'visibility'
  | 'status'
  | 'createdAt'
  | 'updatedAt'
  | 'publishedAt'
  | 'version'
  | 'tags'
>;

export interface EntryInput {
  title: string | null;
  content: string;
  entryType: EntryType;
  expressionFormat: ExpressionFormat;
  visibility: Visibility;
  tags: string[];
}

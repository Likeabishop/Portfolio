/**
 * Fragments (journal) domain types.
 *
 * Shaped to anticipate the Spring Boot backend (M2+). Enums are expressed as
 * `as const` arrays + union types because the project enables
 * `erasableSyntaxOnly`, which disallows TypeScript `enum`.
 *
 * Dates are ISO-8601 strings (what a JSON API will return), never Date objects.
 */

export const ENTRY_TYPES = ['REFLECTION', 'OBSERVATION', 'IDEA', 'EXPERIENCE', 'ESSAY'] as const;
export type EntryType = (typeof ENTRY_TYPES)[number];

export const VISIBILITIES = ['PRIVATE', 'UNLISTED', 'PUBLIC'] as const;
export type Visibility = (typeof VISIBILITIES)[number];

export const ENTRY_STATUSES = ['DRAFT', 'PUBLISHED'] as const;
export type EntryStatus = (typeof ENTRY_STATUSES)[number];

export const MEDIA_KINDS = ['IMAGE', 'AUDIO'] as const;
export type MediaKind = (typeof MEDIA_KINDS)[number];

export interface JournalMedia {
  id: string;
  kind: MediaKind;
  url: string;
  /** Alternative text (images). Required for accessible published entries. */
  alt?: string;
  caption?: string;
  /** Audio only. */
  durationSeconds?: number;
  /** Image used as the entry's lead image. At most one per entry. */
  isFeatured?: boolean;
}

export interface JournalEntry {
  id: string;
  /** Titles are optional: a fragment can be just a thought. */
  title: string | null;
  /** Null until the entry is first published. */
  slug: string | null;
  /**
   * M1: plain text, paragraphs separated by a blank line.
   * The real storage format (plain text, Markdown or structured blocks) is an
   * open decision for M2 — see the M1 report.
   */
  content: string;
  excerpt: string;
  entryType: EntryType;
  visibility: Visibility;
  status: EntryStatus;
  createdAt: string;
  updatedAt: string;
  /** Null while the entry is a draft. */
  publishedAt: string | null;
  tags: string[];
  media: JournalMedia[];
}

/** A published entry that is guaranteed to have a slug and publication date. */
export type PublishedJournalEntry = JournalEntry & {
  status: 'PUBLISHED';
  slug: string;
  publishedAt: string;
};

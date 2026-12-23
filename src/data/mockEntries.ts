/**
 * MOCK DATA — Fragments M1.
 *
 * Everything in this file is demonstration content written to exercise the
 * interface. It is not the author's real journal, and nothing here is
 * persisted. M2 replaces this with a real data source.
 */

import type { JournalEntry } from "../utils/types/journal.types";

/** Flip to false once real content is served. Drives the demo notice and `noindex`. */
export const IS_DEMO_CONTENT = true;

const horizon = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#e9e5dc"/><rect y="380" width="1200" height="250" fill="#d6d1c5"/><circle cx="820" cy="300" r="64" fill="#f6f3ec"/><path d="M0 380h1200" stroke="#bdb7a8" stroke-width="2"/></svg>`,
);

export const mockEntries: JournalEntry[] = [
  {
    id: 'mock-001',
    title: 'On learning to read slowly',
    slug: 'on-learning-to-read-slowly',
    content:
      'For years I measured reading by how much of it I finished. A book was a thing to get through, and the proof was the number on the spine of the list I kept.\n\nThis month I tried the opposite. One chapter a day, then a few minutes of looking at the ceiling. What surprised me was not that I remembered more. It was that I noticed which sentences I wanted to argue with.\n\nSlowness, it turns out, is mostly permission. You stop treating a page as an obstacle and start treating it as a place you are allowed to stay.',
    excerpt: 'Finishing books used to be the goal. Lately the goal is to stay with a single page long enough to disagree with it.',
    entryType: 'REFLECTION',
    expressionFormat: 'WRITTEN',
    visibility: 'PUBLIC',
    status: 'PUBLISHED',
    createdAt: '2026-11-09T19:40:00Z',
    updatedAt: '2026-11-12T08:05:00Z',
    publishedAt: '2026-11-12T08:05:00Z',
    version: 0,
    tags: ['reading', 'attention'],
    media: [],
  },
  {
    id: 'mock-002',
    title: 'A city before it wakes',
    slug: 'a-city-before-it-wakes',
    content:
      'At that hour the streets belong to the people who keep everything else running. Bakers, cleaners, the man who hoses down the same patch of pavement every morning as if it might otherwise forget what clean looks like.\n\nNobody performs. That is the thing I keep coming back to. Without an audience, people are briefly just themselves, and a little tired, and kind about it.',
    excerpt: 'Early mornings show a different city: unhurried, unperformed, and quietly cooperative.',
    entryType: 'OBSERVATION',
    expressionFormat: 'WRITTEN',
    visibility: 'PUBLIC',
    status: 'PUBLISHED',
    createdAt: '2026-10-26T05:50:00Z',
    updatedAt: '2026-10-28T06:30:00Z',
    publishedAt: '2026-10-28T06:30:00Z',
    version: 0,
    tags: ['city', 'mornings'],
    media: [],
  },
  {
    id: 'mock-003',
    title: 'Does a good system forgive?',
    slug: 'does-a-good-system-forgive',
    content:
      'Most of the software I admire has one quiet quality: it assumes people will make mistakes, and it makes those mistakes cheap. Undo, retries, soft deletes, a confirmation that appears exactly once and only when it matters.\n\nThe systems I distrust do the opposite. They are correct, and they are rigid, and they treat every deviation as a fault in the person rather than a fact about people.\n\nI suspect the same is true of institutions, and of habits. A routine that cannot survive a missed day is not discipline. It is fragility with good branding.\n\nSo here is the idea I want to test: judge a design by what it does on the worst day of the person using it.',
    excerpt: 'A design is best judged not on its happy path, but on what it does for someone having the worst day of their week.',
    entryType: 'ESSAY',
    expressionFormat: 'WRITTEN',
    visibility: 'PUBLIC',
    status: 'PUBLISHED',
    createdAt: '2026-09-29T20:10:00Z',
    updatedAt: '2026-10-03T07:45:00Z',
    publishedAt: '2026-10-03T07:45:00Z',
    version: 0,
    tags: ['design', 'systems', 'ethics'],
    media: [
      {
        id: 'mock-media-001',
        kind: 'IMAGE',
        url: `data:image/svg+xml;charset=utf-8,${horizon}`,
        alt: 'A pale, abstract horizon with a low sun.',
        caption: 'Placeholder illustration for the demonstration entry.',
        format: 'svg',
        fileSizeBytes: 0,
        durationSeconds: null,
        featured: true,
        createdAt: '2026-10-03T07:45:00Z',
      },
    ],
  },
  {
    id: 'mock-004',
    title: 'The first month of building in public',
    slug: 'the-first-month-of-building-in-public',
    content:
      'Nobody tells you that the hard part is not the code. It is deciding, repeatedly, that something unfinished is still worth showing.\n\nThis entry is unlisted: it does not appear on the journal page, but anyone with the link can read it.',
    excerpt: 'The hard part of building in public is not the work. It is showing the work before it feels ready.',
    entryType: 'EXPERIENCE',
    expressionFormat: 'WRITTEN',
    visibility: 'UNLISTED',
    status: 'PUBLISHED',
    createdAt: '2026-09-18T18:00:00Z',
    updatedAt: '2026-09-21T09:00:00Z',
    publishedAt: '2026-09-21T09:00:00Z',
    version: 0,
    tags: ['building'],
    media: [],
  },
  {
    id: 'mock-005',
    title: 'Small rituals',
    slug: 'small-rituals',
    content:
      'Tea before the laptop opens. A walk that ends where it started. Writing the next day’s first task on paper the night before.\n\nNone of it is impressive. All of it is load-bearing.',
    excerpt: 'Unimpressive routines tend to be the ones holding everything else up.',
    entryType: 'EXPERIENCE',
    expressionFormat: 'WRITTEN',
    visibility: 'PUBLIC',
    status: 'PUBLISHED',
    createdAt: '2026-08-13T17:20:00Z',
    updatedAt: '2026-08-15T07:10:00Z',
    publishedAt: '2026-08-15T07:10:00Z',
    version: 0,
    tags: ['habits'],
    media: [],
  },
  {
    id: 'mock-006',
    title: 'Notes toward an essay on ambition',
    slug: null,
    content:
      'Is ambition a direction or an appetite? If it is a direction, it can be corrected. If it is an appetite, it can only be managed.\n\nCome back to this with a clearer head.',
    excerpt: 'Is ambition a direction or an appetite?',
    entryType: 'ESSAY',
    expressionFormat: 'WRITTEN',
    visibility: 'PRIVATE',
    status: 'DRAFT',
    createdAt: '2026-11-24T22:15:00Z',
    updatedAt: '2026-11-26T21:40:00Z',
    publishedAt: null,
    version: 0,
    tags: ['ambition'],
    media: [],
  },
  {
    id: 'mock-007',
    title: null,
    slug: null,
    content: 'The quiet after a long conversation is its own kind of sentence.',
    excerpt: 'The quiet after a long conversation is its own kind of sentence.',
    entryType: 'REFLECTION',
    expressionFormat: 'WRITTEN',
    visibility: 'PRIVATE',
    status: 'DRAFT',
    createdAt: '2026-11-27T23:05:00Z',
    updatedAt: '2026-11-27T23:05:00Z',
    publishedAt: null,
    version: 0,
    tags: [],
    media: [],
  },
];

const isReadable = (entry: JournalEntry): boolean =>
  entry.status === 'PUBLISHED' && entry.visibility !== 'PRIVATE' && entry.slug !== null;

/** Public, listed entries, newest first. */
export const getPublicEntries = (): JournalEntry[] =>
  mockEntries
    .filter((e) => isReadable(e) && e.visibility === 'PUBLIC')
    .sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''));

/** Entries readable by direct link (public and unlisted). */
export const getReadableEntryBySlug = (slug: string): JournalEntry | undefined =>
  mockEntries.find((e) => isReadable(e) && e.slug === slug);

export const getEntryById = (id: string): JournalEntry | undefined => mockEntries.find((e) => e.id === id);

/** All entries, most recently modified first. */
export const getAllEntriesByUpdated = (): JournalEntry[] =>
  [...mockEntries].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

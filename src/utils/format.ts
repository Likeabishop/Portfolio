import type { EntryType, ExpressionFormat, JournalEntry, Visibility } from "./types/journal.types";


const dateFormatter = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const monthFormatter = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' });

export const formatDate = (iso: string): string => dateFormatter.format(new Date(iso));
export const formatMonth = (iso: string): string => monthFormatter.format(new Date(iso));

export const ENTRY_TYPE_LABELS: Record<EntryType, string> = {
  REFLECTION: 'Reflection',
  OBSERVATION: 'Observation',
  IDEA: 'Idea',
  EXPERIENCE: 'Experience',
  ESSAY: 'Essay',
};

export const EXPRESSION_FORMAT_LABELS: Record<ExpressionFormat, { label: string; hint: string }> = {
  WRITTEN: { label: 'Written', hint: 'Express it through words and prose.' },
  SPOKEN: { label: 'Spoken', hint: 'Express it through your voice, such as a spoken reflection or video.' },
  VISUAL: { label: 'Visual', hint: 'Express it primarily through images or other visual media.' },
  MULTIMEDIA: { label: 'Multimedia', hint: 'Combine writing, speech and visual media.' },
};

export const VISIBILITY_LABELS: Record<Visibility, { label: string; hint: string }> = {
  PRIVATE: { label: 'Private', hint: 'Only you can see it.' },
  UNLISTED: { label: 'Unlisted', hint: 'Anyone with the link can read it.' },
  PUBLIC: { label: 'Public', hint: 'Listed on the journal page.' },
};

const WORDS_PER_MINUTE = 220;

export const countWords = (text: string): number => {
  const trimmed = text.trim();
  return trimmed === '' ? 0 : trimmed.split(/\s+/).length;
};

export const readingTimeMinutes = (text: string): number =>
  Math.max(1, Math.ceil(countWords(text) / WORDS_PER_MINUTE));

export const splitParagraphs = (text: string): string[] =>
  text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

export const entryTitle = (entry: Pick<JournalEntry, 'title'>): string => entry.title?.trim() || 'Untitled';

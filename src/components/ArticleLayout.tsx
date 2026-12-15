import { Link } from 'react-router-dom';
import {
  ENTRY_TYPE_LABELS,
  entryTitle,
  formatDate,
  readingTimeMinutes,
  splitParagraphs,
} from '../utils/format';
import { journalPaths } from '../utils/paths';
import type { JournalEntry, JournalMedia } from '../utils/types/journal.types';

const BackLink = () => (
  <Link to={journalPaths.home} className="fr-link text-sm text-(color:--fr-muted)">
    Back to Fragments
  </Link>
);

const ImageFigure = ({ media }: { media: JournalMedia }) => (
  <figure>
    <img
      src={media.url}
      alt={media.alt ?? ''}
      loading="lazy"
      decoding="async"
      className="w-full rounded-sm"
    />
    {media.caption && (
      <figcaption className="mt-2 text-sm text-(color:--fr-muted)">
        {media.caption}
      </figcaption>
    )}
  </figure>
);

/** Reusable editorial layout for a single published entry. */
const ArticleLayout = ({ entry }: { entry: JournalEntry }) => {
  const featured = entry.media.find(
    (media) => media.kind === 'IMAGE' && media.featured,
  );

  const additionalImages = entry.media.filter(
    (media) => media.kind === 'IMAGE' && media.id !== featured?.id,
  );

  const audioMedia = entry.media.filter(
    (media) => media.kind === 'AUDIO',
  );

  return (
    <article className="pt-6">
      <BackLink />

      <header className="mt-10">
        <h1 className="fr-serif text-4xl leading-tight tracking-tight sm:text-5xl">
          {entryTitle(entry)}
        </h1>

        <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-(color:--fr-muted)">
          <span className="italic">{ENTRY_TYPE_LABELS[entry.entryType]}</span>
          {entry.publishedAt && (
            <time dateTime={entry.publishedAt}>
              {formatDate(entry.publishedAt)}
            </time>
          )}
          <span>{readingTimeMinutes(entry.content)} min read</span>
        </p>
      </header>

      {featured && (
        <div className="mt-10">
          <ImageFigure media={featured} />
        </div>
      )}

      <div className="fr-prose mt-10 max-w-[38rem]">
        {splitParagraphs(entry.content).map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      {additionalImages.length > 0 && (
        <section className="mt-12" aria-label="Additional images">
          <div className="grid gap-8">
            {additionalImages.map((media) => (
              <ImageFigure key={media.id} media={media} />
            ))}
          </div>
        </section>
      )}

      {audioMedia.length > 0 && (
        <section className="mt-12 max-w-[38rem]" aria-label="Audio recordings">
          <h2 className="fr-serif text-2xl">Listen</h2>

          <div className="mt-5 space-y-6">
            {audioMedia.map((media) => (
              <figure key={media.id}>
                <audio
                  controls
                  preload="metadata"
                  src={media.url}
                  className="w-full"
                >
                  Your browser does not support audio playback.
                </audio>

                {media.caption && (
                  <figcaption className="mt-2 text-sm text-(color:--fr-muted)">
                    {media.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      )}

      {entry.tags.length > 0 && (
        <p className="mt-10 text-sm text-(color:--fr-muted)">
          <span className="sr-only">Tags: </span>
          {entry.tags.join(', ')}
        </p>
      )}

      <footer className="mt-16 border-t border-(--fr-rule) pt-6">
        <BackLink />
      </footer>
    </article>
  );
};

export default ArticleLayout;
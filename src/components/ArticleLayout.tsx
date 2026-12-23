import { Link } from 'react-router-dom';
import {
  ENTRY_TYPE_LABELS,
  EXPRESSION_FORMAT_LABELS,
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

  const videoMedia = entry.media.filter(
    (media) => media.kind === 'VIDEO',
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
          <span>{EXPRESSION_FORMAT_LABELS[entry.expressionFormat ?? 'WRITTEN'].label}</span>
          {entry.publishedAt && (
            <time dateTime={entry.publishedAt}>
              {formatDate(entry.publishedAt)}
            </time>
          )}
          {entry.content.trim() && <span>{readingTimeMinutes(entry.content)} min read</span>}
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

      {videoMedia.length > 0 && (
        <section className="mt-12 max-w-[38rem]" aria-label="Videos">
          <h2 className="fr-serif text-2xl">Watch</h2>

          <div className="mt-5 space-y-6">
            {videoMedia.map((media) => (
              <figure key={media.id}>
                <video
                  controls
                  preload="metadata"
                  playsInline
                  src={media.url}
                  className="w-full rounded-sm"
                >
                  Your browser does not support video playback.
                </video>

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
        <nav className="mt-10" aria-label="Entry topics">
          <ul className="flex flex-wrap gap-2">
            {entry.tags.map((tag) => (
              <li key={tag}>
                <Link
                  to={`${journalPaths.home}?tag=${encodeURIComponent(tag)}`}
                  className="rounded-full border border-(--fr-rule) px-3 py-1.5 text-sm text-(color:--fr-muted) transition-colors hover:border-(--fr-ink) hover:text-(color:--fr-ink)"
                >
                  {tag}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <footer className="mt-16 border-t border-(--fr-rule) pt-6">
        <BackLink />
      </footer>
    </article>
  );
};

export default ArticleLayout;
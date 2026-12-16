import { Helmet } from 'react-helmet-async';

interface JournalMetaProps {
  title: string;
  description?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  publishedAt?: string | null;
  updatedAt?: string;
  image?: string;
}

const SITE_URL = 'https://justkarabo.xyz';
const DEFAULT_DESCRIPTION =
  'Fragments is an evolving collection of thoughts, observations, experiences and ideas by Karabo Tebeila.';
const DEFAULT_IMAGE = `${SITE_URL}/images/logo.png`;

const JournalMeta = ({
  title,
  description,
  type = 'website',
  noindex = false,
  publishedAt,
  updatedAt,
  image,
}: JournalMetaProps) => {
  const fullTitle = `${title} | Karabo Tebeila`;
  const metaDescription = description || DEFAULT_DESCRIPTION;

  const canonicalUrl = `${SITE_URL}${window.location.pathname}`;
  const socialImage = image || DEFAULT_IMAGE;

  const structuredData =
    type === 'article' && !noindex
      ? {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: title,
          description: metaDescription,
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': canonicalUrl,
          },
          author: {
            '@type': 'Person',
            name: 'Karabo Tebeila',
            url: SITE_URL,
          },
          publisher: {
            '@type': 'Person',
            name: 'Karabo Tebeila',
            url: SITE_URL,
          },
          ...(publishedAt && { datePublished: publishedAt }),
          ...(updatedAt && { dateModified: updatedAt }),
          image: socialImage,
        }
      : null;

  return (
    <Helmet>
      <title>{fullTitle}</title>

      <meta name="description" content={metaDescription} />

      <meta
        name="robots"
        content={noindex ? 'noindex, nofollow' : 'index, follow'}
      />

      {!noindex && (
        <link rel="canonical" href={canonicalUrl} />
      )}

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="Fragments" />
      <meta property="og:image" content={socialImage} />

      {!noindex && (
        <meta property="og:url" content={canonicalUrl} />
      )}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={socialImage} />

      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
};

export default JournalMeta;
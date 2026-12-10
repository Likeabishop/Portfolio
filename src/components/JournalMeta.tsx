import { Helmet } from 'react-helmet-async';

interface JournalMetaProps {
  title: string;
  description?: string;
  /** Keeps demo and scaffolding pages out of search indexes. */
  noindex?: boolean;
}

const JournalMeta = ({ title, description, noindex = false }: JournalMetaProps) => (
  <Helmet>
    <title>{`${title} | Karabo Tebeila`}</title>
    {description && <meta name="description" content={description} />}
    {noindex && <meta name="robots" content="noindex, nofollow" />}
  </Helmet>
);

export default JournalMeta;

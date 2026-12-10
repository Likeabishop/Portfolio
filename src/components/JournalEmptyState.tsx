import { Link } from 'react-router-dom';

interface JournalEmptyStateProps {
  title: string;
  description: string;
  action?: { to: string; label: string };
  /** Use 'h1' when the empty state is the whole page. */
  heading?: 'h1' | 'h2';
}

const JournalEmptyState = ({ title, description, action, heading: Heading = 'h2' }: JournalEmptyStateProps) => (
  <div className="py-16">
    <Heading className="fr-serif text-2xl">{title}</Heading>
    <p className="mt-3 max-w-prose leading-relaxed text-(color:--fr-muted)">{description}</p>
    {action && (
      <Link to={action.to} className="fr-link mt-6 inline-block text-(color:--fr-accent)">
        {action.label}
      </Link>
    )}
  </div>
);

export default JournalEmptyState;

import type { EntryStatus } from "../utils/types/journal.types";


/** Status is always conveyed in text and shape, never by colour alone. */
const StatusBadge = ({ status }: { status: EntryStatus }) => {
  const published = status === 'PUBLISHED';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs ${
        published
          ? 'border-(--fr-accent) text-(color:--fr-accent)'
          : 'border-(--fr-rule) text-(color:--fr-muted)'
      }`}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-1.5 w-1.5 rounded-full ${published ? 'bg-(--fr-accent)' : 'border border-current'}`}
      />
      {published ? 'Published' : 'Draft'}
    </span>
  );
};

export default StatusBadge;

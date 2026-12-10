import { IS_DEMO_CONTENT } from '../data/mockEntries';

const DemoNotice = () =>
  IS_DEMO_CONTENT ? (
    <p
      role="note"
      className="mb-10 border-l-2 border-(--fr-accent) pl-4 text-sm leading-relaxed text-(color:--fr-muted)"
    >
      Demonstration content. These entries are placeholders that show how Fragments will look.
    </p>
  ) : null;

export default DemoNotice;

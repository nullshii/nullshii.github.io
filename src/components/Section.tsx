import type { ReactNode } from 'react';

interface Props {
  id: string;
  index: number;
  title: string;
  children: ReactNode;
}

/** Numbered page section with a monospace index label, notebook style. */
export function Section({ id, index, title, children }: Props) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-24 border-t border-border py-16 sm:py-20"
    >
      <h2 id={headingId} className="mb-8 flex items-baseline gap-3 text-2xl font-semibold tracking-tight">
        <span className="font-mono text-sm font-normal text-accent-strong" aria-hidden="true">
          {String(index).padStart(2, '0')}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

import type { ReactNode } from 'react';

interface SectionHeadingProps {
  id: string;
  title: ReactNode;
  description?: ReactNode;
}

/** A head block: the h2 on the left, one line of context beside it. No eyebrow. */
export function SectionHeading({ id, title, description }: SectionHeadingProps) {
  return (
    <header className="section-head">
      <h2 id={id}>{title}</h2>
      {description && <p className="lead">{description}</p>}
    </header>
  );
}

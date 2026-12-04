import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  tone?: 'neutral' | 'accent';
}

/** A chip carries state only (for example "Featured"). */
export function Badge({ children, tone = 'neutral' }: BadgeProps) {
  return (
    <span className={['chip', tone === 'accent' && 'chip--accent'].filter(Boolean).join(' ')}>
      {children}
    </span>
  );
}

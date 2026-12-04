import { useEffect, useState } from 'react';

/**
 * Returns the id of the first section (in the given order) crossing the upper-middle band of the
 * viewport, or null when none is (e.g. while the hero is in view).
 */
export function useScrollSpy(sectionIds: string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);
  const key = sectionIds.join(',');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const ids = key.split(',');
    const visible = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        });
        setActiveId(ids.find((id) => visible.has(id)) ?? null);
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );

    ids
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null)
      .forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [key]);

  return activeId;
}

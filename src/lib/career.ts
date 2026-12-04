import type { ExperienceItem } from '../data/types';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export interface CareerMark {
  id: string;
  /** The organisation's first word: short enough to hang under a tick. */
  label: string;
  /** "Jul 2022" */
  date: string;
  /** Where the tick sits along the line, 0 at the first start and 1 at the end. */
  offset: number;
}

export interface Career {
  marks: CareerMark[];
  from: string;
  to: string;
}

/** Reads the start of a period such as "Jul 2022 – Dec 2022" or "Apr 2026 – Present". */
export function parsePeriodStart(period: string | undefined): Date | null {
  const match = /^([A-Z][a-z]{2}) (\d{4})/.exec(period ?? '');
  if (!match) return null;
  const month = MONTHS.indexOf(match[1] ?? '');
  if (month < 0) return null;
  return new Date(Date.UTC(Number(match[2]), month, 1));
}

function formatMonth(date: Date): string {
  return `${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

/**
 * The working career as marks along one line, positioned by their real start dates.
 * Study entries are left out; null when there are fewer than two dated roles.
 */
export function buildCareer(items: ExperienceItem[], now: Date = new Date()): Career | null {
  const dated = items
    .filter((item) => item.kind !== 'study')
    .map((item) => ({ item, start: parsePeriodStart(item.period) }))
    .filter((entry): entry is { item: ExperienceItem; start: Date } => entry.start !== null)
    .sort((a, b) => a.start.getTime() - b.start.getTime());

  const first = dated[0];
  if (!first || dated.length < 2) return null;

  const origin = first.start.getTime();
  const span = Math.max(now.getTime() - origin, 1);

  return {
    from: formatMonth(first.start),
    to: 'Present',
    marks: dated.map(({ item, start }) => ({
      id: item.id,
      label: item.organization.split(/[\s,(]/)[0] ?? item.organization,
      date: formatMonth(start),
      offset: Math.min((start.getTime() - origin) / span, 1),
    })),
  };
}

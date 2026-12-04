import { describe, expect, it } from 'vitest';
import type { ExperienceItem } from '../data/types';
import { buildCareer, parsePeriodStart } from './career';

const item = (id: string, period: string, extra: Partial<ExperienceItem> = {}): ExperienceItem => ({
  id,
  role: 'Role',
  organization: `${id} Ltd`,
  period,
  highlights: [],
  ...extra,
});

describe('parsePeriodStart', () => {
  it('reads the first month and year of a range', () => {
    expect(parsePeriodStart('Jul 2022 – Dec 2022')?.toISOString()).toBe('2022-07-01T00:00:00.000Z');
  });

  it('returns null for anything else', () => {
    expect(parsePeriodStart(undefined)).toBeNull();
    expect(parsePeriodStart('2022')).toBeNull();
  });
});

describe('buildCareer', () => {
  const now = new Date(Date.UTC(2026, 6, 1));

  it('places marks by start date, oldest first, and skips study entries', () => {
    const career = buildCareer(
      [
        item('b', 'Jul 2025 – Present'),
        item('a', 'Jul 2022 – Dec 2022'),
        item('school', 'Aug 2019 – Jun 2023', { kind: 'study' }),
      ],
      now,
    );
    expect(career?.from).toBe('Jul 2022');
    expect(career?.marks.map((mark) => mark.id)).toEqual(['a', 'b']);
    expect(career?.marks[0]?.offset).toBe(0);
    expect(career?.marks[1]?.offset).toBeCloseTo(0.75, 1);
  });

  it('is null with fewer than two dated roles', () => {
    expect(buildCareer([item('a', 'Jul 2022 – Dec 2022')], now)).toBeNull();
  });
});

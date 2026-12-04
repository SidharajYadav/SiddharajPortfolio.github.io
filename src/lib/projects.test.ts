import { describe, expect, it } from 'vitest';
import type { Project } from '../data/types';
import { CATEGORY_LABELS, filterProjects, PROJECT_FILTERS } from './projects';

const project = (id: string, category: Project['category'], featured = false): Project => ({
  id,
  title: id,
  summary: `${id} summary`,
  stack: ['TypeScript'],
  category,
  repoUrl: `https://github.com/example/${id}`,
  featured,
});

const projects: Project[] = [
  project('web-a', 'fullstack'),
  project('ai-a', 'ai'),
  project('web-b', 'fullstack', true),
  project('ai-b', 'ai', true),
  project('data-a', 'data'),
];

describe('filterProjects', () => {
  it('returns every project for "all", featured first, otherwise in authored order', () => {
    expect(filterProjects(projects, 'all').map((p) => p.id)).toEqual([
      'web-b',
      'ai-b',
      'web-a',
      'ai-a',
      'data-a',
    ]);
  });

  it('returns only projects in the selected category', () => {
    expect(filterProjects(projects, 'ai').map((p) => p.id)).toEqual(['ai-b', 'ai-a']);
    expect(filterProjects(projects, 'data').map((p) => p.id)).toEqual(['data-a']);
  });

  it('returns an empty list when nothing matches', () => {
    expect(filterProjects(projects, 'frontend')).toEqual([]);
  });

  it('does not mutate the input array', () => {
    const before = projects.map((p) => p.id);
    filterProjects(projects, 'all');
    expect(projects.map((p) => p.id)).toEqual(before);
  });
});

describe('PROJECT_FILTERS', () => {
  it('starts with "all" and covers every category exactly once', () => {
    expect(PROJECT_FILTERS[0]?.id).toBe('all');
    expect(PROJECT_FILTERS.slice(1).map((f) => f.id)).toEqual(Object.keys(CATEGORY_LABELS));
  });
});

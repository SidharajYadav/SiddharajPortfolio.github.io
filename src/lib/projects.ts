import type { Project, ProjectCategory } from '../data/types';

export type ProjectFilter = ProjectCategory | 'all';

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  ai: 'AI',
  fullstack: 'Full stack',
  frontend: 'Frontend',
  data: 'Data',
};

export const PROJECT_FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  ...(Object.keys(CATEGORY_LABELS) as ProjectCategory[]).map((id) => ({
    id,
    label: CATEGORY_LABELS[id],
  })),
];

/** Filters by category and lists featured projects first, keeping the authored order otherwise. */
export function filterProjects(projects: Project[], filter: ProjectFilter): Project[] {
  const matching = filter === 'all' ? projects : projects.filter((p) => p.category === filter);
  return [...matching].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
}

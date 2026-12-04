export type Tint = 'blue' | 'teal' | 'violet' | 'amber' | 'rose';

export const TINTS: Tint[] = ['blue', 'teal', 'violet', 'amber', 'rose'];

/** Each skill group keeps one hue everywhere: its panel, its points on the globe. */
const GROUP_TINT: Record<string, Tint> = {
  frontend: 'blue',
  backend: 'teal',
  ai: 'violet',
  tools: 'amber',
};

export function tintForGroup(groupId: string): Tint {
  return GROUP_TINT[groupId] ?? 'blue';
}

/** The AI Lab tiles, in order. */
export const AI_TILE_TINTS: Tint[] = ['violet', 'teal', 'rose', 'amber'];

/** Project categories, as small chips in the register. */
export const CATEGORY_TINT: Record<string, Tint> = {
  ai: 'violet',
  fullstack: 'blue',
  frontend: 'teal',
  data: 'amber',
};

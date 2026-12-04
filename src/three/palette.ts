import { TINTS, type Tint } from '../lib/tints';

export interface ScenePalette {
  /** The line: the page's second ink. */
  line: string;
  /** A selected group: the brightest ink. */
  hot: string;
  /** Everything not selected while another group is. */
  dim: string;
  /** The light ink of each hue tint; plain ink in the paper colourway. */
  hues: Record<Tint, string>;
}

const TOKENS: Record<'line' | 'hot' | 'dim', string> = {
  line: '--color-ink-2',
  hot: '--color-ink',
  dim: '--color-muted',
};

/**
 * Resolves a CSS custom property to a `#rrggbb` string three.js can parse.
 * The tokens are oklch, which three does not read, so the browser converts them through a 1px canvas.
 */
function resolveToken(name: string): string {
  const css = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  if (!context || !css) return '#ffffff';
  context.canvas.width = 1;
  context.canvas.height = 1;
  context.fillStyle = css;
  context.fillRect(0, 0, 1, 1);
  const [r = 255, g = 255, b = 255] = context.getImageData(0, 0, 1, 1).data;
  return `#${[r, g, b].map((channel) => channel.toString(16).padStart(2, '0')).join('')}`;
}

/** Reads the live design tokens; call again when the theme changes. */
export function readScenePalette(): ScenePalette {
  return {
    line: resolveToken(TOKENS.line),
    hot: resolveToken(TOKENS.hot),
    dim: resolveToken(TOKENS.dim),
    hues: Object.fromEntries(
      TINTS.map((tint) => [tint, resolveToken(`--tint-${tint}-ink`)]),
    ) as Record<Tint, string>,
  };
}

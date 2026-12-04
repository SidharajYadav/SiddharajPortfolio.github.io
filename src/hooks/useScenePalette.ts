import { useEffect, useState } from 'react';
import { useThemeContext } from '../components/theme/themeContext';
import { readScenePalette, type ScenePalette } from '../three/palette';

/** The 3D line colours, read from the live design tokens and refreshed when the theme changes. */
export function useScenePalette(): ScenePalette | null {
  const { theme } = useThemeContext();
  const [palette, setPalette] = useState<ScenePalette | null>(null);

  // Wait a frame so the theme class is on <html> before the tokens are read.
  useEffect(() => {
    const frame = requestAnimationFrame(() => setPalette(readScenePalette()));
    return () => cancelAnimationFrame(frame);
  }, [theme]);

  return palette;
}

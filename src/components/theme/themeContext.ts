import { createContext, useContext } from 'react';
import type { Theme } from '../../hooks/useTheme';

export interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

export function useThemeContext(): ThemeContextValue {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('useThemeContext must be used inside <ThemeProvider>');
  return value;
}

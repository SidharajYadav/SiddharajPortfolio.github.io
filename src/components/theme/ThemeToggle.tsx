import { MoonIcon, SunIcon } from '../ui/icons';
import { useThemeContext } from './themeContext';

export function ThemeToggle() {
  const { theme, toggleTheme } = useThemeContext();
  const nextTheme = theme === 'dark' ? 'light' : 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${nextTheme} theme`}
      title={`Switch to ${nextTheme} theme`}
      className="icon-btn"
    >
      {theme === 'dark' ? <SunIcon width={20} height={20} /> : <MoonIcon width={20} height={20} />}
    </button>
  );
}

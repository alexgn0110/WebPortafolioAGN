import { FiMoon, FiSun } from 'react-icons/fi';
import type { Theme } from '../../hooks/useTheme';

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
}

/** Sun/moon button that switches between light and dark theme. */
export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <button
      type="button"
      className="icon-btn"
      onClick={onToggle}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
    >
      {/* Changing the key re-creates the icon, so its spin animation plays on every switch. */}
      <span key={theme} className="swap-in" aria-hidden="true">
        {theme === 'dark' ? <FiSun /> : <FiMoon />}
      </span>
    </button>
  );
}

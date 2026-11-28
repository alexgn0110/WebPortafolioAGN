import { useCallback, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';
// Browser UI color (mobile address bar) for each theme.
const THEME_COLOR: Record<Theme, string> = { dark: '#0b0d12', light: '#fbfbfc' };

// Reads the theme already set by the script in index.html.
const readTheme = (): Theme =>
  document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';

/**
 * Light/dark theme: reads the current theme, switches it and remembers the choice.
 * The first theme is applied by index.html before React loads, so there's no color flash.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readTheme);

  // Applies the theme to the page whenever it changes.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme]);
  }, [theme]);

  // Switches between light and dark and saves the choice for the next visit.
  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next: Theme = current === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Storage can be unavailable (private mode); the theme still applies for this visit.
      }
      return next;
    });
  }, []);

  return { theme, toggleTheme };
}

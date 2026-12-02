import { useCallback, useEffect, useState } from 'react';
import { playViewTransition } from '../utils/viewTransition';

export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'portfolio-theme';
const THEME_COLORS: Record<Theme, string> = {
  dark: '#050a14',
  light: '#f5f7fb',
};

function isTheme(value: unknown): value is Theme {
  return value === 'dark' || value === 'light';
}

function readStoredTheme(): Theme | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isTheme(stored) ? stored : null;
  } catch {
    return null;
  }
}

function systemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
}

export function useTheme() {
  const [savedTheme, setSavedTheme] = useState<Theme | null>(readStoredTheme);
  const [theme, setThemeState] = useState<Theme>(() => {
    const initial = savedTheme ?? systemTheme();
    applyTheme(initial);
    return initial;
  });

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    if (savedTheme !== null) {
      return;
    }

    const query = window.matchMedia('(prefers-color-scheme: light)');
    const handleChange = (event: MediaQueryListEvent) => {
      setThemeState(event.matches ? 'light' : 'dark');
    };

    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, [savedTheme]);

  const setTheme = useCallback((next: Theme) => {
    playViewTransition();
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Blocked storage: the choice still applies for this visit.
    }
    setSavedTheme(next);
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [setTheme, theme]);

  return { theme, setTheme, toggleTheme, followsSystem: savedTheme === null };
}

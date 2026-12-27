export type Theme = 'light' | 'dark';

export function getTheme(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

export function otherTheme(theme: Theme): Theme {
  return theme === 'dark' ? 'light' : 'dark';
}

/** Applies a theme to the live page and remembers the visitor's choice. */
export function applyTheme(theme: Theme, toggle?: HTMLButtonElement | null): void {
  document.documentElement.classList.toggle('dark', theme === 'dark');
  toggle?.setAttribute('aria-pressed', String(theme === 'dark'));
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // Storage can be blocked; the choice then lasts until reload.
  }
}

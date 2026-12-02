export type ThemeMode = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'theme';

export function parseStoredTheme(raw: string | null): ThemeMode | null {
  if (raw === 'light' || raw === 'dark') return raw;
  return null;
}

export function getStoredTheme(): ThemeMode | null {
  if (typeof window === 'undefined') return null;
  try {
    return parseStoredTheme(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function getSystemTheme(): ThemeMode {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'light';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export function resolveInitialTheme(
  storedRaw?: string | null,
  systemPrefersDark?: boolean
): ThemeMode {
  const stored =
    storedRaw !== undefined ? parseStoredTheme(storedRaw) : getStoredTheme();
  if (stored) return stored;
  if (systemPrefersDark !== undefined) {
    return systemPrefersDark ? 'dark' : 'light';
  }
  return getSystemTheme();
}

export function applyThemeToDocument(theme: ThemeMode): void {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.style.colorScheme = theme;
}

export function persistTheme(theme: ThemeMode): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage quota or private-mode restrictions gracefully
  }
}

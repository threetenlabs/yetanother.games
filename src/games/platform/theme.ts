/**
 * Universal Light / Dark Theme Manager for yetanother.games (all non-Y.A.S.S. pages).
 * Persists preference in localStorage ('ttl_theme_v1') and follows OS prefers-color-scheme
 * until the player explicitly toggles.
 */

export type ThemePreference = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'ttl_theme_v1';

const listeners = new Set<(resolved: ResolvedTheme, pref: ThemePreference) => void>();

export function getThemePreference(): ThemePreference {
  if (typeof localStorage === 'undefined') return 'system';
  try {
    const raw = localStorage.getItem(THEME_STORAGE_KEY);
    if (raw === 'light' || raw === 'dark' || raw === 'system') return raw;
  } catch {
    // ignore private browsing errors
  }
  return 'system';
}

export function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function resolveTheme(pref: ThemePreference = getThemePreference()): ResolvedTheme {
  return pref === 'system' ? getSystemTheme() : pref;
}

export function applyTheme(pref: ThemePreference = getThemePreference()): ResolvedTheme {
  const resolved = resolveTheme(pref);
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = resolved;
    document.documentElement.style.colorScheme = resolved;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (meta) {
      meta.content = resolved === 'dark' ? '#0c1018' : '#f6f6f2';
    }
  }
  return resolved;
}

export function setThemePreference(pref: ThemePreference): ResolvedTheme {
  if (typeof localStorage !== 'undefined') {
    try {
      if (pref === 'system') localStorage.removeItem(THEME_STORAGE_KEY);
      else localStorage.setItem(THEME_STORAGE_KEY, pref);
    } catch {
      // ignore storage failure
    }
  }
  const resolved = applyTheme(pref);
  listeners.forEach((fn) => fn(resolved, pref));
  return resolved;
}

export function toggleTheme(): ResolvedTheme {
  const current = resolveTheme();
  return setThemePreference(current === 'dark' ? 'light' : 'dark');
}

export function subscribeTheme(
  cb: (resolved: ResolvedTheme, pref: ThemePreference) => void
): () => void {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

let systemWatcherInstalled = false;

export function initThemeWatcher(): void {
  if (systemWatcherInstalled || typeof window === 'undefined') return;
  systemWatcherInstalled = true;
  applyTheme();
  if (typeof window.matchMedia === 'function') {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      if (getThemePreference() === 'system') {
        const resolved = applyTheme('system');
        listeners.forEach((fn) => fn(resolved, 'system'));
      }
    };
    mq.addEventListener?.('change', onChange);
  }
}

export const SUN_ICON_SVG = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></svg>`;

export const MOON_ICON_SVG = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>`;

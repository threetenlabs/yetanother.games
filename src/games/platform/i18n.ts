/**
 * Universal 6-Language Localization Engine for yetanother.games
 * Matches the exact 6 locales supported by Y.A.S.S. (en, de, es, fr, ja, pt).
 */

import { LOCALE_STRINGS, type TranslationKey } from './locales.ts';

export type SupportedLocale = 'en' | 'de' | 'es' | 'fr' | 'ja' | 'pt';
export type { TranslationKey };

export const SUPPORTED_LOCALES: readonly SupportedLocale[] = ['en', 'de', 'es', 'fr', 'ja', 'pt'];

export const LOCALE_META: Record<SupportedLocale, { code: string; nativeName: string; bcp47: string }> = {
  en: { code: 'EN', nativeName: 'English', bcp47: 'en-US' },
  de: { code: 'DE', nativeName: 'Deutsch', bcp47: 'de-DE' },
  es: { code: 'ES', nativeName: 'Español', bcp47: 'es-ES' },
  fr: { code: 'FR', nativeName: 'Français', bcp47: 'fr-FR' },
  ja: { code: 'JA', nativeName: '日本語', bcp47: 'ja-JP' },
  pt: { code: 'PT', nativeName: 'Português', bcp47: 'pt-BR' },
};

export const LOCALE_STORAGE_KEY = 'ttl_locale_v1';

const listeners = new Set<(locale: SupportedLocale) => void>();

export function matchSupportedLocale(tag: string | null | undefined): SupportedLocale | null {
  if (!tag) return null;
  const base = tag.trim().toLowerCase().split(/[-_]/)[0];
  if (
    base === 'en' ||
    base === 'de' ||
    base === 'es' ||
    base === 'fr' ||
    base === 'ja' ||
    base === 'pt'
  ) {
    return base;
  }
  return null;
}

export function detectBrowserLocale(
  languages?: readonly string[] | null
): SupportedLocale {
  const list =
    languages ??
    (typeof navigator !== 'undefined'
      ? navigator.languages && navigator.languages.length > 0
        ? navigator.languages
        : navigator.language
          ? [navigator.language]
          : []
      : []);
  for (const tag of list) {
    const matched = matchSupportedLocale(tag);
    if (matched) return matched;
  }
  return 'en';
}

export function getSavedLocale(): SupportedLocale | null {
  if (typeof localStorage === 'undefined') return null;
  try {
    return matchSupportedLocale(localStorage.getItem(LOCALE_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function stripLocalePrefix(pathname: string): {
  locale: SupportedLocale | null;
  basePath: string;
} {
  const match = pathname.match(/^\/(de|es|fr|ja|pt)(\/.*|$)/i);
  if (!match) {
    return { locale: null, basePath: pathname || '/' };
  }
  const loc = match[1].toLowerCase() as SupportedLocale;
  const rest = match[2] || '/';
  return { locale: loc, basePath: rest.startsWith('/') ? rest : `/${rest}` };
}

/**
 * Returns the canonical URL path for a given locale.
 * English lives at root (`/`, `/yarp/`, `/yads/`, `/yapp/`, `/stats/`).
 * Other locales live under `/{lang}/...`. Y.A.S.S. (`/play/`) stays single-URL.
 */
export function localizedPath(locale: SupportedLocale, basePath: string): string {
  const clean = basePath.startsWith('/') ? basePath : `/${basePath}`;
  if (clean.startsWith('/play')) return '/play/';
  if (locale === 'en') return clean;
  return clean === '/' ? `/${locale}/` : `/${locale}${clean}`;
}

export function getLocaleFromPathname(pathname?: string): SupportedLocale | null {
  const p =
    pathname ??
    (typeof window !== 'undefined' && window.location ? window.location.pathname : null);
  if (!p) return null;
  return stripLocalePrefix(p).locale;
}

export function getPageLocale(): SupportedLocale | null {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement?.dataset?.pageLocale;
    const matched = matchSupportedLocale(attr);
    if (matched) return matched;
  }
  return getLocaleFromPathname();
}

export function getCurrentLocale(): SupportedLocale {
  return getPageLocale() ?? getSavedLocale() ?? detectBrowserLocale();
}

export function applyLocaleToDocument(locale: SupportedLocale = getCurrentLocale()): void {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = locale;
  applyDomTranslations(document, locale);
}

export function setLocale(locale: SupportedLocale): SupportedLocale {
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // ignore storage failure
    }
  }
  applyLocaleToDocument(locale);
  listeners.forEach((fn) => fn(locale));
  return locale;
}

export function subscribeLocale(cb: (locale: SupportedLocale) => void): () => void {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

/**
 * Translates a key in the active (or explicit) locale with optional `{var}` interpolation.
 */
export function t(
  key: TranslationKey,
  vars?: Record<string, string | number>,
  locale: SupportedLocale = getCurrentLocale()
): string {
  const table = LOCALE_STRINGS[locale] ?? LOCALE_STRINGS.en;
  let template = table[key] ?? LOCALE_STRINGS.en[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      template = template.replaceAll(`{${k}}`, String(v));
    }
  }
  return template;
}

export function formatTierLabel(
  tier: 'easy' | 'medium' | 'hard',
  locale: SupportedLocale = getCurrentLocale()
): string {
  return t(`tier_${tier}` as TranslationKey, undefined, locale);
}

export function formatLocalizedDate(
  dateKey: string,
  options: Intl.DateTimeFormatOptions = { weekday: 'short', month: 'short', day: 'numeric' },
  locale: SupportedLocale = getCurrentLocale()
): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(LOCALE_META[locale].bcp47, options);
}

export function formatLocalizedMonth(
  year: number,
  monthIndex0: number,
  locale: SupportedLocale = getCurrentLocale()
): string {
  return new Date(year, monthIndex0, 1).toLocaleDateString(LOCALE_META[locale].bcp47, {
    month: 'long',
    year: 'numeric',
  });
}

export function getLocalizedWeekdayShorts(
  locale: SupportedLocale = getCurrentLocale()
): string[] {
  // 2026-11-01 is a Sunday
  const bcp = LOCALE_META[locale].bcp47;
  return Array.from({ length: 7 }, (_, i) =>
    new Date(2026, 10, 1 + i).toLocaleDateString(bcp, { weekday: 'narrow' })
  );
}

/**
 * Updates static Astro HTML elements annotated with `data-i18n="key"`.
 */
export function applyDomTranslations(
  root: ParentNode = document,
  locale: SupportedLocale = getCurrentLocale()
): void {
  root.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n as TranslationKey | undefined;
    if (!key) return;
    const translated = t(key, undefined, locale);
    if (translated) el.textContent = translated;
  });
  root.querySelectorAll<HTMLElement>('[data-i18n-aria]').forEach((el) => {
    const key = el.dataset.i18nAria as TranslationKey | undefined;
    if (!key) return;
    el.setAttribute('aria-label', t(key, undefined, locale));
  });
}

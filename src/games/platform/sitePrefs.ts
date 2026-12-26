import { trackGameEvent } from './analytics.ts';
import {
  applyLocaleToDocument,
  getCurrentLocale,
  localizedPath,
  setLocale,
  stripLocalePrefix,
  subscribeLocale,
  t,
  type SupportedLocale,
} from './i18n.ts';
import {
  initThemeWatcher,
  MOON_ICON_SVG,
  resolveTheme,
  subscribeTheme,
  SUN_ICON_SVG,
  toggleTheme,
} from './theme.ts';

/**
 * Wires the universal Light/Dark theme toggle (`#ttlThemeToggle`) and
 * 6-language selector (`#ttlLangSelect`) present in the site header on every page.
 */
export function mountSitePrefs(): void {
  if (typeof document === 'undefined') return;

  initThemeWatcher();
  applyLocaleToDocument(getCurrentLocale());

  const themeBtn = document.getElementById('ttlThemeToggle');
  const langSelect = document.getElementById('ttlLangSelect') as HTMLSelectElement | null;

  const paintThemeBtn = () => {
    if (!themeBtn) return;
    const isDark = resolveTheme() === 'dark';
    themeBtn.innerHTML = isDark ? SUN_ICON_SVG : MOON_ICON_SVG;
    const label = isDark ? t('theme_toggle_light') : t('theme_toggle_dark');
    themeBtn.setAttribute('aria-label', label);
    themeBtn.setAttribute('title', label);
  };

  const paintLangSelect = (loc: SupportedLocale) => {
    if (!langSelect) return;
    langSelect.value = loc;
    langSelect.setAttribute('aria-label', t('lang_label', undefined, loc));
  };

  paintThemeBtn();
  paintLangSelect(getCurrentLocale());

  themeBtn?.addEventListener('click', () => {
    const next = toggleTheme();
    trackGameEvent('theme_changed', { game_id: 'hub', theme: next });
  });

  langSelect?.addEventListener('change', () => {
    const prev = getCurrentLocale();
    const val = langSelect.value as SupportedLocale;
    setLocale(val);
    if (val !== prev) {
      trackGameEvent('locale_changed', { game_id: 'hub', from_locale: prev, to_locale: val });
    }
    if (typeof window !== 'undefined' && window.location) {
      const { basePath } = stripLocalePrefix(window.location.pathname);
      const localizable =
        basePath === '/' ||
        basePath === '/yarp/' ||
        basePath === '/yads/' ||
        basePath === '/yapp/' ||
        basePath === '/stats/' ||
        basePath === '/yarp' ||
        basePath === '/yads' ||
        basePath === '/yapp' ||
        basePath === '/stats';
      if (localizable) {
        const normalizedBase = basePath.endsWith('/') ? basePath : `${basePath}/`;
        const targetPath = localizedPath(val, normalizedBase);
        if (targetPath !== window.location.pathname) {
          window.location.assign(`${targetPath}${window.location.search}${window.location.hash}`);
        }
      }
    }
  });

  subscribeTheme(() => {
    paintThemeBtn();
  });

  subscribeLocale((loc) => {
    paintLangSelect(loc);
    paintThemeBtn();
  });
}

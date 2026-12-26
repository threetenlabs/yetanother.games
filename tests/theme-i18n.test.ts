import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  detectBrowserLocale,
  formatTierLabel,
  matchSupportedLocale,
  SUPPORTED_LOCALES,
  t,
} from '../src/games/platform/i18n.ts';
import { LOCALE_STRINGS, type TranslationKey } from '../src/games/platform/locales.ts';
import { resolveTheme } from '../src/games/platform/theme.ts';

describe('Universal Theme & 6-Language Localization (Y.A.S.S. Parity)', () => {
  it('supports the exact 6 locales shipped in Y.A.S.S. (en, de, es, fr, ja, pt)', () => {
    assert.deepEqual([...SUPPORTED_LOCALES], ['en', 'de', 'es', 'fr', 'ja', 'pt']);
  });

  it('has complete, non-empty translations for every key across all 6 locales', () => {
    const enKeys = Object.keys(LOCALE_STRINGS.en) as TranslationKey[];
    assert.ok(enKeys.length >= 90);
    for (const loc of SUPPORTED_LOCALES) {
      const table = LOCALE_STRINGS[loc];
      for (const key of enKeys) {
        assert.equal(
          typeof table[key],
          'string',
          `Missing translation key "${key}" in locale "${loc}"`
        );
        assert.ok(
          table[key].trim().length > 0,
          `Empty translation key "${key}" in locale "${loc}"`
        );
      }
    }
  });

  it('matches browser preferred language lists in order like Y.A.S.S. LocaleFollower', () => {
    assert.equal(matchSupportedLocale('es-MX'), 'es');
    assert.equal(matchSupportedLocale('pt_BR'), 'pt');
    assert.equal(matchSupportedLocale('ja-JP'), 'ja');
    assert.equal(matchSupportedLocale('de-AT'), 'de');
    assert.equal(matchSupportedLocale('fr-CA'), 'fr');
    assert.equal(matchSupportedLocale('it-IT'), null);

    // Unsupported first choice falls through to second supported language
    assert.equal(detectBrowserLocale(['it-IT', 'es-ES', 'en-US']), 'es');
    assert.equal(detectBrowserLocale(['ko-KR', 'zh-CN']), 'en');
  });

  it('interpolates variables and formats tier labels across all 6 locales', () => {
    assert.equal(t('daily_num', { n: 25 }, 'en'), 'Daily #25');
    assert.equal(t('daily_num', { n: 25 }, 'de'), 'Täglich #25');
    assert.equal(t('daily_num', { n: 25 }, 'es'), 'Diario #25');
    assert.equal(t('daily_num', { n: 25 }, 'fr'), 'Quotidien #25');
    assert.equal(t('daily_num', { n: 25 }, 'ja'), 'デイリー #25');
    assert.equal(t('daily_num', { n: 25 }, 'pt'), 'Diário #25');

    assert.equal(formatTierLabel('hard', 'de'), 'Schwer');
    assert.equal(formatTierLabel('easy', 'ja'), '初級');
    assert.equal(formatTierLabel('medium', 'pt'), 'Médio');
  });

  it('resolves explicit light/dark theme preferences cleanly in SSR/Node environments', () => {
    assert.equal(resolveTheme('dark'), 'dark');
    assert.equal(resolveTheme('light'), 'light');
    assert.equal(resolveTheme('system'), 'light');
  });
});

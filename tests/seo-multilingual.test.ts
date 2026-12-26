import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { SUPPORTED_LOCALES } from '../src/games/platform/i18n.ts';
import {
  getHreflangEntries,
  localizedPath,
  NON_DEFAULT_LOCALES,
  OG_LOCALE_MAP,
  SCORING_GUIDE,
  SEO_CONTENT,
  stripLocalePrefix,
} from '../src/i18n/seo.ts';

describe('Multilingual SEO & AEO configuration', () => {
  it('generates localized paths cleanly while keeping English at root and /play/ single-URL', () => {
    assert.equal(localizedPath('en', '/'), '/');
    assert.equal(localizedPath('en', '/yarp/'), '/yarp/');
    assert.equal(localizedPath('de', '/'), '/de/');
    assert.equal(localizedPath('de', '/yarp/'), '/de/yarp/');
    assert.equal(localizedPath('ja', '/stats/'), '/ja/stats/');
    assert.equal(localizedPath('fr', '/play/'), '/play/');
    assert.equal(localizedPath('es', '/play/'), '/play/');
  });

  it('strips locale prefixes cleanly and round-trips with localizedPath', () => {
    assert.deepEqual(stripLocalePrefix('/'), { locale: null, basePath: '/' });
    assert.deepEqual(stripLocalePrefix('/yads/'), { locale: null, basePath: '/yads/' });
    assert.deepEqual(stripLocalePrefix('/de/'), { locale: 'de', basePath: '/' });
    assert.deepEqual(stripLocalePrefix('/pt/yapp/'), { locale: 'pt', basePath: '/yapp/' });

    for (const loc of NON_DEFAULT_LOCALES) {
      for (const base of ['/', '/yarp/', '/yads/', '/yapp/', '/stats/']) {
        const full = localizedPath(loc, base);
        assert.deepEqual(stripLocalePrefix(full), { locale: loc, basePath: base });
      }
    }
  });

  it('emits all 6 hreflang tags plus x-default pointing to English canonical', () => {
    const entries = getHreflangEntries('/yarp/');
    assert.equal(entries.length, 7);
    assert.deepEqual(
      entries.map((e) => e.hreflang),
      ['en', 'de', 'es', 'fr', 'ja', 'pt', 'x-default']
    );
    assert.equal(entries.find((e) => e.hreflang === 'en')?.href, 'https://yetanother.games/yarp/');
    assert.equal(
      entries.find((e) => e.hreflang === 'x-default')?.href,
      'https://yetanother.games/yarp/'
    );
    assert.equal(
      entries.find((e) => e.hreflang === 'ja')?.href,
      'https://yetanother.games/ja/yarp/'
    );
  });

  it('provides complete, non-empty SEO & AEO bundles for all 6 locales', () => {
    for (const loc of SUPPORTED_LOCALES) {
      const b = SEO_CONTENT[loc];
      assert.ok(b, `missing bundle for ${loc}`);
      assert.match(OG_LOCALE_MAP[loc], /^[a-z]{2}_[A-Z]{2}$/);

      assert.ok(b.home.title.trim().length > 10, `${loc} home title`);
      assert.ok(b.home.description.trim().length > 20, `${loc} home description`);
      assert.ok(b.home.faqs.length >= 4, `${loc} home faqs`);
      assert.equal(b.home.tableRows.length, 4, `${loc} home table rows`);

      assert.ok(b.stats.title.trim().length > 8, `${loc} stats title`);
      assert.ok(b.stats.description.trim().length > 18, `${loc} stats description`);

      for (const gid of ['yarp', 'yads', 'yapp'] as const) {
        const g = b.games[gid];
        assert.ok(g.title.trim().length > 10, `${loc} ${gid} title`);
        assert.ok(g.description.trim().length > 20, `${loc} ${gid} description`);
        assert.ok(g.rules.length >= 4, `${loc} ${gid} rules`);
        assert.ok(g.tips.length >= 3, `${loc} ${gid} tips`);
        assert.ok(g.faqs.length >= 4, `${loc} ${gid} faqs`);
        assert.ok(g.jsonLdDesc.trim().length > 20, `${loc} ${gid} jsonLdDesc`);
      }
    }
  });

  it('uses distinct translated copy for every non-English locale (no English fallback leaks)', () => {
    const en = SEO_CONTENT.en;
    for (const loc of NON_DEFAULT_LOCALES) {
      const b = SEO_CONTENT[loc];
      assert.notEqual(b.home.title, en.home.title);
      assert.notEqual(b.home.description, en.home.description);
      assert.notEqual(b.home.overviewHeading, en.home.overviewHeading);
      assert.notEqual(b.stats.description, en.stats.description);
      assert.notEqual(b.games.yarp.description, en.games.yarp.description);
      assert.notEqual(b.games.yads.description, en.games.yads.description);
      assert.notEqual(b.games.yapp.description, en.games.yapp.description);
    }
  });

  it('provides localized scoring guides across all 6 languages and 3 web games', () => {
    for (const loc of SUPPORTED_LOCALES) {
      const guide = SCORING_GUIDE[loc];
      assert.ok(guide.heading.trim().length > 4);
      assert.ok(guide.yarp.length >= 3);
      assert.ok(guide.yads.length >= 4);
      assert.ok(guide.yapp.length >= 3);
    }
  });
});

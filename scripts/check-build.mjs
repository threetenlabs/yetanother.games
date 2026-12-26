// Fails the build if core pages, localized SEO routes, or GitHub Pages files go missing.
import { existsSync, readFileSync } from 'node:fs';

const localizedRoutes = ['de', 'es', 'fr', 'ja', 'pt'].flatMap((lang) => [
  `${lang}/index.html`,
  `${lang}/stats/index.html`,
  `${lang}/yarp/index.html`,
  `${lang}/yads/index.html`,
  `${lang}/yapp/index.html`,
]);

const must = [
  'CNAME',
  '.nojekyll',
  'ads.txt',
  'robots.txt',
  'llms.txt',
  'img/brand/og-home.png',
  'img/yarp/og.png',
  'img/yads/og.png',
  'img/yapp/og.png',
  'index.html',
  'stats/index.html',
  'yarp/index.html',
  'yads/index.html',
  'yapp/index.html',
  ...localizedRoutes,
  '404.html',
  'sitemap-index.xml',
];

if (process.env.REQUIRE_GAME === '1') {
  must.push('play/index.html', 'play/flutter_bootstrap.js');
}

const missing = must.filter((f) => !existsSync(new URL(`../dist/${f}`, import.meta.url)));
if (missing.length) {
  console.error('Build is missing:\n  ' + missing.join('\n  '));
  process.exit(1);
}

// Sanity-check hreflang + og:locale on English root and a localized game page
const rootHtml = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
const jaYarpHtml = readFileSync(new URL('../dist/ja/yarp/index.html', import.meta.url), 'utf8');
for (const [label, html, expected] of [
  ['index.html', rootHtml, ['hreflang="x-default"', 'hreflang="ja"', 'property="og:locale" content="en_US"']],
  ['ja/yarp/index.html', jaYarpHtml, ['lang="ja"', 'hreflang="x-default"', 'property="og:locale" content="ja_JP"', '"inLanguage":"ja"']],
]) {
  for (const snippet of expected) {
    if (!html.includes(snippet)) {
      console.error(`Build check failed: ${label} is missing ${snippet}`);
      process.exit(1);
    }
  }
}

console.log(`check-build: all ${must.length} required files & multilingual SEO tags present`);

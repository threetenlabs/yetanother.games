// Fails the build if core pages or GitHub Pages files go missing.
import { existsSync } from 'node:fs';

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
console.log(`check-build: all ${must.length} required files present`);

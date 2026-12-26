import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

// Mike, 2026-12-26: the games were listed twice on every game page (site tabs + a
// dropdown on the game title), and each game laid out Guide / New Board differently.
describe('game page headers', () => {
  for (const game of ['yapp', 'yarp', 'yads'] as const) {
    it(`${game} has a plain title and the shared Guide · New · sound row`, () => {
      const ui = read(`src/games/${game}/ui.ts`);
      assert.doesNotMatch(ui, /btnGameSwitcher|renderGameSwitcherMenu|ttl-switcher/);
      assert.match(ui, /<div class="ttl-game-title">/);
      assert.match(ui, /ttl-game-head"/);
      const tools = ui.slice(ui.indexOf('ttl-game-tools"'), ui.indexOf('ttl-game-tools"') + 900);
      const order = ['btnOpenTutorial', 'renderNewBoardLabel', 'btnMute'].map((k) => tools.indexOf(k));
      assert.ok(order.every((i) => i > 0), `${game} tools row is missing a button: ${order}`);
      assert.deepEqual([...order].sort((a, b) => a - b), order, `${game} tools are out of order`);
      assert.doesNotMatch(tools.slice(0, tools.indexOf('btnMute')), /btnOpenCabinet/);
    });
  }

  it('yapp shows its badges on the stats card, like the other games', () => {
    const ui = read('src/games/yapp/ui.ts');
    assert.match(ui, /function renderBadgesButton\(\)/);
    assert.equal((ui.match(/\$\{renderBadgesButton\(\)\}/g) ?? []).length, 2);
  });
});

describe('yapp seed label', () => {
  it('shows Free Play boards as YAPP-<seed>, like YARP-… and YADS-…, and still reads old links', async () => {
    const { formatYappSeed, parseYappSeed } = await import('../src/games/yapp/engine.ts');
    assert.equal(formatYappSeed(830972), 'YAPP-830972');
    assert.equal(parseYappSeed('830972'), 830972);
    assert.equal(parseYappSeed('YAPP-830972'), 830972);
    assert.equal(parseYappSeed('yapp-830972'), 830972);
    assert.equal(parseYappSeed(null), null);
    assert.equal(parseYappSeed('nope'), null);
  });
});

describe('account menu', () => {
  // On a phone the Stats tab sat past the edge of the scrolling tab row (Mike, 2026-12-26).
  it('puts Stats, Edit profile and Sign out behind the avatar, and hides the Stats tab on phones', () => {
    const auth = read('src/games/platform/headerAuth.ts');
    const menu = auth.slice(auth.indexOf('class="ttl-acct-menu"'), auth.indexOf('</div>', auth.indexOf('class="ttl-acct-menu"')));
    assert.match(menu, /href="\$\{statsHref\}"/);
    assert.match(menu, /ttlHdrEditProfile/);
    assert.match(menu, /ttlHdrSignOutBtn/);
    const css = read('src/styles/global.css');
    assert.match(css, /@media \(max-width: 640px\) \{\s*html\[data-ttl-signed-in='1'\] \.site-nav a\.nav-auth-only \{\s*display: none;/);
  });
});

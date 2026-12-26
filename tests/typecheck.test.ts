import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { describe, it } from 'node:test';

// The Astro build strips TypeScript without checking it. On 2026-12-26 Y.A.P.P.'s
// Free Play card called ctrl.getTodayCompletions(), which does not exist: every
// click on Free Play threw inside render() and the button did nothing. A type
// check of the game code catches that whole class of bug before it deploys.
describe('game code type-checks', () => {
  it('tsc -p tsconfig.games.json reports no errors', () => {
    const tsc = createRequire(import.meta.url).resolve('typescript/bin/tsc');
    let output = '';
    try {
      execFileSync(process.execPath, [tsc, '-p', 'tsconfig.games.json'], { encoding: 'utf8', stdio: 'pipe' });
    } catch (err) {
      const e = err as { stdout?: string; stderr?: string };
      output = `${e.stdout ?? ''}${e.stderr ?? ''}` || String(err);
    }
    assert.equal(output, '', `TypeScript errors in src/games:\n${output}`);
  });
});

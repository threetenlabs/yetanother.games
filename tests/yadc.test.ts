import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import type { DifficultyTier } from '../src/games/platform/dailyStore.ts';
import { playRun, validateSeed } from '../src/games/yadc/bot.ts';
import {
  BLAST_SELF,
  GRID,
  KO_PENALTY,
  actionForTap,
  applyAction,
  buildShareText,
  canLob,
  clone,
  computeScore,
  currentRoom,
  dailySeed,
  enemyAt,
  formatSeed,
  freeSeed,
  generateDungeon,
  isRoomClear,
  parseSeedNumber,
  replay,
} from '../src/games/yadc/engine.ts';
import { forecast } from '../src/games/yadc/forecast.ts';
import type { Enemy, Room, YadcState } from '../src/games/yadc/types.ts';

const TIERS: DifficultyTier[] = ['easy', 'medium', 'hard'];

function dayKey(offset: number): string {
  return new Date(Date.UTC(2027, 0, 1 + offset)).toISOString().slice(0, 10);
}

/** A bare room with only the given enemies, for rule tests. */
function arena(tier: DifficultyTier = 'easy'): YadcState {
  const s = generateDungeon(freeSeed(424242), tier);
  const r = currentRoom(s);
  r.tiles = ['#######', '#.....#', '#.....#', '#.....#', '#.....#', '#.....#', '#######'].map((row) => row.split('')) as Room['tiles'];
  r.enemies = [];
  r.drops = [];
  r.snap = null;
  s.player.x = 3;
  s.player.y = 5;
  return s;
}

function addEnemy(s: YadcState, type: Enemy['type'], x: number, y: number, hp: number): Enemy {
  const e: Enemy = {
    uid: `t${x}${y}`, type, x, y, hp, maxHp: hp, dir: type === 'shield' ? { x: 0, y: 1 } : null,
    stunned: 0, frozen: 0, exposed: 0, lit: 0, charging: null, chargeCd: 0, dead: false, wasFrozen: false,
  };
  currentRoom(s).enemies.push(e);
  return e;
}

describe('Y.A.D.C. dungeon generator', () => {
  it('builds the same dungeon for the same seed and tier', () => {
    assert.deepEqual(generateDungeon(dailySeed('2027-01-05'), 'hard'), generateDungeon(dailySeed('2027-01-05'), 'hard'));
    assert.notDeepEqual(generateDungeon(freeSeed(1), 'easy').rooms, generateDungeon(freeSeed(2), 'easy').rooms);
  });

  it('scales the dungeon with the tier', () => {
    const rooms = TIERS.map((t) => Object.keys(generateDungeon(freeSeed(7), t).rooms).length);
    assert.deepEqual(rooms, [5, 6, 8]);
  });

  it('puts every heart, chest, key and shrine on floor reachable from a door', () => {
    for (const tier of TIERS) {
      for (let i = 0; i < 150; i++) {
        const s = generateDungeon(freeSeed(1000 + i * 37), tier);
        for (const r of Object.values(s.rooms)) {
          const ok = (x: number, y: number) => ['.', 'I', 'S', 'G'].includes(r.tiles[y]?.[x]);
          const seen = new Set<number>();
          const q: [number, number][] = [];
          for (const [x, y] of [[3, 1], [3, 5], [1, 3], [5, 3]]) if (ok(x, y)) { seen.add(y * GRID + x); q.push([x, y]); }
          while (q.length) {
            const [x, y] = q.shift()!;
            for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
              const k = (y + dy) * GRID + x + dx;
              if (!seen.has(k) && ok(x + dx, y + dy)) { seen.add(k); q.push([x + dx, y + dy]); }
            }
          }
          for (const d of r.drops) {
            assert.ok(seen.has(d.y * GRID + d.x) && r.tiles[d.y][d.x] !== 'G', `${tier} ${s.seed} ${r.id}: ${d.kind} at ${d.x},${d.y} is unreachable`);
          }
        }
      }
    }
  });

  it('formats and parses Free Play seeds', () => {
    assert.equal(formatSeed(freeSeed(123456)), 'YADC-123456');
    assert.equal(parseSeedNumber('YADC-123456'), 123456);
    assert.equal(parseSeedNumber('123456'), 123456);
    assert.equal(parseSeedNumber('nope'), null);
  });
});

describe('Y.A.D.C. daily validator (the bot plays every daily through real moves)', () => {
  it('finds every daily for the next two weeks beatable on all three tiers', () => {
    for (let d = 0; d < 14; d++) {
      for (const tier of TIERS) {
        const v = validateSeed(dailySeed(dayKey(d)), tier, 3);
        assert.notEqual(v.status, 'fail', `${dayKey(d)} ${tier}: ${v.runs.map((r) => r.stuck.join('|') || (r.won ? 'won' : 'lost')).join(', ')}`);
        assert.ok(v.par !== null && v.par > 10, `${dayKey(d)} ${tier}: par ${v.par}`);
      }
    }
  });

  it('wins Free Play dungeons with only legal moves', () => {
    for (const tier of TIERS) {
      for (let i = 0; i < 20; i++) {
        const run = playRun(freeSeed(500000 + i * 7919), tier, { botSeed: 11 });
        assert.equal(run.won, true, `${tier} ${run.seed} stuck in ${run.stuck.join(', ')}`);
        assert.equal(run.rejected, 0, `${tier} ${run.seed}: the engine refused ${run.rejected} bot moves`);
      }
    }
  });

  it('keeps Easy forgiving: the bot is never knocked out', () => {
    for (let i = 0; i < 20; i++) assert.equal(playRun(freeSeed(600000 + i * 31), 'easy', { botSeed: 2 }).knockouts, 0);
  });
});

describe('Y.A.D.C. replay (what a Deal of the Day server check needs)', () => {
  it('replays a move log to the identical state and score', () => {
    for (const tier of TIERS) {
      const run = playRun(dailySeed('2027-02-03'), tier, { botSeed: 4 });
      const a = replay(run.seed, tier, run.actions);
      const b = replay(run.seed, tier, run.actions);
      assert.equal(a.rejected, 0);
      assert.deepEqual(a.state, b.state);
      assert.equal(a.state.won, true);
      assert.equal(computeScore(a.state).total, computeScore(b.state).total);
    }
  });

  it('survives a JSON round trip mid-run (resume after reload)', () => {
    const run = playRun(freeSeed(777), 'medium', { botSeed: 9 });
    const half = Math.floor(run.actions.length / 2);
    const s = replay(run.seed, 'medium', run.actions.slice(0, half)).state;
    const resumed = clone(s);
    for (const a of run.actions.slice(half)) {
      applyAction(s, a);
      applyAction(resumed, a);
    }
    assert.deepEqual(resumed, s);
  });
});

describe('Y.A.D.C. rules', () => {
  it('a hit pushes the enemy back 1, and a slam into a wall adds 2 and stuns', () => {
    const s = arena();
    const cactus = addEnemy(s, 'cactus', 3, 4, 9); // cacti hold still unless you move
    applyAction(s, { t: 'step', dx: 0, dy: -1 });
    assert.deepEqual([cactus.y, cactus.hp], [3, 7], 'hit 2, pushed back one tile');
    const s2 = arena();
    const imp = addEnemy(s2, 'imp', 3, 1, 9);
    s2.player.y = 2;
    applyAction(s2, { t: 'step', dx: 0, dy: -1 });
    assert.equal(imp.hp, 9 - 2 - 2, 'hit 2 + wall slam 2');
    assert.equal(imp.y, 1, 'stunned: it lost its turn');
  });

  it('a Shield Knight blocks a frontal hit, is shoved back and left open for the next one', () => {
    const s = arena();
    const k = addEnemy(s, 'shield', 3, 3, 4);
    s.player.y = 4; // the knight faces down, at you
    const log = applyAction(s, { t: 'step', dx: 0, dy: -1 }).log.join(' ');
    assert.equal(k.hp, 4, 'blocked');
    assert.match(log, /blocked your Shortsword/);
    assert.equal(k.exposed, 1, 'still open on your next turn');
    applyAction(s, { t: 'step', dx: 0, dy: -1 });
    assert.ok(k.hp < 4, 'the open knight takes the next hit');
  });

  it('a thrown barrel can never hurt the thrower', () => {
    const s = arena();
    const r = currentRoom(s);
    for (let py = 1; py < GRID - 1; py++) {
      for (let px = 1; px < GRID - 1; px++) {
        s.player.x = px;
        s.player.y = py;
        for (let y = 0; y < GRID; y++) for (let x = 0; x < GRID; x++) {
          if (canLob(s, r, x, y)) assert.ok(Math.max(Math.abs(x - px), Math.abs(y - py)) >= 2);
        }
      }
    }
    const t = arena();
    t.carrying = { x: 1, y: 1 };
    addEnemy(t, 'imp', 3, 2, 2);
    const hp = t.player.hp;
    assert.equal(applyAction(t, { t: 'throw', x: 3, y: 3 }).ok, true);
    assert.equal(t.player.hp, hp);
    assert.equal(isRoomClear(currentRoom(t)), true);
  });

  it('a barrel set off on the floor next to you hurts you, and the forecast says so', () => {
    const s = arena();
    const r = currentRoom(s);
    r.tiles[4][3] = 'X';
    const boar = addEnemy(s, 'boar', 3, 1, 4);
    boar.charging = { x: 0, y: 1 }; // its charge ends in the barrel right above where you stop
    s.player.shield = 0;
    s.player.x = 4;
    const predicted = forecast(s).find((o) => o.x === 3 && o.y === 5)!;
    assert.equal(predicted.loss, BLAST_SELF);
    const hp = s.player.hp;
    applyAction(s, { t: 'step', dx: -1, dy: 0 });
    assert.equal(s.player.hp, hp - BLAST_SELF);
  });

  it('a knockout resets the room, puts you at the door with full HP, and replays the same way', () => {
    const s = arena();
    const r = currentRoom(s);
    s.player.shield = 0;
    s.player.hp = 1;
    r.snap = null;
    addEnemy(s, 'imp', 3, 3, 2);
    addEnemy(s, 'imp', 1, 1, 2);
    const twin = clone(s);
    for (const st of [s, twin]) {
      currentRoom(st).snap = { enemies: clone(currentRoom(st).enemies), tiles: clone(currentRoom(st).tiles), gateOpen: false, under: {}, entry: { x: 3, y: 5, shield: 0, atkCount: 0 } };
      applyAction(st, { t: 'step', dx: 0, dy: -1 }); // walk next to the imp: it hits you for 1 and you go down
    }
    assert.equal(s.knockouts, 1);
    assert.equal(s.player.hp, s.player.maxHp);
    assert.deepEqual([s.player.x, s.player.y], [3, 5]);
    assert.deepEqual(twin, s);
    assert.equal(computeScore({ ...s, won: true }).koPenalty, KO_PENALTY);
  });

  it('pushing a boulder into an enemy is a turn, not a free hit', () => {
    const s = arena();
    const r = currentRoom(s);
    r.tiles[3][3] = 'O';
    const imp = addEnemy(s, 'cactus', 4, 3, 9);
    s.player.x = 2;
    s.player.y = 3;
    const res = applyAction(s, { t: 'step', dx: 1, dy: 0 });
    assert.equal(res.ok, true);
    assert.equal(res.turn, true);
    assert.equal(s.turns, 1);
    assert.ok(imp.hp < 9, 'crushed');
  });

  it('a refused action never changes the state (so a move log always replays)', () => {
    let refused = 0;
    for (const tier of TIERS) {
      for (let i = 0; i < 12; i++) {
        const run = playRun(freeSeed(900000 + i * 53), tier, { botSeed: 7 });
        const s = generateDungeon(run.seed, tier);
        for (const a of run.actions) {
          // Probe every tile with a tap before the real move: refused taps must leave no trace.
          for (let y = 0; y < GRID; y++) {
            for (let x = 0; x < GRID; x++) {
              const tap = actionForTap(s, x, y);
              if (!tap) continue;
              const probe = clone(s);
              if (!applyAction(probe, tap).ok) {
                refused++;
                assert.deepEqual(probe, s, `${tier} ${run.seed}: refused ${JSON.stringify(tap)} changed the state`);
              }
            }
          }
          applyAction(s, a);
        }
      }
    }
    assert.ok(refused > 100, `only ${refused} refused taps probed`);
  });

  it('a chest offers swap or level up, and a maxed relic can be kept', () => {
    const s = arena();
    s.pending = { kind: 'loot', itemId: 'viper_spear' };
    assert.equal(applyAction(s, { t: 'loot', choice: 'keep' }).ok, false, 'keep is only for maxed relics');
    applyAction(s, { t: 'loot', choice: 'upgrade' });
    assert.equal(s.player.gear.stabby.lvl, 2);
    s.player.gear.stabby.lvl = 3;
    s.pending = { kind: 'loot', itemId: 'viper_spear' };
    assert.equal(applyAction(s, { t: 'loot', choice: 'upgrade' }).ok, false);
    assert.equal(applyAction(s, { t: 'loot', choice: 'keep' }).ok, true);
    assert.equal(s.player.gear.stabby.id, 'shortsword');
    s.pending = { kind: 'loot', itemId: 'viper_spear' };
    applyAction(s, { t: 'loot', choice: 'swap' });
    assert.deepEqual(s.player.gear.stabby, { id: 'viper_spear', lvl: 3 });
  });

  it('only cleared rooms allow free moves and map travel', () => {
    const s = generateDungeon(freeSeed(31337), 'easy');
    assert.equal(applyAction(s, { t: 'zip', x: 1, y: 5 }).ok, false);
    assert.equal(applyAction(s, { t: 'travel', room: 'hub' }).ok, false);
    const turns = s.turns;
    for (const e of currentRoom(s).enemies) e.hp = 0;
    assert.equal(applyAction(s, { t: 'zip', x: 1, y: 5 }).ok, true);
    assert.equal(s.turns, turns, 'a free move costs no turn');
  });

  it('maps taps to actions the way the board does', () => {
    const s = arena();
    addEnemy(s, 'imp', 3, 3, 4);
    assert.deepEqual(actionForTap(s, 3, 5), { t: 'guard' });
    assert.deepEqual(actionForTap(s, 3, 4), { t: 'step', dx: 0, dy: -1 });
    assert.deepEqual(actionForTap(s, 5, 4), { t: 'step', dx: 1, dy: 0 });
    s.player.gear.stabby = { id: 'suncleaver', lvl: 1 };
    s.player.y = 4;
    s.player.x = 2;
    assert.deepEqual(actionForTap(s, 3, 3), { t: 'swing', x: 3, y: 3 });
    assert.ok(enemyAt(currentRoom(s), 3, 3));
  });
});

describe('Y.A.D.C. turn forecast', () => {
  it('predicts the HP each move costs on almost every turn the bot plays', () => {
    let exact = 0;
    let total = 0;
    for (const tier of TIERS) {
      for (let i = 0; i < 15; i++) {
        const seed = freeSeed(300000 + i * 101);
        const run = playRun(seed, tier, { botSeed: 5 });
        const s = generateDungeon(seed, tier);
        for (const a of run.actions) {
          let pred: number | null = null;
          if (!s.pending && !isRoomClear(currentRoom(s)) && (a.t === 'step' || a.t === 'guard' || a.t === 'throw')) {
            const p = s.player;
            const tx = a.t === 'step' ? p.x + a.dx : a.t === 'throw' ? a.x : p.x;
            const ty = a.t === 'step' ? p.y + a.dy : a.t === 'throw' ? a.y : p.y;
            const o = forecast(s).find((f) => (a.t === 'guard' ? f.kind === 'guard'
              : a.t === 'throw' ? f.kind === 'throw' && f.x === tx && f.y === ty
                : f.x === tx && f.y === ty && f.kind !== 'guard' && f.kind !== 'throw'));
            if (o && o.kind !== 'loot') pred = o.loss;
          }
          const hp = s.player.hp;
          const ko = s.knockouts;
          const room = s.roomId;
          applyAction(s, a);
          if (pred !== null && s.roomId === room && s.knockouts === ko) {
            total++;
            if (Math.max(0, hp - s.player.hp) === pred) exact++;
          }
        }
      }
    }
    assert.ok(total > 1000, `only ${total} forecast turns sampled`);
    assert.ok(exact / total >= 0.97, `forecast exact on ${exact}/${total} turns`);
  });
});

describe('Y.A.D.C. share card', () => {
  it('shows the result without the layout', () => {
    const run = playRun(freeSeed(123456), 'medium', { botSeed: 1 });
    const s = replay(run.seed, 'medium', run.actions).state;
    const text = buildShareText(s, 'yetanother.games/yadc/?seed=YADC-123456&tier=medium');
    const lines = text.split('\n');
    assert.match(lines[0], /^Y\.A\.D\.C\. YADC-123456 \(Medium · /);
    assert.match(lines[1], new RegExp(`${computeScore(s).total.toLocaleString('en-US')} pts`));
    assert.equal(lines.at(-1), 'yetanother.games/yadc/?seed=YADC-123456&tier=medium');
    assert.ok(!/[#.XPO]{7}/.test(text), 'no room layouts');
  });
});

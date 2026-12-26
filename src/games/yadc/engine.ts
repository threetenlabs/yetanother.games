/**
 * Y.A.D.C. engine: a pure, seeded, synchronous port of the v2 prototype's rules.
 *
 * `generateDungeon(seed, tier)` builds the same dungeon for the same seed every time, and
 * `applyAction(state, action)` changes the state in place and returns what happened as events.
 * Nothing here touches the DOM, timers or Math.random, so a move log replays exactly.
 */
import { hashSeed, mulberry32 } from '../platform/rng.ts';
import {
  BIOMES,
  COMBAT_TEMPLATES,
  ENEMY_HP,
  ENEMY_NAMES,
  GRID,
  ITEMS,
  KEY_TEMPLATES,
  LEG_POOL,
  PLAIN,
  RARE_POOL,
  biomeOf,
  toTiles,
} from './content.ts';
import type {
  Dir,
  DoorSpec,
  Drop,
  Enemy,
  EnemyType,
  FxTone,
  ItemId,
  Room,
  Slot,
  Tile,
  Vec,
  YadcAction,
  YadcEvent,
  YadcScore,
  YadcSfx,
  YadcState,
  YadcStepResult,
  YadcTier,
} from './types.ts';

export { GRID };

export const KO_PENALTY = 1500;
/** What a barrel or fuse blast does to you if you're within a tile of it. */
export const BLAST_SELF = 3;
export const BARREL_DMG = 4;
export const START_HP = 12;

const DIRS4: readonly (readonly [number, number])[] = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const DOOR_TILE: Record<Dir, readonly [number, number, number, number]> = {
  N: [3, 0, 3, 1],
  S: [3, 6, 3, 5],
  W: [0, 3, 1, 3],
  E: [6, 3, 5, 3],
};

export const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v)) as T;

// ===== Seeds =====

export function freeSeed(n: number): string {
  return `FREE::${n}`;
}

export function dailySeed(dateKey: string): string {
  return `YADC::${dateKey}`;
}

/** "YADC-123456" for a Free Play seed, as shown to players. */
export function formatSeed(seed: string): string {
  const m = /^FREE::(\d+)$/.exec(seed);
  return m ? `YADC-${m[1]}` : seed;
}

export function parseSeedNumber(text: string | null | undefined): number | null {
  if (!text) return null;
  const m = /^(?:YADC-)?(\d{1,9})$/i.exec(text.trim());
  return m ? Number(m[1]) : null;
}

// ===== Board helpers (pure reads, shared by the forecast and the UI) =====

export function currentRoom(s: YadcState): Room {
  return s.rooms[s.roomId];
}

export function isRoomClear(r: Room): boolean {
  return r.enemies.every((e) => e.hp <= 0);
}

export function tileAt(r: Room, x: number, y: number): Tile {
  return x < 0 || y < 0 || x >= GRID || y >= GRID ? '#' : r.tiles[y][x];
}

export function enemyAt(r: Room, x: number, y: number): Enemy | null {
  return r.enemies.find((e) => e.hp > 0 && e.x === x && e.y === y) ?? null;
}

export function enemyName(s: YadcState, e: Enemy): string {
  return e.type === 'boss' ? biomeOf(s.biome).bossName : ENEMY_NAMES[e.type];
}

export function isWalkableForPlayer(s: YadcState, r: Room, x: number, y: number): boolean {
  const t = tileAt(r, x, y);
  if (t === '#' || t === 'C' || t === 'P' || t === 'X' || t === 'O') return false;
  if (t === 'G' && !r.gateOpen) return false;
  if (t === 'L' && s.player.keys <= 0) return false;
  return true;
}

export function isSolidForEnemy(s: YadcState, r: Room, x: number, y: number): boolean {
  const t = tileAt(r, x, y);
  if (t === '#' || t === 'C' || t === 'L' || t === 'D' || t === 'P' || t === 'X' || t === 'O') return true;
  if (t === 'G' && !r.gateOpen) return true;
  if (s.player.x === x && s.player.y === y) return true;
  return !!enemyAt(r, x, y);
}

/** A carried barrel lands on any tile at least 2 away (so its blast never reaches you) and at most 4 steps. */
export function canLob(s: YadcState, r: Room, x: number, y: number): boolean {
  const t = tileAt(r, x, y);
  if (t !== 'C' && (x < 1 || y < 1 || x > GRID - 2 || y > GRID - 2 || t === '#')) return false;
  const p = s.player;
  const cheb = Math.max(Math.abs(x - p.x), Math.abs(y - p.y));
  return cheb >= 2 && Math.abs(x - p.x) + Math.abs(y - p.y) <= 4;
}

export function lobDir(s: YadcState, r: Room, dx: number, dy: number): Vec | null {
  for (let step = 3; step >= 2; step--) {
    const x = s.player.x + dx * step;
    const y = s.player.y + dy * step;
    if (canLob(s, r, x, y)) return { x, y };
  }
  return null;
}

export function canReachInClearedRoom(s: YadcState, r: Room, sx: number, sy: number, gx: number, gy: number): boolean {
  const q: [number, number][] = [[sx, sy]];
  const seen = new Set([sy * GRID + sx]);
  while (q.length) {
    const [x, y] = q.shift()!;
    if (x === gx && y === gy) return true;
    for (const [dx, dy] of DIRS4) {
      const nx = x + dx;
      const ny = y + dy;
      const k = ny * GRID + nx;
      if (seen.has(k) || !isWalkableForPlayer(s, r, nx, ny)) continue;
      seen.add(k);
      q.push([nx, ny]);
    }
  }
  return false;
}

export function emberFrequency(lvl: number): number {
  return lvl >= 3 ? 2 : 3;
}

export function maxShieldCap(s: YadcState): number {
  const m = s.player.gear.meaty;
  return m.id === 'juggernaut_belt' && m.lvl >= 3 ? 6 : 5;
}

// ===== Dungeon generator =====

function mkEnemy(type: Exclude<EnemyType, 'boss'>, x: number, y: number, hpBonus = 0): Omit<Enemy, 'uid'> {
  const hp = ENEMY_HP[type] + hpBonus;
  return {
    type, x, y, hp, maxHp: hp,
    dir: type === 'shield' ? { x: 0, y: 1 } : null,
    stunned: 0, frozen: 0, exposed: 0, lit: 0, charging: null, chargeCd: 0, dead: false, wasFrozen: false,
  };
}

interface RoomOpts {
  doors?: Partial<Record<Dir, DoorSpec>>;
  enemies?: Omit<Enemy, 'uid'>[];
  drops?: Omit<Drop, 'uid' | 'done'>[];
  secret?: boolean;
  isBoss?: boolean;
  hint?: string;
}

function mkRoom(id: string, gx: number, gy: number, name: string, rows: readonly string[], o: RoomOpts = {}): Room {
  return {
    id, gx, gy, name,
    tiles: toTiles(rows),
    doors: o.doors ?? {},
    enemies: (o.enemies ?? []).map((e, i) => ({ ...e, uid: `${id}_e${i}` })),
    drops: (o.drops ?? []).map((d, i) => ({ ...d, uid: `${id}_d${i}`, done: false })),
    visited: false,
    cleared: false,
    secret: !!o.secret,
    isBoss: !!o.isBoss,
    gateOpen: false,
    hint: o.hint ?? '',
    under: {},
    snap: null,
  };
}

/** Par turns per tier, from bot playtests of the prototype (about the 25th percentile of full runs). */
export const PAR_TURNS: Record<YadcTier, number> = { easy: 30, medium: 40, hard: 54 };

export function generateDungeon(seed: string, tier: YadcTier): YadcState {
  const rng = mulberry32(hashSeed(`${seed}::${tier}`));
  const shuffle = <T>(arr: readonly T[]): T[] => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const biome = BIOMES[Math.floor(rng() * BIOMES.length)];
  const rareDeck = shuffle(RARE_POOL);
  const legDeck = shuffle(LEG_POOL);
  let rIdx = 0;
  let lIdx = 0;
  const nextRare = () => rareDeck[rIdx++ % rareDeck.length];
  const nextLeg = () => legDeck[lIdx++ % legDeck.length];
  const combatPool = shuffle(COMBAT_TEMPLATES);
  let cIdx = 0;
  const nextCombat = () => combatPool[cIdx++ % combatPool.length];
  const keyTpl = KEY_TEMPLATES[Math.floor(rng() * KEY_TEMPLATES.length)];

  // Start (1,2) -> Crossroads (1,1) -> Boss (1,0, locked). The key wing and the secret vault
  // swap sides per seed.
  const flipWE = rng() < 0.5;
  const keyDir: Dir = flipWE ? 'E' : 'W';
  const keyOpp: Dir = flipWE ? 'W' : 'E';
  const secDir: Dir = flipWE ? 'W' : 'E';
  const secOpp: Dir = flipWE ? 'E' : 'W';
  const keyGx = flipWE ? 2 : 0;
  const secGx = flipWE ? 0 : 2;
  const startExtra = tier !== 'easy';
  const hardExtra = tier === 'hard';
  const rooms: Record<string, Room> = {};

  rooms.start = mkRoom('start', 1, 2, `${biome.name} Entry`,
    ['#######', '#..X..#', '#..I..#', '#..P..#', '#.....#', '#.....#', '#######'], {
      doors: {
        N: { to: 'hub' },
        ...(startExtra ? { [secDir]: { to: 'wing_a' } } : {}),
        ...(hardExtra ? { [keyDir]: { to: 'wing_b' } } : {}),
      },
      enemies: [mkEnemy('imp', 2, 1), mkEnemy('imp', 4, 1), mkEnemy('boar', 3, 2)],
      drops: [{ kind: 'chest', x: flipWE ? 1 : 5, y: 1, itemId: nextRare() }],
      hint: 'Throw the Barrel into the pack, or push the Charger into its friends. Grab the glowing chest.',
    });

  const hubRows = ['#######', '#P...P#', '#..I..#', '#.....#', '#..O..#', '#.....#', '#######'].map((r) => r.split(''));
  // A barrel next to the cracked wall, so the secret can always be opened.
  const barrelX = secDir === 'E' ? 5 : 1;
  hubRows[2][barrelX] = 'X';
  hubRows[2][3] = 'X';
  rooms.hub = mkRoom('hub', 1, 1, 'Shattered Crossroads', hubRows.map((r) => r.join('')), {
    doors: {
      S: { to: 'start' },
      [keyDir]: { to: 'key_room' },
      [secDir]: { to: 'secret_vault', cracked: true },
      N: { to: 'boss', locked: true },
    },
    enemies: [
      mkEnemy('cactus', secDir === 'E' ? 2 : 4, 2),
      mkEnemy('shaman', secDir === 'E' ? 4 : 2, 2),
      mkEnemy('imp', barrelX, 4),
      ...(tier === 'hard' ? [mkEnemy('boar', secDir === 'E' ? 1 : 5, 3, 1)] : []),
    ],
    drops: [{ kind: 'heart', x: secDir === 'E' ? 1 : 5, y: 5 }],
    hint: `Spot the cracked ${secDir === 'E' ? 'east' : 'west'} wall. Throw a Barrel at it to open a secret room.`,
  });

  // Mirror the key room when it sits on the east, so its entrance stays clear.
  const mirrorKey = keyDir === 'E';
  const kRows = keyTpl.rows.map((row) => (mirrorKey ? row.split('').reverse().join('') : row));
  const mx = (x: number) => (mirrorKey ? GRID - 1 - x : x);
  rooms.key_room = mkRoom('key_room', keyGx, 1, keyTpl.name, kRows, {
    doors: { [keyOpp]: { to: 'hub' } },
    enemies: keyTpl.spawns.slice(0, tier === 'easy' ? 3 : 4)
      .map(([sx, sy, st]) => mkEnemy(st, mx(sx), sy, tier === 'hard' ? 1 : 0)),
    drops: [
      { kind: 'key', x: mx(keyTpl.keyPos[0]), y: keyTpl.keyPos[1] },
      { kind: 'chest', x: mx(keyTpl.chestPos[0]), y: keyTpl.chestPos[1], itemId: nextRare() },
    ],
    hint: keyTpl.hint,
  });

  rooms.secret_vault = mkRoom('secret_vault', secGx, 1, 'Hidden Relic Vault',
    ['#######', '#P...P#', '#..X..#', '#..I..#', '#.....#', '#P...P#', '#######'], {
      secret: true,
      doors: { [secOpp]: { to: 'hub' } },
      enemies: [mkEnemy('imp', 3, 1), mkEnemy('imp', 3, 4)],
      drops: [
        { kind: 'chest', x: secDir === 'E' ? 5 : 1, y: 3, itemId: nextLeg(), legendary: true },
        { kind: 'heart', x: 3, y: 5 },
      ],
      hint: 'Secret vault! A Legendary relic is waiting.',
    });

  if (startExtra) {
    const tplA = nextCombat();
    const wingRows = tplA.rows.map((r) => r.split(''));
    wingRows[3][secDir === 'E' ? 1 : 5] = '.';
    const exPos = secDir === 'E' ? 5 : 1;
    wingRows[5][exPos] = '.';
    wingRows[1][exPos] = '.';
    rooms.wing_a = mkRoom('wing_a', secGx, 2, tplA.name, wingRows.map((r) => r.join('')), {
      doors: {
        [secOpp]: { to: 'start' },
        ...(tier === 'hard' ? { S: { to: 'secret_2', cracked: true } } : {}),
      },
      enemies: tplA.spawns.slice(0, tier === 'hard' ? 4 : 3).map(([sx, sy, st]) => mkEnemy(st, sx, sy)),
      drops: [
        { kind: 'chest', x: exPos, y: 1, itemId: nextRare() },
        { kind: 'shrine', x: exPos, y: 5, itemId: nextLeg() },
      ],
      hint: `${tplA.hint} A Cursed Shrine offers a Legendary for 3 HP.`,
    });
    if (tier === 'hard') {
      rooms.wing_a.tiles[5][3] = 'X';
      rooms.secret_2 = mkRoom('secret_2', secGx, 3, 'Deep Relic Alcove',
        ['#######', '#.....#', '#.P.P.#', '#..X..#', '#.....#', '#.....#', '#######'], {
          secret: true,
          doors: { N: { to: 'wing_a' } },
          enemies: [mkEnemy('shield', 3, 4, 1), mkEnemy('imp', 2, 4), mkEnemy('imp', 4, 4)],
          drops: [{ kind: 'chest', x: 3, y: 5, itemId: nextLeg(), legendary: true }],
          hint: 'A second secret! Another Legendary, or a level 3 upgrade.',
        });
    }
  }

  if (hardExtra) {
    const tplB = nextCombat();
    const bRows = tplB.rows.map((r) => r.split(''));
    bRows[3][keyDir === 'E' ? 1 : 5] = '.';
    const chX = keyDir === 'E' ? 5 : 1;
    bRows[5][chX] = '.';
    rooms.wing_b = mkRoom('wing_b', keyGx, 2, `Elite ${tplB.name}`, bRows.map((r) => r.join('')), {
      doors: { [keyOpp]: { to: 'start' } },
      enemies: tplB.spawns.map(([sx, sy, st]) => mkEnemy(st, sx, sy, 1)),
      drops: [
        { kind: 'chest', x: chX, y: 5, itemId: nextRare() },
        { kind: 'heart', x: chX, y: 1 },
      ],
      hint: `Elite wing: ${tplB.hint}`,
    });
  }

  const bossHp = tier === 'easy' ? 16 : tier === 'medium' ? 23 : 30;
  const bossRows = biome.id === 'crypt'
    ? ['#######', '#.....#', '#I.X.I#', '#..I..#', '#P...P#', '#.....#', '#######']
    : biome.id === 'hollow'
      ? ['#######', '#.....#', '#.X.X.#', '#..O..#', '#P...P#', '#.....#', '#######']
      : ['#######', '#.....#', '#.X.X.#', '#.....#', '#P...P#', '#.....#', '#######'];
  rooms.boss = mkRoom('boss', 1, 0, `${biome.bossName}’s Lair`, bossRows, {
    isBoss: true,
    doors: { S: { to: 'hub' } },
    enemies: [
      { ...mkEnemy('imp', 3, 1), type: 'boss', hp: bossHp, maxHp: bossHp, chargeCd: 1 },
      mkEnemy('imp', 1, 2),
      mkEnemy('imp', 5, 2),
      ...(tier !== 'easy' ? [mkEnemy('shaman', 3, 2)] : []),
    ],
    hint: `Boss: ${biome.bossName}. Bait its charges into walls, boulders or barrels to stun it for double damage.`,
  });

  for (const r of Object.values(rooms)) {
    for (const dir of Object.keys(DOOR_TILE) as Dir[]) {
      const d = r.doors[dir];
      if (!d) continue;
      const [dx, dy, ix, iy] = DOOR_TILE[dir];
      r.tiles[dy][dx] = d.cracked ? 'C' : d.locked ? 'L' : 'D';
      if (r.tiles[iy][ix] === '#' || r.tiles[iy][ix] === 'P') r.tiles[iy][ix] = '.';
    }
    for (const e of r.enemies) {
      const t = r.tiles[e.y][e.x];
      if (t === '#' || t === 'P' || t === 'X' || t === 'O') r.tiles[e.y][e.x] = '.';
    }
  }

  // A drop must sit on floor the player can reach from a door (gates count as open, since every
  // gate has a switch). Templates and mirroring can otherwise put one on a pit or behind a wall.
  for (const r of Object.values(rooms)) {
    const ok = (x: number, y: number) => {
      const t = r.tiles[y]?.[x];
      return t === '.' || t === 'I' || t === 'S';
    };
    const reach = new Set<number>();
    const q: [number, number][] = [];
    for (const [x, y] of [[3, 1], [3, 5], [1, 3], [5, 3]] as const) {
      if (ok(x, y) || r.tiles[y][x] === 'G') {
        reach.add(y * GRID + x);
        q.push([x, y]);
      }
    }
    while (q.length) {
      const [x, y] = q.shift()!;
      for (const [dx, dy] of DIRS4) {
        const nx = x + dx;
        const ny = y + dy;
        const k = ny * GRID + nx;
        if (reach.has(k) || !(ok(nx, ny) || r.tiles[ny]?.[nx] === 'G')) continue;
        reach.add(k);
        q.push([nx, ny]);
      }
    }
    for (const d of r.drops) {
      if (reach.has(d.y * GRID + d.x) && ok(d.x, d.y)) continue;
      let best: { x: number; y: number; dist: number } | null = null;
      for (const k of reach) {
        const x = k % GRID;
        const y = Math.floor(k / GRID);
        if (!ok(x, y) || r.drops.some((o) => o !== d && o.x === x && o.y === y) || r.enemies.some((e) => e.x === x && e.y === y)) continue;
        const dist = Math.abs(x - d.x) + Math.abs(y - d.y);
        if (!best || dist < best.dist) best = { x, y, dist };
      }
      if (best) {
        d.x = best.x;
        d.y = best.y;
      }
    }
  }

  const s: YadcState = {
    seed, tier, biome: biome.id, parTurns: PAR_TURNS[tier], rooms, roomId: 'start',
    player: {
      x: 3, y: 5, hp: START_HP, maxHp: START_HP, shield: 1, keys: 0, atkCount: 0,
      gear: {
        stabby: { id: 'shortsword', lvl: 1 },
        splashy: { id: 'ember_pebble', lvl: 1 },
        meaty: { id: 'buckler', lvl: 1 },
      },
    },
    carrying: null,
    turns: 0,
    secretsFound: 0,
    totalSecrets: Object.values(rooms).filter((r) => r.secret).length,
    chestsOpened: 0,
    totalChests: Object.values(rooms).reduce((a, r) => a + r.drops.filter((d) => d.kind === 'chest').length, 0),
    maxDomino: 0,
    damageTaken: 0,
    knockouts: 0,
    pending: null,
    won: false,
  };
  const sim = new Sim(s);
  sim.applyRoomStartEffects(rooms.start, true);
  rooms.start.visited = true;
  sim.updateIntent(rooms.start);
  return s;
}

// ===== Rules =====

class Sim {
  readonly s: YadcState;
  readonly events: YadcEvent[] = [];
  readonly log: string[] = [];
  toast: string | null = null;
  private dmgSrc = 'You';
  private turnDomino = 0;
  private guarding = false;
  private pendingReset = false;

  constructor(s: YadcState) {
    this.s = s;
  }

  get p() {
    return this.s.player;
  }

  room(): Room {
    return this.s.rooms[this.s.roomId];
  }

  // --- effects ---
  float(x: number, y: number, text: string, tone: FxTone = 'info') {
    this.events.push({ k: 'float', x, y, text, tone });
  }
  burst(x: number, y: number, color: string, n = 12) {
    this.events.push({ k: 'burst', x, y, color, n });
  }
  beam(x1: number, y1: number, x2: number, y2: number, color = '#38bdf8') {
    this.events.push({ k: 'beam', x1, y1, x2, y2, color });
  }
  flash(x: number, y: number, color = 'rgba(251,146,60,0.65)') {
    this.events.push({ k: 'flash', x, y, color });
  }
  shake(n: number) {
    this.events.push({ k: 'shake', n });
  }
  sfx(cue: YadcSfx) {
    this.events.push({ k: 'sfx', cue });
  }
  relicProc(slot: Slot) {
    this.events.push({ k: 'relic', slot });
    this.float(this.p.x, this.p.y, ITEMS[this.p.gear[slot].id].name, slot === 'meaty' ? 'shield' : 'gold');
  }
  logEv(msg: string) {
    this.log.push(msg);
  }
  private fxCount() {
    return this.events.length;
  }

  bumpDomino() {
    this.turnDomino++;
    if (this.turnDomino > this.s.maxDomino) this.s.maxDomino = this.turnDomino;
  }

  healPlayer(amt: number) {
    const p = this.p;
    const before = p.hp;
    const raw = p.hp + amt;
    p.hp = Math.min(p.maxHp, raw);
    const overflow = raw - p.maxHp;
    if (p.hp > before) this.float(p.x, p.y, `+${p.hp - before} HP`, 'heal');
    if (overflow > 0 && p.gear.meaty.id === 'vamp_fang' && p.gear.meaty.lvl >= 3) {
      p.shield = Math.min(6, p.shield + overflow);
      this.float(p.x, p.y, `+${overflow} SH`, 'shield');
    }
  }

  addShield(n = 1) {
    this.p.shield = Math.min(maxShieldCap(this.s), this.p.shield + n);
  }

  // --- room lifecycle ---
  snapRoom(r: Room) {
    if (r.snap) return;
    r.snap = clone({
      enemies: r.enemies,
      tiles: r.tiles,
      gateOpen: r.gateOpen,
      under: r.under,
      entry: { x: this.p.x, y: this.p.y, shield: this.p.shield, atkCount: this.p.atkCount },
    });
  }

  resetRoom(r: Room) {
    const snap = clone(r.snap!);
    r.enemies = snap.enemies;
    r.tiles = snap.tiles;
    r.gateOpen = snap.gateOpen;
    r.under = snap.under;
    this.p.x = snap.entry.x;
    this.p.y = snap.entry.y;
    // Back exactly as you were at the door, so the same moves give the same results.
    this.p.shield = snap.entry.shield;
    this.p.atkCount = snap.entry.atkCount;
    this.s.carrying = null;
    this.float(this.p.x, this.p.y, `KNOCKED OUT  -${KO_PENALTY}`, 'hurt');
    this.updateIntent(r);
  }

  applyRoomStartEffects(r: Room, first = false) {
    const p = this.p;
    if (r.isBoss && !r.visited) {
      // Catch your breath at the boss door: full heal on Easy, +6 on Medium, +3 on Hard.
      const rest = this.s.tier === 'easy' ? p.maxHp : this.s.tier === 'medium' ? 6 : 3;
      const before = p.hp;
      p.hp = Math.min(p.maxHp, p.hp + rest);
      if (p.hp > before) {
        this.float(p.x, p.y, `RESTED +${p.hp - before}`, 'heal');
        this.logEv(`You caught your breath at the boss door: +${p.hp - before} HP`);
      }
    }
    const m = p.gear.meaty;
    let startShield = 0;
    if (m.id === 'buckler') startShield = m.lvl;
    if (m.id === 'aegis_echo') startShield = 2 + m.lvl;
    if (startShield > p.shield) {
      p.shield = startShield;
      if (!first) this.relicProc('meaty');
    }
    if (!first && r.secret && !r.visited) {
      this.s.secretsFound++;
      this.sfx('secret');
      this.float(p.x, p.y, 'SECRET FOUND!', 'gold');
    }
    this.snapRoom(r);
    r.visited = true;
  }

  // --- terrain ---
  tryCrackWall(r: Room, x: number, y: number): boolean {
    if (tileAt(r, x, y) !== 'C') return false;
    r.tiles[y][x] = 'D';
    for (const dir of Object.keys(DOOR_TILE) as Dir[]) {
      const d = r.doors[dir];
      const [dx, dy] = DOOR_TILE[dir];
      if (d && dx === x && dy === y) d.cracked = false;
    }
    this.sfx('secret');
    this.shake(11);
    this.burst(x, y, '#fbbf24', 24);
    this.float(x, y, 'SECRET OPEN!', 'gold');
    this.toast = 'You blasted open a cracked wall. Step through to find the secret room.';
    return true;
  }

  openRoomSwitch(r: Room) {
    if (r.gateOpen) return;
    r.gateOpen = true;
    this.sfx('door');
    this.float(3, 2, 'GATE OPEN!', 'heal');
    this.toast = 'Switch pressed: the gate is open.';
    const m = this.p.gear.meaty;
    if (m.id === 'juggernaut_belt') {
      for (const e of r.enemies.filter((en) => en.hp > 0)) this.damageEnemy(r, e, 2 + (m.lvl - 1), { bypassShield: true });
    }
  }

  vampHeal(withShield: boolean) {
    if (this.p.gear.meaty.id !== 'vamp_fang') return;
    this.healPlayer(2);
    if (withShield) this.addShield();
  }

  /** Returns true when the push did anything: moved, crushed, bridged or blew something up. */
  pushBoulder(r: Room, bx: number, by: number, dx: number, dy: number): boolean {
    let cx = bx;
    let cy = by;
    let moved = false;
    let acted = false;
    for (;;) {
      const nx = cx + dx;
      const ny = cy + dy;
      const t = tileAt(r, nx, ny);
      const hit = enemyAt(r, nx, ny);
      if (hit) {
        this.bumpDomino();
        hit.stunned = 1;
        this.float(nx, ny, 'CRUSHED! +3', 'gold');
        this.damageEnemy(r, hit, 3, { bypassShield: true });
        this.vampHeal(true);
        // The prototype treated a crush as "didn't move" and gave it away free, with no enemy turn.
        acted = true;
        break;
      }
      if (t === 'P') {
        // The boulder fills the pit and becomes a bridge.
        if (r.tiles[cy][cx] === 'O') r.tiles[cy][cx] = r.under[cy * GRID + cx] ?? '.';
        r.tiles[ny][nx] = '.';
        this.sfx('bridge');
        this.burst(nx, ny, '#94a3b8', 14);
        this.float(nx, ny, 'BRIDGE!', 'info');
        this.toast = 'You pushed a Boulder into the Pit and made a bridge.';
        return true;
      }
      if (t === 'X') {
        r.tiles[ny][nx] = '.';
        this.bumpDomino();
        this.explode3x3(r, nx, ny, BARREL_DMG, 'barrel');
        acted = true;
        break;
      }
      if (t === 'C') {
        if (moved) this.tryCrackWall(r, nx, ny);
        break;
      }
      if (t === '#' || t === 'D' || t === 'L' || t === 'O' || (t === 'G' && !r.gateOpen)) break;
      const under = r.under[cy * GRID + cx] ?? '.';
      r.tiles[cy][cx] = under;
      delete r.under[cy * GRID + cx];
      r.under[ny * GRID + nx] = t === 'I' ? 'I' : t === 'S' ? 'S' : '.';
      r.tiles[ny][nx] = 'O';
      cx = nx;
      cy = ny;
      moved = true;
      this.sfx('shove');
      if (t === 'S') this.openRoomSwitch(r);
      if (t !== 'I') break; // only ice keeps it sliding
      this.sfx('ice');
    }
    return moved || acted;
  }

  explode3x3(r: Room, cx: number, cy: number, dmg: number, source: 'barrel' | 'fuse' | 'corpse' | 'solar' | 'slam' | 'blast' = 'blast') {
    const prevSrc = this.dmgSrc;
    this.dmgSrc = { barrel: 'Barrel', fuse: 'Fuse bomb', corpse: 'Corpse Popper', solar: 'Solar Nova', slam: 'Shockwave', blast: 'Blast' }[source];
    this.sfx('boom');
    this.shake(11);
    this.burst(cx, cy, '#f97316', 20);
    this.burst(cx, cy, '#facc15', 10);
    const chained: [number, number][] = [];
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const tx = cx + dx;
        const ty = cy + dy;
        if (tx < 0 || ty < 0 || tx >= GRID || ty >= GRID) continue;
        this.flash(tx, ty, 'rgba(249,115,22,0.72)');
        if (tileAt(r, tx, ty) === 'C') this.tryCrackWall(r, tx, ty);
        if (tileAt(r, tx, ty) === 'X') {
          r.tiles[ty][tx] = '.';
          chained.push([tx, ty]);
        }
        const e = enemyAt(r, tx, ty);
        if (e) {
          this.bumpDomino();
          this.damageEnemy(r, e, dmg, { bypassShield: true });
        }
      }
    }
    const p = this.p;
    if ((source === 'barrel' || source === 'fuse') && Math.abs(p.x - cx) <= 1 && Math.abs(p.y - cy) <= 1 && !this.s.won) {
      this.hurtPlayer(r, BLAST_SELF, source === 'barrel' ? 'Barrel blast' : 'Fuse bomb');
    }
    if (p.gear.meaty.id === 'vamp_fang' && source === 'barrel') this.healPlayer(2);
    if (source === 'corpse' && p.gear.splashy.id === 'corpse_popper' && p.gear.splashy.lvl >= 3) this.healPlayer(1);
    for (const [bx, by] of chained) {
      this.bumpDomino();
      this.float(bx, by, 'CHAIN BOOM!', 'fuse');
      this.explode3x3(r, bx, by, BARREL_DMG, 'barrel');
    }
    this.dmgSrc = prevSrc;
  }

  triggerSplashy(r: Room, ox: number, oy: number, kind: 'attack' | 'kill' | 'aegis', hitEnemy: Enemy | null = null) {
    const prev = this.dmgSrc;
    const before = this.fxCount();
    this.dmgSrc = ITEMS[this.p.gear.splashy.id].name;
    this.triggerSplashyInner(r, ox, oy, kind, hitEnemy);
    this.dmgSrc = prev;
    if (this.fxCount() > before) this.relicProc('splashy');
  }

  private triggerSplashyInner(r: Room, ox: number, oy: number, kind: 'attack' | 'kill' | 'aegis', hitEnemy: Enemy | null) {
    const sp = this.p.gear.splashy;
    const bonus = sp.lvl - 1;
    const l3 = sp.lvl >= 3;
    if (sp.id === 'ember_pebble' && kind === 'attack') {
      if (this.p.atkCount % emberFrequency(sp.lvl) !== 0) return;
      this.sfx('boom');
      for (const [dx, dy] of DIRS4) {
        const tx = ox + dx;
        const ty = oy + dy;
        this.flash(tx, ty, 'rgba(251,146,60,0.55)');
        if (l3 && tileAt(r, tx, ty) === 'C') this.tryCrackWall(r, tx, ty);
        if (tileAt(r, tx, ty) === 'X') {
          r.tiles[ty][tx] = '.';
          this.explode3x3(r, tx, ty, BARREL_DMG, 'barrel');
        }
        const e = enemyAt(r, tx, ty);
        if (e) {
          this.bumpDomino();
          this.damageEnemy(r, e, 2 + bonus, { bypassShield: true });
        }
      }
    } else if (sp.id === 'stormcoil' && (kind === 'attack' || kind === 'aegis')) {
      const max = l3 ? 99 : 2 + bonus;
      const targets = r.enemies
        .filter((e) => e.hp > 0 && e !== hitEnemy)
        .sort((a, b) => Math.abs(a.x - ox) + Math.abs(a.y - oy) - (Math.abs(b.x - ox) + Math.abs(b.y - oy)))
        .slice(0, max);
      let px = ox;
      let py = oy;
      for (const t of targets) {
        this.sfx('zap');
        this.beam(px, py, t.x, t.y, '#38bdf8');
        px = t.x;
        py = t.y;
        this.bumpDomino();
        this.damageEnemy(r, t, 2 + bonus, { bypassShield: true });
      }
    } else if (sp.id === 'corpse_popper' && (kind === 'kill' || kind === 'aegis')) {
      this.float(ox, oy, 'CORPSE POP!', 'fuse');
      this.explode3x3(r, ox, oy, 3 + bonus, 'corpse');
    } else if (sp.id === 'frost_prism') {
      if (kind === 'attack' && hitEnemy && hitEnemy.hp > 0) {
        hitEnemy.frozen = 1;
        this.float(hitEnemy.x, hitEnemy.y, 'FROZEN', 'ice');
      } else if ((kind === 'kill' && hitEnemy && hitEnemy.wasFrozen) || kind === 'aegis') {
        this.sfx('ice');
        this.float(ox, oy, 'SHATTER!', 'ice');
        for (const [dx, dy] of DIRS4) {
          for (let step = 1; step < GRID; step++) {
            const tx = ox + dx * step;
            const ty = oy + dy * step;
            const t = tileAt(r, tx, ty);
            if (t === '#' || t === 'L' || t === 'G') break;
            this.beam(ox, oy, tx, ty, '#7dd3fc');
            if (t === 'C') {
              this.tryCrackWall(r, tx, ty);
              break;
            }
            if (t === 'X') {
              r.tiles[ty][tx] = '.';
              this.explode3x3(r, tx, ty, BARREL_DMG, 'barrel');
              break;
            }
            const e = enemyAt(r, tx, ty);
            if (e) {
              this.bumpDomino();
              this.damageEnemy(r, e, 3 + bonus, { bypassShield: true });
              if (l3 && e.hp > 0) e.frozen = 1;
            }
          }
        }
      }
    } else if (sp.id === 'solar_crown') {
      if (kind === 'attack' && l3) {
        for (const t of r.enemies.filter((e) => e.hp > 0 && e !== hitEnemy).slice(0, 2)) {
          this.sfx('zap');
          this.beam(ox, oy, t.x, t.y, '#facc15');
          this.bumpDomino();
          this.damageEnemy(r, t, 3, { bypassShield: true });
        }
      } else if (kind === 'kill' || kind === 'aegis') {
        for (const t of r.enemies.filter((e) => e.hp > 0).slice(0, 2 + bonus)) {
          this.sfx('zap');
          this.beam(ox, oy, t.x, t.y, '#facc15');
          this.bumpDomino();
          this.damageEnemy(r, t, 3 + bonus, { bypassShield: true });
        }
        this.explode3x3(r, ox, oy, 3 + bonus, 'solar');
      }
    }
  }

  knockbackEnemy(r: Room, e: Enemy, dx: number, dy: number, dist: number) {
    if (e.hp <= 0) return;
    this.sfx('shove');
    const stab = this.p.gear.stabby;
    const hammerL3 = stab.id === 'ram_hammer' && stab.lvl >= 3;
    let left = dist;
    while (left > 0 && e.hp > 0) {
      const nx = e.x + dx;
      const ny = e.y + dy;
      const t = tileAt(r, nx, ny);
      if (t === 'P' && e.type !== 'boss') {
        e.x = nx;
        e.y = ny;
        this.sfx('pit');
        this.burst(nx, ny, '#a855f7', 16);
        this.float(nx, ny, 'PIT KILL!', 'pit');
        this.bumpDomino();
        this.vampHeal(true);
        this.killEnemy(r, e, true);
        return;
      }
      if (t === 'X') {
        r.tiles[ny][nx] = '.';
        e.x = nx;
        e.y = ny;
        this.bumpDomino();
        this.explode3x3(r, nx, ny, BARREL_DMG, 'barrel');
        return;
      }
      const other = enemyAt(r, nx, ny);
      if (other) {
        this.bumpDomino();
        this.float(nx, ny, 'CRASH! +2', 'gold');
        const ps = this.dmgSrc;
        this.dmgSrc = 'Slam';
        this.damageEnemy(r, e, 2, { bypassShield: true });
        this.damageEnemy(r, other, 2, { bypassShield: true });
        this.dmgSrc = ps;
        if (e.hp > 0) e.stunned = 1;
        if (hammerL3) this.explode3x3(r, nx, ny, 2, 'slam');
        this.vampHeal(false);
        return;
      }
      if (t === 'C') {
        this.tryCrackWall(r, nx, ny);
        this.bumpDomino();
        const ps = this.dmgSrc;
        this.dmgSrc = 'Slam';
        this.damageEnemy(r, e, 2, { bypassShield: true });
        this.dmgSrc = ps;
        if (e.hp > 0) e.stunned = 1;
        return;
      }
      if (t === '#' || t === 'D' || t === 'L' || t === 'O' || t === 'P' || (t === 'G' && !r.gateOpen)) {
        this.bumpDomino();
        this.shake(7);
        this.float(e.x, e.y, 'WALL SLAM! +2', 'gold');
        const ps = this.dmgSrc;
        this.dmgSrc = 'Wall slam';
        this.damageEnemy(r, e, 2, { bypassShield: true });
        this.dmgSrc = ps;
        if (e.hp > 0) e.stunned = 1;
        if (hammerL3) this.explode3x3(r, e.x, e.y, 2, 'slam');
        this.vampHeal(true);
        return;
      }
      e.x = nx;
      e.y = ny;
      if (t === 'S') this.openRoomSwitch(r);
      if (t === 'I') {
        // Ice: keeps gliding without spending a step.
        this.sfx('ice');
        continue;
      }
      left--;
    }
  }

  damageEnemy(r: Room, e: Enemy, dmg: number, opts: { bypassShield?: boolean; fromX?: number; fromY?: number } = {}) {
    if (e.hp <= 0) return;
    if (e.type === 'shield' && !opts.bypassShield && !e.stunned && !e.frozen && !e.exposed && opts.fromX !== undefined && e.dir) {
      const ix = Math.sign(opts.fromX - e.x);
      const iy = Math.sign((opts.fromY ?? e.y) - e.y);
      if (ix === e.dir.x && iy === e.dir.y) {
        this.sfx('shove');
        this.float(e.x, e.y, 'BLOCKED', 'shield');
        this.logEv(`${enemyName(this.s, e)} blocked ${this.dmgSrc === 'You' ? 'your hit' : this.dmgSrc.replace(/^Your /, 'your ')} from the front`);
        e.exposed = 2; // the bash knocks its shield aside until after its next turn
        this.toast = 'Shield bashed aside! Hit the Knight again next turn, or flank it.';
        return;
      }
    }
    const mult = e.stunned ? 2 : 1;
    const total = dmg * mult;
    e.hp -= total;
    this.events.push({ k: 'hurt', uid: e.uid });
    this.sfx('hit');
    this.shake(mult > 1 ? 8 : 4);
    this.burst(e.x, e.y, mult > 1 ? '#facc15' : '#fb7185', 8);
    this.float(e.x, e.y, mult > 1 ? `-${total} CRIT!` : `-${total}`, mult > 1 ? 'crit' : 'hit');
    this.logEv(`${this.dmgSrc} hit ${enemyName(this.s, e)} for ${total}${mult > 1 ? ' (stunned, 2x)' : ''}${e.hp <= 0 ? ', killed' : ''}`);
    if (e.hp <= 0) this.killEnemy(r, e, false);
  }

  killEnemy(r: Room, e: Enemy, fromPit: boolean) {
    if (e.dead) return;
    e.dead = true;
    e.hp = 0;
    e.wasFrozen = !!e.frozen;
    if (fromPit) this.logEv(`${enemyName(this.s, e)} fell into a pit`);
    if (this.p.gear.meaty.id === 'juggernaut_belt') {
      this.addShield();
      this.relicProc('meaty');
    }
    if (e.lit && !fromPit) {
      this.float(e.x, e.y, 'FUSE POP!', 'fuse');
      this.explode3x3(r, e.x, e.y, BARREL_DMG, 'fuse');
    }
    if (!fromPit) this.triggerSplashy(r, e.x, e.y, 'kill', e);
    if (e.type === 'boss') {
      this.sfx('win');
      this.s.won = true;
    }
  }

  hurtPlayer(r: Room, dmg: number, src = 'An enemy') {
    const p = this.p;
    let rem = dmg;
    let blocked = false;
    let absorb = 0;
    let guarded = 0;
    if (p.shield > 0) {
      absorb = Math.min(p.shield, rem);
      p.shield -= absorb;
      rem -= absorb;
      blocked = true;
      this.float(p.x, p.y, 'BLOCKED', 'shield');
    }
    if (this.guarding && rem > 0) {
      guarded = 1;
      rem -= 1;
      this.float(p.x, p.y, 'GUARDED', 'shield');
    }
    const parts = [absorb ? `shield soaked ${absorb}` : '', guarded ? 'guard blocked 1' : ''].filter(Boolean).join(', ');
    this.logEv(`${src} hit you for ${dmg}${parts ? ` (${parts})` : ''}${rem > 0 ? `: -${rem} HP` : ': no damage'}`);
    if (rem > 0) {
      p.hp -= rem;
      this.s.damageTaken += rem;
      this.events.push({ k: 'hurt', uid: 'player' });
      this.sfx('hurt');
      this.shake(9);
      this.burst(p.x, p.y, '#ef4444', 12);
      this.float(p.x, p.y, `-${rem} HP`, 'hurt');
    }
    const m = p.gear.meaty;
    if (m.id === 'spiked_bulwark') {
      this.relicProc('meaty');
      const prev = this.dmgSrc;
      this.dmgSrc = 'Spiked Bulwark';
      for (const [dx, dy] of DIRS4) {
        const adj = enemyAt(r, p.x + dx, p.y + dy);
        if (adj) this.knockbackEnemy(r, adj, dx, dy, m.lvl >= 3 ? 3 : 2);
      }
      this.dmgSrc = prev;
    } else if (blocked && m.id === 'aegis_echo') {
      this.relicProc('meaty');
      this.triggerSplashy(r, p.x, p.y, 'aegis', null);
      if (m.lvl >= 3) this.triggerSplashy(r, p.x, p.y, 'aegis', null);
    }
    if (p.hp <= 0) {
      // A knockout doesn't end the run: you get back up and pay in points.
      this.s.knockouts++;
      p.hp = p.maxHp;
      this.shake(14);
      this.sfx('hurt');
      this.pendingReset = true;
      this.logEv(`You were knocked out: the room resets and you're back at the door, -${KO_PENALTY.toLocaleString('en-US')} pts`);
    }
  }

  updateIntent(r: Room) {
    const p = this.p;
    for (const e of r.enemies) {
      if (e.hp <= 0 || e.stunned || e.frozen) continue;
      if ((e.type === 'boar' || e.type === 'boss') && !e.charging && (e.x === p.x || e.y === p.y)) {
        const dx = Math.sign(p.x - e.x);
        const dy = Math.sign(p.y - e.y);
        let blocked = false;
        for (let step = 1; step < GRID; step++) {
          const cx = e.x + dx * step;
          const cy = e.y + dy * step;
          if (cx === p.x && cy === p.y) break;
          const t = tileAt(r, cx, cy);
          if (t === '#' || t === 'P') {
            blocked = true;
            break;
          }
        }
        if (!blocked && (e.type === 'boar' || e.chargeCd <= 0)) e.charging = { x: dx, y: dy };
      }
    }
  }

  pathStep(r: Room, e: Enemy): [number, number] | null {
    const p = this.p;
    const key = (x: number, y: number) => y * GRID + x;
    const prev = new Map<number, number | null>([[key(e.x, e.y), null]]);
    const q: [number, number][] = [[e.x, e.y]];
    while (q.length) {
      const [x, y] = q.shift()!;
      if (Math.abs(x - p.x) + Math.abs(y - p.y) === 1) {
        let k = key(x, y);
        let step: number | null = null;
        while (prev.get(k) !== null) {
          step = k;
          k = prev.get(k)!;
        }
        return step === null ? null : [(step % GRID) - e.x, Math.floor(step / GRID) - e.y];
      }
      for (const [dx, dy] of DIRS4) {
        const nx = x + dx;
        const ny = y + dy;
        const k = key(nx, ny);
        if (prev.has(k) || isSolidForEnemy(this.s, r, nx, ny)) continue;
        prev.set(k, key(x, y));
        q.push([nx, ny]);
      }
    }
    return null;
  }

  resolveEnemyTurn(r: Room, playerMoved: boolean) {
    if (this.s.won) return;
    const p = this.p;
    for (const e of r.enemies.filter((en) => en.hp > 0)) {
      if (e.hp <= 0 || this.s.won || this.pendingReset) continue;
      if (e.exposed) e.exposed--;
      if (e.lit) {
        e.lit--;
        if (e.lit <= 0) {
          this.float(e.x, e.y, 'FUSE BOOM!', 'fuse');
          this.explode3x3(r, e.x, e.y, BARREL_DMG, 'fuse');
          if (e.hp <= 0) continue;
        }
      }
      if (e.stunned) {
        e.stunned--;
        continue;
      }
      if (e.frozen) {
        e.frozen--;
        continue;
      }
      if (e.charging) {
        const { x: dx, y: dy } = e.charging;
        e.charging = null;
        if (e.type === 'boss') e.chargeCd = 2;
        this.sfx('shove');
        for (let step = 0; step < GRID; step++) {
          const nx = e.x + dx;
          const ny = e.y + dy;
          const t = tileAt(r, nx, ny);
          if (nx === p.x && ny === p.y) {
            this.hurtPlayer(r, e.type === 'boss' ? 3 : 2, `${enemyName(this.s, e)}'s charge`);
            break;
          }
          if (t === 'X') {
            r.tiles[ny][nx] = '.';
            e.x = nx;
            e.y = ny;
            e.stunned = 1;
            this.bumpDomino();
            this.explode3x3(r, nx, ny, BARREL_DMG, 'barrel');
            break;
          }
          if (t === 'C') {
            this.tryCrackWall(r, nx, ny);
            e.stunned = 1;
            break;
          }
          const friend = enemyAt(r, nx, ny);
          if (friend) {
            this.bumpDomino();
            this.float(nx, ny, 'FRIENDLY HIT!', 'fuse');
            this.dmgSrc = `${enemyName(this.s, e)}'s charge`;
            this.damageEnemy(r, friend, 3, { bypassShield: true });
            this.dmgSrc = 'You';
            if (friend.hp <= 0) {
              e.x = nx;
              e.y = ny;
              continue;
            }
            e.stunned = 1;
            break;
          }
          if (t === 'P' && e.type !== 'boss') {
            e.x = nx;
            e.y = ny;
            this.sfx('pit');
            this.float(nx, ny, 'FELL IN!', 'pit');
            this.killEnemy(r, e, true);
            break;
          }
          if (t === '#' || t === 'D' || t === 'L' || t === 'O' || t === 'P' || (t === 'G' && !r.gateOpen)) {
            e.stunned = 1;
            this.shake(8);
            this.float(e.x, e.y, 'STUNNED (2x)!', 'crit');
            break;
          }
          e.x = nx;
          e.y = ny;
          if (t === 'S') this.openRoomSwitch(r);
        }
        continue;
      }
      if (e.type === 'cactus' && !playerMoved) continue;
      if (e.type === 'shaman') {
        const unlit = r.enemies.find((o) => o.hp > 0 && o !== e && !o.lit && o.type !== 'boss');
        if (unlit && Math.abs(e.x - p.x) + Math.abs(e.y - p.y) > 1) {
          unlit.lit = 2;
          this.beam(e.x, e.y, unlit.x, unlit.y, '#f472b6');
          this.logEv(`Shaman lit a fuse on ${enemyName(this.s, unlit)} (explodes in 2)`);
          this.float(unlit.x, unlit.y, 'LIT (2)', 'fuse');
          continue;
        }
      }
      if (e.type === 'boss' && e.chargeCd > 0) e.chargeCd--;
      if (Math.abs(e.x - p.x) + Math.abs(e.y - p.y) === 1) {
        this.hurtPlayer(r, enemyHitDamage(e), enemyName(this.s, e));
        continue;
      }
      const opts: [number, number][] = [];
      if (p.x > e.x) opts.push([1, 0]);
      if (p.x < e.x) opts.push([-1, 0]);
      if (p.y > e.y) opts.push([0, 1]);
      if (p.y < e.y) opts.push([0, -1]);
      if (Math.abs(p.y - e.y) > Math.abs(p.x - e.x)) opts.reverse();
      // Blocked straight ahead: follow the shortest path around the walls instead of standing still.
      if (!opts.some(([mx, my]) => !isSolidForEnemy(this.s, r, e.x + mx, e.y + my))) {
        const st = this.pathStep(r, e);
        if (st) opts.push(st);
      }
      for (const [mx, my] of opts) {
        if (!isSolidForEnemy(this.s, r, e.x + mx, e.y + my)) {
          e.x += mx;
          e.y += my;
          if (e.type === 'shield' && !e.exposed) e.dir = { x: mx, y: my };
          if (tileAt(r, e.x, e.y) === 'S') this.openRoomSwitch(r);
          break;
        }
      }
    }
    this.updateIntent(r);
  }

  /** Would a barrel on (bx,by) cut the player off from something they can reach now? */
  private reachCount(r: Room): number {
    const p = this.p;
    const q: [number, number][] = [[p.x, p.y]];
    const seen = new Set([p.y * GRID + p.x]);
    while (q.length) {
      const [x, y] = q.shift()!;
      for (const [dx, dy] of DIRS4) {
        const nx = x + dx;
        const ny = y + dy;
        const k = ny * GRID + nx;
        if (seen.has(k) || (!isWalkableForPlayer(this.s, r, nx, ny) && tileAt(r, nx, ny) !== 'G')) continue;
        seen.add(k);
        q.push([nx, ny]);
      }
    }
    return seen.size;
  }

  private blocksAnything(r: Room, bx: number, by: number): boolean {
    const before = this.reachCount(r);
    const t = r.tiles[by][bx];
    r.tiles[by][bx] = 'X';
    const after = this.reachCount(r);
    r.tiles[by][bx] = t;
    return after < before - 1;
  }

  finishTurn() {
    const r = this.room();
    const p = this.p;
    this.guarding = false;
    if (this.pendingReset) {
      this.pendingReset = false;
      this.resetRoom(r);
    }
    if (this.s.carrying && !r.cleared && isRoomClear(r)) {
      // The room just cleared: set the barrel back down so it isn't lost (where you found it if free).
      const o = this.s.carrying;
      const free = (x: number, y: number) =>
        r.tiles[y][x] === '.' && !(x === p.x && y === p.y) && !r.drops.some((d) => !d.done && d.x === x && d.y === y);
      let best: { x: number; y: number; d: number } | null = free(o.x, o.y) ? { x: o.x, y: o.y, d: -1 } : null;
      for (let y = 1; y < GRID - 1 && !(best && best.d < 0); y++) {
        for (let x = 1; x < GRID - 1; x++) {
          if (r.tiles[y][x] !== '.' || (x === p.x && y === p.y) || r.drops.some((d) => d.x === x && d.y === y)) continue;
          const d = Math.abs(x - p.x) + Math.abs(y - p.y);
          if ((!best || d < best.d) && !this.blocksAnything(r, x, y)) best = { x, y, d };
        }
      }
      if (best) r.tiles[best.y][best.x] = 'X';
      this.s.carrying = null;
    }
    if (!r.cleared && isRoomClear(r)) {
      r.cleared = true;
      if (!r.isBoss) {
        this.float(p.x, p.y, 'CLEAR!', 'heal');
        this.log.push('Room clear: moving here and fast travel are now free');
      }
    }
  }

  // --- player actions ---
  checkDrops(r: Room) {
    const p = this.p;
    for (const d of r.drops) {
      if (d.x !== p.x || d.y !== p.y || d.done) continue;
      if (d.kind === 'key') {
        d.done = true;
        p.keys++;
        this.sfx('loot');
        this.float(d.x, d.y, 'BOSS KEY!', 'gold');
        this.toast = 'Got the Boss Key! Once a room is clear, tap a room on the map to travel there.';
      } else if (d.kind === 'heart') {
        d.done = true;
        this.healPlayer(5);
        this.sfx('loot');
      } else if (d.kind === 'chest' && d.itemId) {
        d.done = true;
        this.s.chestsOpened++;
        this.sfx('loot');
        this.s.pending = { kind: 'loot', itemId: d.itemId };
        return;
      } else if (d.kind === 'shrine') {
        this.s.pending = { kind: 'shrine', dropUid: d.uid };
        return;
      }
    }
  }

  enterDoor(r: Room, tx: number, ty: number) {
    const dir = (Object.keys(DOOR_TILE) as Dir[]).find((k) => DOOR_TILE[k][0] === tx && DOOR_TILE[k][1] === ty);
    const d = dir ? r.doors[dir] : undefined;
    if (!dir || !d) return;
    this.sfx('door');
    this.s.carrying = null;
    this.s.roomId = d.to;
    const nr = this.room();
    const p = this.p;
    const [, , ix, iy] = DOOR_TILE[opposite(dir)];
    p.x = ix;
    p.y = iy;
    this.applyRoomStartEffects(nr, false);
    this.updateIntent(nr);
    this.toast = nr.hint;
  }

  unlockDoor(r: Room, tx: number, ty: number) {
    this.p.keys--;
    r.tiles[ty][tx] = 'D';
    for (const d of Object.values(r.doors)) if (d?.locked) d.locked = false;
    this.sfx('door');
    this.float(tx, ty, 'UNLOCKED!', 'gold');
    this.toast = 'Boss door unlocked. Step through when you are ready.';
  }

  doWaitGuard(r: Room) {
    const p = this.p;
    this.guarding = true;
    this.logEv('You guard (blocks 1 per hit)');
    this.sfx('shove');
    this.float(p.x, p.y, 'GUARD', 'shield');
    const m = p.gear.meaty;
    if (m.id === 'buckler' && m.lvl >= 3) this.addShield();
    if (m.id === 'spiked_bulwark') {
      if (m.lvl >= 3) this.addShield();
      this.float(p.x, p.y, 'SHOCKWAVE!', 'shield');
      this.relicProc('meaty');
      for (const [dx, dy] of DIRS4) {
        const e = enemyAt(r, p.x + dx, p.y + dy);
        if (e) this.knockbackEnemy(r, e, dx, dy, m.lvl >= 3 ? 3 : 2);
      }
    } else if (m.id === 'aegis_echo') {
      this.relicProc('meaty');
      this.triggerSplashy(r, p.x, p.y, 'aegis', null);
      if (m.lvl >= 3) this.triggerSplashy(r, p.x, p.y, 'aegis', null);
    }
  }

  doPlayerAttack(r: Room, dx: number, dy: number, lungeDist: number) {
    const prev = this.dmgSrc;
    this.dmgSrc = `Your ${ITEMS[this.p.gear.stabby.id].name}`;
    this.events.push({ k: 'relic', slot: 'stabby' });
    this.doPlayerAttackInner(r, dx, dy, lungeDist);
    this.dmgSrc = prev;
  }

  private doPlayerAttackInner(r: Room, dx: number, dy: number, lungeDist: number) {
    const p = this.p;
    p.atkCount++;
    const stab = p.gear.stabby;
    const baseDmg = baseStabDamage(this.s);
    const tx = p.x + dx;
    const ty = p.y + dy;

    if (stab.id === 'viper_spear') {
      const reach = Math.max(2, lungeDist);
      this.beam(p.x, p.y, p.x + dx * reach, p.y + dy * reach, '#f43f5e');
      for (let step = 1; step <= reach; step++) {
        const cx = p.x + dx * step;
        const cy = p.y + dy * step;
        if (stab.lvl >= 3 && tileAt(r, cx, cy) === 'C') this.tryCrackWall(r, cx, cy);
        if (tileAt(r, cx, cy) === 'X') {
          r.tiles[cy][cx] = '.';
          this.bumpDomino();
          this.explode3x3(r, cx, cy, BARREL_DMG, 'barrel');
        }
        const e = enemyAt(r, cx, cy);
        if (e) {
          this.bumpDomino();
          this.damageEnemy(r, e, baseDmg + 1, { fromX: p.x, fromY: p.y });
          this.triggerSplashy(r, e.x, e.y, 'attack', e);
        }
      }
      return;
    }

    if (stab.id === 'suncleaver') {
      const perp: [number, number][] = dx !== 0 ? [[0, -1], [0, 0], [0, 1]] : [[-1, 0], [0, 0], [1, 0]];
      for (const [px, py] of perp) {
        const cx = tx + px;
        const cy = ty + py;
        this.flash(cx, cy, 'rgba(250,204,21,0.65)');
        if (tileAt(r, cx, cy) === 'C') this.tryCrackWall(r, cx, cy);
        if (tileAt(r, cx, cy) === 'X') {
          r.tiles[cy][cx] = '.';
          this.bumpDomino();
          this.explode3x3(r, cx, cy, BARREL_DMG, 'barrel');
        }
        const e = enemyAt(r, cx, cy);
        if (e) {
          this.bumpDomino();
          this.damageEnemy(r, e, baseDmg + 1, { fromX: p.x, fromY: p.y });
          if (e.hp > 0) this.knockbackEnemy(r, e, dx, dy, 1);
          this.triggerSplashy(r, cx, cy, 'attack', e);
        }
      }
      if (stab.lvl >= 3) {
        this.beam(tx, ty, tx + dx * 3, ty + dy * 3, '#fde047');
        for (let step = 1; step <= 3; step++) {
          const fx = tx + dx * step;
          const fy = ty + dy * step;
          if (tileAt(r, fx, fy) === '#') break;
          const fe = enemyAt(r, fx, fy);
          if (fe) {
            this.bumpDomino();
            this.damageEnemy(r, fe, baseDmg, { bypassShield: true });
          }
        }
      }
      return;
    }

    const target = enemyAt(r, tx, ty);
    if (!target) return;

    if (stab.id === 'phantom_blade') {
      const lx = tx + dx;
      const ly = ty + dy;
      this.bumpDomino();
      this.damageEnemy(r, target, baseDmg + 1, { fromX: p.x, fromY: p.y, bypassShield: true });
      if (target.hp <= 0 && stab.lvl >= 3) this.addShield();
      if (isWalkableForPlayer(this.s, r, lx, ly) && !enemyAt(r, lx, ly)) {
        this.beam(p.x, p.y, lx, ly, '#e879f9');
        p.x = lx;
        p.y = ly;
        if (tileAt(r, lx, ly) === 'S') this.openRoomSwitch(r);
        for (const [ax, ay] of DIRS4) {
          const ae = enemyAt(r, lx + ax, ly + ay);
          if (ae && ae !== target) {
            this.bumpDomino();
            this.damageEnemy(r, ae, baseDmg, { bypassShield: true });
          }
        }
      }
      this.triggerSplashy(r, tx, ty, 'attack', target);
      return;
    }

    // Shortsword (L3 strikes twice) or Ram Horn Hammer.
    this.bumpDomino();
    this.damageEnemy(r, target, baseDmg, { fromX: p.x, fromY: p.y });
    if (stab.id === 'shortsword' && stab.lvl >= 3 && target.hp > 0) {
      this.bumpDomino();
      this.damageEnemy(r, target, baseDmg, { fromX: p.x, fromY: p.y });
    }
    // A blocked hit still shoves the Knight back (a shield bash), so it can always be moved off you.
    if (target.hp > 0) this.knockbackEnemy(r, target, dx, dy, stab.id === 'ram_hammer' ? 2 : 1);
    this.triggerSplashy(r, tx, ty, 'attack', target);
  }

  // --- turn entry points ---
  private beginTurn(countsAsCombat: boolean) {
    this.turnDomino = 0;
    if (countsAsCombat) this.s.turns++;
  }

  private endWithEnemies(r: Room, playerMoved: boolean) {
    if (!isRoomClear(r)) this.resolveEnemyTurn(r, playerMoved);
    this.finishTurn();
  }

  run(a: YadcAction): { ok: boolean; turn: boolean } {
    const s = this.s;
    if (s.won) return { ok: false, turn: false };
    if (s.pending) {
      if (a.t === 'loot' && s.pending.kind === 'loot') return { ok: this.chooseLoot(a.choice), turn: false };
      if (a.t === 'shrine' && s.pending.kind === 'shrine') return { ok: this.chooseShrine(a.pay), turn: false };
      return { ok: false, turn: false };
    }
    const r = this.room();
    const p = this.p;
    const clearedNow = isRoomClear(r);

    switch (a.t) {
      case 'guard': {
        if (clearedNow) return { ok: false, turn: false };
        this.beginTurn(true);
        this.doWaitGuard(r);
        this.resolveEnemyTurn(r, false);
        this.finishTurn();
        return { ok: true, turn: true };
      }
      case 'zip': {
        const dist = Math.abs(a.x - p.x) + Math.abs(a.y - p.y);
        if (!clearedNow || dist <= 1) return dist === 1 ? this.run({ t: 'step', dx: a.x - p.x, dy: a.y - p.y }) : { ok: false, turn: false };
        const t = tileAt(r, a.x, a.y);
        if (t === 'L') {
          if (p.keys > 0) {
            this.unlockDoor(r, a.x, a.y);
            return { ok: true, turn: false };
          }
          this.sfx('hurt');
          this.float(a.x, a.y, 'NEED KEY', 'gold');
          this.toast = 'The boss door is locked. Find the key in the switch room.';
          return { ok: false, turn: false };
        }
        if (t === 'D') {
          p.x = a.x;
          p.y = a.y;
          this.sfx('zip');
          this.enterDoor(r, a.x, a.y);
          return { ok: true, turn: false };
        }
        if (!isWalkableForPlayer(s, r, a.x, a.y) || !canReachInClearedRoom(s, r, p.x, p.y, a.x, a.y)) return { ok: false, turn: false };
        p.x = a.x;
        p.y = a.y;
        this.sfx('zip');
        if (tileAt(r, a.x, a.y) === 'S') this.openRoomSwitch(r);
        this.checkDrops(r);
        return { ok: true, turn: false };
      }
      case 'travel': {
        const dest = s.rooms[a.room];
        if (!clearedNow) {
          this.toast = 'Clear this room first to travel on the map.';
          return { ok: false, turn: false };
        }
        if (!dest || !dest.visited || dest.id === s.roomId) return { ok: false, turn: false };
        this.sfx('zip');
        s.roomId = dest.id;
        s.carrying = null;
        p.x = 3;
        p.y = 3;
        if (!isWalkableForPlayer(s, dest, 3, 3)) {
          p.x = 3;
          p.y = 5;
        }
        this.updateIntent(dest);
        this.toast = `Traveled to ${dest.name}.`;
        return { ok: true, turn: false };
      }
      case 'lunge': {
        const stab = p.gear.stabby;
        const pikeMax = stab.id === 'viper_spear' ? (stab.lvl >= 3 ? 3 : 2) : 0;
        const dist = Math.abs(a.x - p.x) + Math.abs(a.y - p.y);
        if (!pikeMax || dist < 2 || dist > pikeMax || (a.x !== p.x && a.y !== p.y)) return { ok: false, turn: false };
        const sdx = Math.sign(a.x - p.x);
        const sdy = Math.sign(a.y - p.y);
        let hasTarget = false;
        for (let step = 1; step <= dist; step++) {
          const cx = p.x + sdx * step;
          const cy = p.y + sdy * step;
          if (enemyAt(r, cx, cy) || tileAt(r, cx, cy) === 'X' || (stab.lvl >= 3 && tileAt(r, cx, cy) === 'C')) hasTarget = true;
        }
        if (!hasTarget) return { ok: false, turn: false };
        this.beginTurn(!clearedNow);
        this.doPlayerAttack(r, sdx, sdy, dist);
        this.endWithEnemies(r, false);
        return { ok: true, turn: true };
      }
      case 'swing': {
        if (p.gear.stabby.id !== 'suncleaver' || Math.abs(a.x - p.x) !== 1 || Math.abs(a.y - p.y) !== 1 || !enemyAt(r, a.x, a.y)) {
          return { ok: false, turn: false };
        }
        this.beginTurn(true);
        this.doPlayerAttack(r, a.x - p.x, 0, 1);
        this.endWithEnemies(r, false);
        return { ok: true, turn: true };
      }
      case 'throw': {
        if (!s.carrying || !canLob(s, r, a.x, a.y)) {
          this.toast = 'Throw at a highlighted tile, 2 to 4 steps away.';
          return { ok: false, turn: false };
        }
        this.beginTurn(!clearedNow);
        s.carrying = null;
        this.bumpDomino();
        this.sfx('shove');
        this.logEv('You threw the barrel');
        this.beam(p.x, p.y, a.x, a.y, '#fb923c');
        this.explode3x3(r, a.x, a.y, BARREL_DMG, 'barrel');
        this.endWithEnemies(r, false);
        return { ok: true, turn: true };
      }
      case 'step':
        return this.stepOne(r, a.dx, a.dy, clearedNow);
      default:
        return { ok: false, turn: false };
    }
  }

  private stepOne(r: Room, dx: number, dy: number, clearedNow: boolean): { ok: boolean; turn: boolean } {
    const s = this.s;
    const p = this.p;
    if (Math.abs(dx) + Math.abs(dy) !== 1) return { ok: false, turn: false };
    const tx = p.x + dx;
    const ty = p.y + dy;
    const t = tileAt(r, tx, ty);
    const stab = p.gear.stabby;
    if (t === 'L') {
      if (p.keys > 0) {
        this.unlockDoor(r, tx, ty);
        return { ok: true, turn: false };
      }
      this.sfx('hurt');
      this.float(tx, ty, 'NEED KEY', 'gold');
      this.toast = 'The boss door is locked. Find the key in the switch room.';
      return { ok: false, turn: false };
    }
    if (t === 'D') {
      this.enterDoor(r, tx, ty);
      return { ok: true, turn: false };
    }
    if (t === 'O') {
      this.beginTurn(false);
      const pushed = this.pushBoulder(r, tx, ty, dx, dy);
      if (pushed) {
        if (!clearedNow) s.turns++;
        if (!isRoomClear(r)) this.resolveEnemyTurn(r, true);
      }
      this.finishTurn();
      return { ok: pushed, turn: pushed };
    }
    if (t === 'C' && stab.id === 'suncleaver') {
      this.beginTurn(!clearedNow);
      this.tryCrackWall(r, tx, ty);
      this.endWithEnemies(r, false);
      return { ok: true, turn: true };
    }
    if (t === 'X' && !s.carrying) {
      this.beginTurn(!clearedNow);
      r.tiles[ty][tx] = '.';
      s.carrying = { x: tx, y: ty };
      this.sfx('step');
      this.float(p.x, p.y, 'GRABBED', 'fuse');
      this.logEv('You picked up a barrel. Tap a highlighted tile to throw it there');
      this.endWithEnemies(r, false);
      return { ok: true, turn: true };
    }
    if (enemyAt(r, tx, ty)) {
      this.beginTurn(true);
      this.doPlayerAttack(r, dx, dy, 1);
      this.endWithEnemies(r, false);
      return { ok: true, turn: true };
    }
    if (!isWalkableForPlayer(s, r, tx, ty)) {
      if (t === 'C') this.toast = 'A cracked wall. Blast it with a barrel, a charge or an explosion.';
      return { ok: false, turn: false };
    }
    this.beginTurn(!clearedNow);
    p.x = tx;
    p.y = ty;
    this.sfx('step');
    if (tileAt(r, tx, ty) === 'S') this.openRoomSwitch(r);
    this.checkDrops(r);
    if (s.pending) return { ok: true, turn: !clearedNow };
    if (!clearedNow && !isRoomClear(r)) this.resolveEnemyTurn(r, true);
    this.finishTurn();
    return { ok: true, turn: !clearedNow };
  }

  private chooseLoot(choice: 'swap' | 'upgrade' | 'keep'): boolean {
    const s = this.s;
    if (!s.pending || s.pending.kind !== 'loot') return false;
    const it = ITEMS[s.pending.itemId];
    const cur = this.p.gear[it.slot];
    if (choice === 'keep') {
      // Only a maxed relic can turn a chest down: below level 3 the upgrade is always worth having.
      if (cur.lvl < 3) return false;
      this.toast = `Kept ${ITEMS[cur.id].name} (L3).`;
    } else if (choice === 'swap') {
      this.p.gear[it.slot] = { id: it.id, lvl: cur.lvl };
      if (it.id === 'aegis_echo') this.p.shield = Math.max(this.p.shield, 3);
      this.float(this.p.x, this.p.y, 'EQUIPPED!', 'gold');
      this.toast = `Equipped ${it.name} (L${cur.lvl}).`;
    } else {
      if (cur.lvl >= 3) return false;
      cur.lvl++;
      const name = ITEMS[cur.id].name;
      this.sfx('secret');
      this.float(this.p.x, this.p.y, cur.lvl === 3 ? 'LEVEL 3!' : `${name} L${cur.lvl}!`, cur.lvl === 3 ? 'gold' : 'shield');
      this.toast = cur.lvl === 3 ? `${name} is level 3: ${PLAIN[cur.id].l3}.` : `${name} is now level ${cur.lvl}.`;
    }
    s.pending = null;
    return true;
  }

  private chooseShrine(pay: boolean): boolean {
    const s = this.s;
    if (!s.pending || s.pending.kind !== 'shrine') return false;
    const uid = s.pending.dropUid;
    const d = Object.values(s.rooms).flatMap((r) => r.drops).find((x) => x.uid === uid);
    if (!pay) {
      s.pending = null;
      return true;
    }
    if (!d || !d.itemId || this.p.hp <= 3) return false;
    this.p.hp -= 3;
    s.damageTaken += 3;
    d.done = true;
    this.sfx('secret');
    s.pending = { kind: 'loot', itemId: d.itemId };
    return true;
  }
}

function opposite(d: Dir): Dir {
  return d === 'N' ? 'S' : d === 'S' ? 'N' : d === 'E' ? 'W' : 'E';
}

/** What an enemy hits you for when it ends its turn next to you. */
export function enemyHitDamage(e: Enemy): number {
  return e.type === 'boss' ? 3 : e.type === 'shield' ? 2 : 1;
}

/** What a charge does when it reaches you. */
export function chargeDamage(e: Enemy): number {
  return e.type === 'boss' ? 3 : 2;
}

/** Your weapon's base hit, before stuns and slams. */
export function baseStabDamage(s: YadcState): number {
  const g = s.player.gear;
  const jug = g.meaty.id === 'juggernaut_belt' && g.meaty.lvl >= 3 ? Math.floor(s.player.shield / 2) : 0;
  return 2 + (g.stabby.lvl - 1) + jug;
}

/**
 * Applies one action to the state in place. Returns `ok: false` and changes nothing visible
 * when the action isn't allowed right now.
 */
export function applyAction(s: YadcState, a: YadcAction): YadcStepResult {
  const sim = new Sim(s);
  const { ok, turn } = sim.run(a);
  return { ok, turn, events: sim.events, log: sim.log, toast: sim.toast };
}

/** Replays a move log from a fresh dungeon. */
export function replay(seed: string, tier: YadcTier, actions: readonly YadcAction[]): { state: YadcState; rejected: number } {
  const s = generateDungeon(seed, tier);
  let rejected = 0;
  for (const a of actions) if (!applyAction(s, a).ok) rejected++;
  return { state: s, rejected };
}

/** Which action a tap on (x, y) means, matching the prototype's tap rules. */
export function actionForTap(s: YadcState, x: number, y: number): YadcAction | null {
  if (s.won) return null;
  const r = currentRoom(s);
  const p = s.player;
  if (x === p.x && y === p.y) return { t: 'guard' };
  const ddx = x - p.x;
  const ddy = y - p.y;
  const dist = Math.abs(ddx) + Math.abs(ddy);
  if (s.carrying && canLob(s, r, x, y)) return { t: 'throw', x, y };
  if (p.gear.stabby.id === 'suncleaver' && Math.abs(ddx) === 1 && Math.abs(ddy) === 1 && enemyAt(r, x, y)) return { t: 'swing', x, y };
  if (dist === 1) return { t: 'step', dx: ddx, dy: ddy };
  if (isRoomClear(r)) return { t: 'zip', x, y };
  if ((ddx === 0 || ddy === 0) && dist <= 3 && p.gear.stabby.id === 'viper_spear') return { t: 'lunge', x, y };
  return Math.abs(ddx) >= Math.abs(ddy) ? { t: 'step', dx: Math.sign(ddx), dy: 0 } : { t: 'step', dx: 0, dy: Math.sign(ddy) };
}

// ===== Score & share =====

export const TIER_MULT: Record<YadcTier, number> = { easy: 1, medium: 1.5, hard: 2 };

export function computeScore(s: YadcState): YadcScore {
  const won = s.won;
  const mult = TIER_MULT[s.tier];
  const rooms = Object.values(s.rooms);
  const clearedRooms = rooms.filter((r) => r.cleared).length;
  const totalRooms = rooms.length;
  const base = won ? 4000 : Math.round((clearedRooms / totalRooms) * 2400);
  const overPar = Math.max(0, s.turns - s.parTurns);
  const turnBonus = won ? Math.round(3500 * Math.exp(-overPar * 0.08)) : 0;
  const secretBonus = Math.round((s.secretsFound / Math.max(1, s.totalSecrets)) * 1400) + Math.min(600, s.chestsOpened * 180);
  const dominoBonus = Math.min(1500, s.maxDomino * 220);
  const hpBonus = won && !s.knockouts ? Math.round((s.player.hp / s.player.maxHp) * 1000) : 0;
  const koPenalty = s.knockouts * KO_PENALTY;
  const raw = Math.max(0, base + turnBonus + secretBonus + dominoBonus + hpBonus - koPenalty);
  return {
    total: Math.round(raw * mult),
    base: Math.round(base * mult),
    turnBonus: Math.round(turnBonus * mult),
    secretBonus: Math.round(secretBonus * mult),
    dominoBonus: Math.round(dominoBonus * mult),
    hpBonus: Math.round(hpBonus * mult),
    koPenalty: Math.round(koPenalty * mult),
    flawless: won && !s.knockouts && s.turns <= s.parTurns && s.secretsFound === s.totalSecrets,
    clearedRooms,
    totalRooms,
  };
}

const TIER_NAME: Record<YadcTier, string> = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };

/** A spoiler-free share card: room grid as squares, no layouts or relic choices beyond names. */
export function buildShareText(s: YadcState, origin = 'yetanother.games/yadc'): string {
  const sc = computeScore(s);
  const g = s.player.gear;
  const blocks = Object.values(s.rooms)
    .map((r) => (r.isBoss ? (s.won ? '👑' : '💀') : r.secret ? (r.visited ? '⭐' : '⬛') : r.cleared ? '🟩' : '⬜'))
    .join('');
  return [
    `Y.A.D.C. ${formatSeed(s.seed)} (${TIER_NAME[s.tier]} · ${biomeOf(s.biome).name})`,
    `${s.won ? '🏆' : '💀'} ${sc.total.toLocaleString('en-US')} pts · ${s.turns}/${s.parTurns}T${sc.flawless ? ' ★' : ''}${s.knockouts ? ` · KO×${s.knockouts}` : ''}`,
    `${blocks}  ⚡${s.maxDomino}x`,
    `[${ITEMS[g.stabby.id].name} L${g.stabby.lvl} | ${ITEMS[g.splashy.id].name} L${g.splashy.lvl} | ${ITEMS[g.meaty.id].name} L${g.meaty.lvl}]`,
    origin,
  ].join('\n');
}

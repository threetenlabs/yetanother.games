/**
 * A playtest bot that plays whole dungeons through the same actions a player has, so its runs
 * are real move logs. The daily validator uses it to prove every seed is beatable and to set par.
 */
import { mulberry32 } from '../platform/rng.ts';
import {
  GRID,
  actionForTap,
  applyAction,
  canReachInClearedRoom,
  currentRoom,
  enemyAt,
  generateDungeon,
  isRoomClear,
  isWalkableForPlayer,
  tileAt,
} from './engine.ts';
import { ITEMS } from './content.ts';
import { forecast } from './forecast.ts';
import type { Dir, Room, YadcAction, YadcState, YadcTier } from './types.ts';

export interface BotRun {
  seed: string;
  tier: YadcTier;
  won: boolean;
  turns: number;
  knockouts: number;
  minHp: number;
  /** Rooms the bot could not clear within its action budget. */
  stuck: string[];
  actions: YadcAction[];
  /** Actions the engine refused (should be zero: the bot only picks legal moves). */
  rejected: number;
}

const DOOR_AT: Record<Dir, [number, number]> = { N: [3, 0], S: [3, 6], W: [0, 3], E: [6, 3] };

/** Steps from (sx, sy) to the nearest tile next to a live enemy, walking around walls. */
function stepsToFight(s: YadcState, r: Room, sx: number, sy: number): number {
  const seen = new Set([sy * GRID + sx]);
  const q: [number, number, number][] = [[sx, sy, 0]];
  while (q.length) {
    const [x, y, d] = q.shift()!;
    if (r.enemies.some((e) => e.hp > 0 && Math.abs(e.x - x) + Math.abs(e.y - y) === 1)) return d;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
      const nx = x + dx;
      const ny = y + dy;
      const k = ny * GRID + nx;
      const t = tileAt(r, nx, ny);
      if (seen.has(k) || !isWalkableForPlayer(s, r, nx, ny) || t === 'D' || t === 'L' || enemyAt(r, nx, ny)) continue;
      seen.add(k);
      q.push([nx, ny, d + 1]);
    }
  }
  return 99;
}

/** The first door to take from the current room toward `goal`, through open doors only. */
function doorToward(s: YadcState, goal: string): Dir | null {
  if (s.roomId === goal) return null;
  const prev = new Map<string, { from: string; dir: Dir } | null>([[s.roomId, null]]);
  const q = [s.roomId];
  while (q.length) {
    const id = q.shift()!;
    if (id === goal) break;
    const r = s.rooms[id];
    for (const dir of Object.keys(r.doors) as Dir[]) {
      const d = r.doors[dir]!;
      if (d.cracked || prev.has(d.to)) continue;
      if (d.locked && s.player.keys <= 0) continue;
      prev.set(d.to, { from: id, dir });
      q.push(d.to);
    }
  }
  if (!prev.has(goal)) return null;
  let cur = goal;
  let step = prev.get(cur)!;
  while (step && step.from !== s.roomId) {
    cur = step.from;
    step = prev.get(cur)!;
  }
  return step ? step.dir : null;
}

export interface BotOptions {
  /** Seed for the bot's own tie-breaking, so a "try" is reproducible. */
  botSeed?: number;
  /** Take level-ups from chests (the validator does; a careless player might not). */
  takeLoot?: boolean;
  maxActions?: number;
}

export function playRun(seed: string, tier: YadcTier, opts: BotOptions = {}): BotRun {
  const rand = mulberry32(opts.botSeed ?? 1);
  const s = generateDungeon(seed, tier);
  const actions: YadcAction[] = [];
  let rejected = 0;
  let minHp = s.player.hp;
  const stuck: string[] = [];
  const order = ['start', ...Object.keys(s.rooms).filter((id) => id.startsWith('wing')), 'hub', 'key_room', 'boss'];
  let roomActs = 0;
  let stall = 0;
  let lastEnemyHp = -1;
  let lastRoom = s.roomId;
  const maxActions = opts.maxActions ?? 900;

  const act = (a: YadcAction) => {
    actions.push(a);
    if (!applyAction(s, a).ok) rejected++;
    minHp = Math.min(minHp, s.player.hp);
  };

  while (!s.won && actions.length < maxActions) {
    if (s.pending) {
      if (s.pending.kind === 'shrine') act({ t: 'shrine', pay: false });
      else {
        const cur = s.player.gear[ITEMS[s.pending.itemId].slot];
        const it = ITEMS[s.pending.itemId];
        const choice = cur.lvl < 3 ? (opts.takeLoot !== false ? 'upgrade' : 'swap') : it.rarity === 'legendary' ? 'swap' : 'keep';
        act({ t: 'loot', choice });
      }
      continue;
    }
    const r = currentRoom(s);
    if (s.roomId !== lastRoom) {
      lastRoom = s.roomId;
      roomActs = 0;
      stall = 0;
    }

    if (!isRoomClear(r)) {
      if (++roomActs > 120) {
        stuck.push(r.id);
        break;
      }
      const ehp = r.enemies.reduce((a, e) => a + Math.max(0, e.hp), 0);
      stall = ehp === lastEnemyHp ? stall + 1 : 0;
      lastEnemyHp = ehp;
      const bold = stall >= 8; // no progress for a while: stop playing safe and go fight
      const p = s.player;
      let best: { x: number; y: number; kind: string } | null = null;
      let bs = -1e9;
      for (const o of forecast(s)) {
        let sc = -o.loss * (bold ? 1 : p.hp <= 4 ? 7 : 4);
        if (o.kind === 'attack') sc += o.kills ? 12 : (o.dmg ?? 0) * 2;
        else if (o.kind === 'throw') sc += Number(o.kills ?? 0) * 9 + (o.hits ?? 0) * 2 - 1;
        else if (o.kind === 'grab') sc += 3;
        else if (o.kind === 'move') sc += (stepsToFight(s, r, p.x, p.y) - stepsToFight(s, r, o.x, o.y)) * (bold ? 6 : 1.5);
        else if (o.kind === 'guard') sc -= 5;
        else if (o.kind === 'loot') sc += 4;
        sc += rand() * 0.5;
        if (sc > bs) {
          bs = sc;
          best = o;
        }
      }
      if (bold) {
        // Stuck: try shoving an adjacent boulder (bridges pits, opens lanes).
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
          const beyond = tileAt(r, p.x + dx * 2, p.y + dy * 2);
          const canMove = !'#DLOC'.includes(beyond) && !(beyond === 'G' && !r.gateOpen);
          if (tileAt(r, p.x + dx, p.y + dy) === 'O' && canMove && 2 + rand() * 3 > bs) {
            bs = 5;
            best = { kind: 'move', x: p.x + dx, y: p.y + dy };
          }
        }
      }
      if (!best) break;
      const a = best.kind === 'guard' ? { t: 'guard' as const } : actionForTap(s, best.x, best.y);
      if (!a) break;
      act(a);
      continue;
    }

    // The room is clear: pick up what matters here, then head for the next room.
    const p = s.player;
    if (r.id === 'key_room') {
      const key = r.drops.find((d) => d.kind === 'key' && !d.done);
      if (key) {
        if (canReachInClearedRoom(s, r, p.x, p.y, key.x, key.y)) {
          act({ t: 'zip', x: key.x, y: key.y });
          continue;
        }
        const sw = findTile(r, 'S');
        if (sw && !r.gateOpen && canReachInClearedRoom(s, r, p.x, p.y, sw[0], sw[1])) {
          act({ t: 'zip', x: sw[0], y: sw[1] });
          continue;
        }
        stuck.push('key_room (key blocked)');
        break;
      }
    }
    const chest = r.drops.find((d) => d.kind === 'chest' && !d.done && canReachInClearedRoom(s, r, p.x, p.y, d.x, d.y));
    if (chest && opts.takeLoot !== false) {
      act({ t: 'zip', x: chest.x, y: chest.y });
      continue;
    }
    const goal = order.find((id) => s.rooms[id] && !s.rooms[id].cleared && (id !== 'boss' || p.keys > 0 || !hasLockedDoor(s)));
    if (!goal) break;
    const dir = doorToward(s, goal);
    if (!dir) {
      stuck.push(`no path to ${goal}`);
      break;
    }
    const [dx, dy] = DOOR_AT[dir];
    act({ t: 'zip', x: dx, y: dy });
  }

  return {
    seed, tier, won: s.won, turns: s.turns, knockouts: s.knockouts, minHp, stuck, actions, rejected,
  };
}

function findTile(r: Room, t: string): [number, number] | null {
  for (let y = 0; y < GRID; y++) for (let x = 0; x < GRID; x++) if (r.tiles[y][x] === t) return [x, y];
  return null;
}

function hasLockedDoor(s: YadcState): boolean {
  return Object.values(s.rooms).some((r) => Object.values(r.doors).some((d) => d?.locked));
}

export type ValidatorStatus = 'pass' | 'harsh' | 'fail';

export interface ValidatorResult {
  seed: string;
  tier: YadcTier;
  status: ValidatorStatus;
  wins: number;
  cleanWins: number;
  tries: number;
  /** The bot's best turn count over its wins: the seed's par. */
  par: number | null;
  runs: BotRun[];
}

/**
 * Plays a seed `tries` times. pass = every try wins and at least one has no knockout;
 * harsh = always won, but the bot was knocked out every time; fail = some try could not finish.
 */
export function validateSeed(seed: string, tier: YadcTier, tries = 3): ValidatorResult {
  const runs = Array.from({ length: tries }, (_, i) => playRun(seed, tier, { botSeed: 1 + i * 7919, takeLoot: true }));
  const wins = runs.filter((r) => r.won && r.stuck.length === 0);
  const clean = wins.filter((r) => r.knockouts === 0);
  const status: ValidatorStatus = wins.length < runs.length ? 'fail' : clean.length ? 'pass' : 'harsh';
  return {
    seed, tier, status, wins: wins.length, cleanWins: clean.length, tries,
    par: wins.length ? Math.min(...wins.map((r) => r.turns)) : null,
    runs,
  };
}

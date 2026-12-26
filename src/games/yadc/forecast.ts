/**
 * The turn forecast: for each tile around you, what ending your turn there would cost.
 * A port of the prototype's forecast; it reads the state and changes nothing.
 */
import {
  BARREL_DMG,
  BLAST_SELF,
  GRID,
  baseStabDamage,
  canLob,
  chargeDamage,
  currentRoom,
  emberFrequency,
  enemyAt,
  enemyHitDamage,
  isWalkableForPlayer,
  tileAt,
} from './engine.ts';
import type { Enemy, Room, YadcState } from './types.ts';

export type ForecastKind = 'attack' | 'grab' | 'throw' | 'move' | 'loot' | 'guard';

export interface ForecastOption {
  x: number;
  y: number;
  kind: ForecastKind;
  /** HP you would lose by the end of the enemies' turn. */
  loss: number;
  /** Damage your shield or guard would soak. */
  saved: number;
  /** How many hits would come in. */
  n: number;
  dmg?: number;
  kills?: boolean | number;
  blocked?: boolean;
  tag?: string;
  /** Extra tiles the attack also hits (cleave arc, ember burn). */
  splash?: [number, number][];
  /** For throws: enemies caught in the blast and cracked walls it breaks. */
  hits?: number;
  walls?: number;
}

function stabBonus(s: YadcState): number {
  return ['viper_spear', 'suncleaver', 'phantom_blade'].includes(s.player.gear.stabby.id) ? 1 : 0;
}

export function forecastHit(s: YadcState): number {
  return baseStabDamage(s) + stabBonus(s);
}

/** What a telegraphed charge does to you at (px, py): its hit, a barrel it sets off next to you, or 0. */
function chargeHit(r: Room, e: Enemy, px: number, py: number, gone: Set<Enemy>): number {
  if (!e.charging) return 0;
  const { x: dx, y: dy } = e.charging;
  let x = e.x;
  let y = e.y;
  for (let step = 0; step < GRID; step++) {
    x += dx;
    y += dy;
    if (x === px && y === py) return chargeDamage(e);
    const t = tileAt(r, x, y);
    if (t === 'X') return Math.abs(x - px) <= 1 && Math.abs(y - py) <= 1 ? BLAST_SELF : 0;
    if ('C#DLOP'.includes(t) || (t === 'G' && !r.gateOpen)) return 0;
    const f = enemyAt(r, x, y);
    // A charge rams through allies it kills.
    if (f && !gone.has(f) && f.hp > 3 * (f.stunned ? 2 : 1)) return 0;
  }
  return 0;
}

function incomingAt(
  s: YadcState,
  r: Room,
  px: number,
  py: number,
  moved: boolean | 'guard',
  gone: Set<Enemy>,
  pre: number[] = [],
): { loss: number; saved: number; n: number } {
  const hits = [...pre];
  for (const e of r.enemies) {
    if (e.hp <= 0 || gone.has(e)) continue;
    if (e.lit === 1 && Math.abs(e.x - px) <= 1 && Math.abs(e.y - py) <= 1) hits.push(BLAST_SELF);
    if (e.stunned || e.frozen) continue;
    if (e.charging) {
      const h = chargeHit(r, e, px, py, gone);
      if (h) hits.push(h);
      continue;
    }
    if (e.type === 'cactus' && !moved) continue;
    const d = Math.abs(e.x - px) + Math.abs(e.y - py);
    if (e.type === 'shaman' && d > 1 && r.enemies.some((o) => o.hp > 0 && o !== e && !o.lit && o.type !== 'boss' && !gone.has(o))) continue;
    if (d === 1) hits.push(enemyHitDamage(e));
  }
  let sh = s.player.shield;
  let loss = 0;
  let saved = 0;
  for (const h of hits) {
    let rem = h;
    if (sh > 0) {
      const a = Math.min(sh, rem);
      sh -= a;
      rem -= a;
      saved += a;
    }
    if (moved === 'guard' && rem > 0) {
      rem--;
      saved++;
    }
    loss += rem;
  }
  return { loss, saved, n: hits.length };
}

export function forecast(s: YadcState): ForecastOption[] {
  const r = currentRoom(s);
  const p = s.player;
  const stab = p.gear.stabby;
  const out: ForecastOption[] = [];
  const none = new Set<Enemy>();

  if (s.carrying) {
    for (let y = 0; y < GRID; y++) {
      for (let x = 0; x < GRID; x++) {
        if (!canLob(s, r, x, y)) continue;
        let walls = 0;
        for (let by = y - 1; by <= y + 1; by++) for (let bx = x - 1; bx <= x + 1; bx++) if (tileAt(r, bx, by) === 'C') walls++;
        const inBlast = r.enemies.filter((o) => o.hp > 0 && Math.abs(o.x - x) <= 1 && Math.abs(o.y - y) <= 1);
        const gone = new Set(inBlast.filter((o) => o.hp <= BARREL_DMG));
        out.push({ x, y, kind: 'throw', walls, kills: gone.size, hits: inBlast.length, ...incomingAt(s, r, p.x, p.y, false, gone) });
      }
    }
  }

  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
    const tx = p.x + dx;
    const ty = p.y + dy;
    const t = tileAt(r, tx, ty);
    const e = enemyAt(r, tx, ty);
    if (e) {
      let blocked = e.type === 'shield' && stab.id !== 'phantom_blade' && !e.stunned && !e.frozen && !e.exposed && !!e.dir
        && Math.sign(p.x - e.x) === e.dir.x && Math.sign(p.y - e.y) === e.dir.y;
      let dmg = blocked ? 0 : forecastHit(s) * (e.stunned ? 2 : 1);
      if (!blocked && stab.id === 'shortsword' && stab.lvl >= 3) dmg *= 2;
      let push = '';
      let pushKill = false;
      if (dmg < e.hp && (stab.id === 'shortsword' || stab.id === 'ram_hammer')) {
        const nx = e.x + dx;
        const ny = e.y + dy;
        const nt = tileAt(r, nx, ny);
        if (nt === 'P' && e.type !== 'boss') {
          push = 'into pit';
          pushKill = true;
        } else if (nt === 'X') {
          push = 'into barrel';
          pushKill = e.hp - dmg <= BARREL_DMG;
        } else if (enemyAt(r, nx, ny) || nt === '#' || nt === 'D' || nt === 'L' || nt === 'O' || nt === 'P' || nt === 'C' || (nt === 'G' && !r.gateOpen)) {
          push = 'slam +2';
          dmg += 2;
          blocked = false; // slam damage isn't frontal
        } else push = stab.id === 'ram_hammer' ? 'push 2' : 'push 1';
      }
      const kills = dmg >= e.hp || pushKill;
      const gone = new Set<Enemy>();
      if (kills || (push && !(e.charging && push.startsWith('push')))) gone.add(e); // a pushed Charger still charges
      let px = p.x;
      let py = p.y;
      if (stab.id === 'phantom_blade') {
        const lx = tx + dx;
        const ly = ty + dy;
        if (isWalkableForPlayer(s, r, lx, ly) && !enemyAt(r, lx, ly)) {
          px = lx;
          py = ly;
        }
      }
      const sp = p.gear.splashy;
      let tag = '';
      let splash: [number, number][] = [];
      if (push && !(kills && !pushKill)) tag = push;
      else if (stab.id === 'phantom_blade') tag = 'dash';
      if (stab.id === 'suncleaver') splash = (dx !== 0 ? [[0, -1], [0, 1]] : [[-1, 0], [1, 0]]).map(([a, b]) => [tx + a, ty + b] as [number, number]);
      const add = (t2: string) => (tag = tag ? `${tag} +${t2}` : t2);
      if (sp.id === 'ember_pebble' && (p.atkCount + 1) % emberFrequency(sp.lvl) === 0) {
        add('burn');
        splash = ([[1, 0], [-1, 0], [0, 1], [0, -1]] as const)
          .map(([a, b]) => [tx + a, ty + b] as [number, number])
          .filter(([a, b]) => !(a === p.x && b === p.y));
      } else if (sp.id === 'stormcoil') add('zap');
      else if (sp.id === 'corpse_popper' && kills) add('pop');
      else if (sp.id === 'frost_prism' && !kills && !blocked) add('freeze');
      else if (sp.id === 'solar_crown' && kills) add('nova');
      // Killing a lit enemy pops its fuse right where it stands.
      const pre = kills && !pushKill && e.lit ? [BLAST_SELF] : [];
      if (pre.length) tag = 'fuse pops on you';
      out.push({ x: tx, y: ty, kind: 'attack', dmg, kills, blocked, tag, splash, ...incomingAt(s, r, px, py, false, gone, pre) });
    } else if (t === 'X' && !s.carrying) {
      out.push({ x: tx, y: ty, kind: 'grab', ...incomingAt(s, r, p.x, p.y, false, none) });
    } else if (isWalkableForPlayer(s, r, tx, ty) && t !== 'D' && t !== 'L') {
      const loot = r.drops.some((d) => d.x === tx && d.y === ty && !d.done && (d.kind === 'chest' || d.kind === 'shrine'));
      out.push(loot
        ? { x: tx, y: ty, kind: 'loot', loss: 0, saved: 0, n: 0 }
        : { x: tx, y: ty, kind: 'move', ...incomingAt(s, r, tx, ty, true, none) });
    }
  }

  if (stab.id === 'suncleaver') {
    for (const [dx, dy] of [[1, 1], [1, -1], [-1, 1], [-1, -1]] as const) {
      const e = enemyAt(r, p.x + dx, p.y + dy);
      if (!e || enemyAt(r, p.x + dx, p.y)) continue; // already covered by the straight swing
      const dmg = forecastHit(s) * (e.stunned ? 2 : 1);
      const kills = dmg >= e.hp;
      out.push({ x: e.x, y: e.y, kind: 'attack', dmg, kills, blocked: false, tag: 'swing', splash: [], ...incomingAt(s, r, p.x, p.y, false, kills ? new Set([e]) : none) });
    }
  }

  out.push({ x: p.x, y: p.y, kind: 'guard', ...incomingAt(s, r, p.x, p.y, 'guard', none) });
  return out;
}

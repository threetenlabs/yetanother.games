/**
 * SVG markup for the board. Everything is drawn in a 420 x 420 viewBox, 60 units per tile.
 * Pure string builders: the UI decides when to redraw and animates entity groups itself.
 */
import { ITEMS, biomeOf } from './content.ts';
import { GRID, chargeDamage, emberFrequency, enemyHitDamage, isRoomClear, tileAt } from './engine.ts';
import type { ForecastOption } from './forecast.ts';
import type { Enemy, Room, YadcState } from './types.ts';

export const T = 60;
export const BOARD = GRID * T;

const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function palette(s: YadcState) {
  return biomeOf(s.biome).dark;
}

/** Painted sprites, cut from one generated sheet (public/img/yadc/sprites, 160px WebP). */
export const SPRITE_DIR = '/img/yadc/sprites/';
export const SPRITES = ['floor', 'wall', 'pit', 'door', 'barrel', 'boulder', 'key', 'chest', 'heart', 'hero', 'imp', 'boar', 'shield', 'cactus', 'shaman', 'boss'] as const;
type SpriteName = typeof SPRITES[number];

function img(name: SpriteName, x: number, y: number, size: number, cls = ''): string {
  return `<image${cls ? ` class="${cls}"` : ''} href="${SPRITE_DIR}${name}.webp" x="${x}" y="${y}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid meet"/>`;
}

/** A sprite centred on (cx, cy). */
function imgAt(name: SpriteName, cx: number, cy: number, size: number, cls = ''): string {
  return img(name, cx - size / 2, cy - size / 2, size, cls);
}

/** A light per-biome wash over the painted tiles, so each dungeon still has its own colour. */
function wash(px: number, py: number, color: string, opacity: number): string {
  return `<rect x="${px}" y="${py}" width="${T}" height="${T}" fill="${color}" opacity="${opacity}" style="mix-blend-mode:multiply"/>`;
}

export function tilesSvg(s: YadcState, r: Room): string {
  const pal = palette(s);
  const cleared = isRoomClear(r);
  const out: string[] = [`<rect width="${BOARD}" height="${BOARD}" fill="${pal.bg}"/>`];
  for (let y = 0; y < GRID; y++) {
    for (let x = 0; x < GRID; x++) {
      const t = r.tiles[y][x];
      const px = x * T;
      const py = y * T;
      const wallLike = t === '#' || t === 'C' || t === 'D' || t === 'L';
      if (wallLike) {
        out.push(img('wall', px, py, T), wash(px, py, pal.wallTop, 0.35));
      } else {
        out.push(img(t === 'P' ? 'pit' : 'floor', px, py, T), wash(px, py, pal.fA, 0.22));
      }
      if (t === 'C') {
        out.push(`<path class="yadc-crack" d="M${px + 12} ${py + 10}L${px + 29} ${py + 26}L${px + 21} ${py + 41}L${px + 44} ${py + 49}M${px + 29} ${py + 26}L${px + 46} ${py + 18}" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>`);
      } else if (t === 'I') {
        out.push(`<rect x="${px + 2}" y="${py + 2}" width="${T - 4}" height="${T - 4}" rx="4" fill="rgba(125,211,252,0.5)"/>`
          + `<path d="M${px + 12} ${py + 18}L${px + 24} ${py + 8}M${px + 34} ${py + 48}L${px + 48} ${py + 34}" stroke="rgba(240,249,255,0.85)" stroke-width="2.5" stroke-linecap="round"/>`);
      } else if (t === 'D' || t === 'L') {
        out.push(imgAt('door', px + T / 2, py + T / 2, T - 4));
        if (t === 'L') {
          out.push(`<circle cx="${px + T / 2}" cy="${py + T / 2 + 4}" r="11" fill="#b45309" stroke="#3a2a1f" stroke-width="2"/>`
            + `<path d="M${px + 25.5} ${py + 33}v-3a4.5 4.5 0 0 1 9 0v3" fill="none" stroke="#fef3c7" stroke-width="2.2"/><rect x="${px + 23.5}" y="${py + 32}" width="13" height="9" rx="2" fill="#fef3c7"/>`);
        } else if (cleared) {
          out.push(`<rect x="${px + 3}" y="${py + 3}" width="${T - 6}" height="${T - 6}" rx="8" fill="none" stroke="#34d399" stroke-width="3"/>`);
        }
      } else if (t === 'S') {
        out.push(`<circle cx="${px + 30}" cy="${py + 30}" r="15" fill="${r.gateOpen ? '#22c55e' : '#eab308'}" stroke="#3a2a1f" stroke-width="2"/>`
          + `<text x="${px + 30}" y="${py + 31}" class="yadc-svg-label" fill="#18181b">${r.gateOpen ? 'ON' : 'SW'}</text>`);
      } else if (t === 'G' && !r.gateOpen) {
        for (let b = 8; b < T; b += 14) out.push(`<rect x="${px + b}" y="${py + 2}" width="6" height="${T - 4}" rx="2" fill="#57534e" stroke="#292524" stroke-width="1"/>`);
      } else if (t === 'O') {
        out.push(`<ellipse cx="${px + 30}" cy="${py + 50}" rx="19" ry="5" fill="rgba(40,25,15,0.3)"/>`, imgAt('boulder', px + 30, py + 30, 50));
      } else if (t === 'X') {
        out.push(`<ellipse cx="${px + 30}" cy="${py + 51}" rx="16" ry="4.5" fill="rgba(40,25,15,0.3)"/>`, imgAt('barrel', px + 30, py + 29, 48));
      }
    }
  }
  return out.join('');
}

export function chargeLanesSvg(r: Room): string {
  const out: string[] = [];
  for (const e of r.enemies) {
    if (e.hp <= 0 || !e.charging) continue;
    const { x: dx, y: dy } = e.charging;
    for (let step = 1; step < GRID; step++) {
      const cx = e.x + dx * step;
      const cy = e.y + dy * step;
      const t = tileAt(r, cx, cy);
      if (t === '#' || t === 'D' || t === 'L') break;
      const arrow = dx > 0 ? 'M-6 -7L4 0L-6 7' : dx < 0 ? 'M6 -7L-4 0L6 7' : dy > 0 ? 'M-7 -6L0 4L7 -6' : 'M-7 6L0 -4L7 6';
      out.push(`<rect class="yadc-lane" x="${cx * T + 4}" y="${cy * T + 4}" width="${T - 8}" height="${T - 8}" rx="6" fill="#ef4444"/>`
        + `<path transform="translate(${cx * T + 30} ${cy * T + 30})" d="${arrow}" fill="none" stroke="#fecaca" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`);
      if (t === 'C' || t === 'X' || t === 'O') break;
    }
  }
  return out.join('');
}

export function dropsSvg(r: Room): string {
  const out: string[] = [];
  for (const d of r.drops) {
    if (d.done) continue;
    const cx = (d.x + 0.5) * T;
    const cy = (d.y + 0.5) * T;
    if (d.kind === 'key') {
      out.push(`<g transform="translate(${cx} ${cy})"><g class="yadc-bob">${imgAt('key', 0, 0, 40)}</g></g>`);
    } else if (d.kind === 'heart') {
      out.push(`<g transform="translate(${cx} ${cy})"><g class="yadc-bob">${imgAt('heart', 0, 0, 34)}</g></g>`);
    } else if (d.kind === 'shrine') {
      out.push(`<g transform="translate(${cx} ${cy})"><rect x="-16" y="-12" width="32" height="6" fill="#86198f"/><rect x="-12" y="-6" width="6" height="20" fill="#86198f"/>`
        + `<rect x="6" y="-6" width="6" height="20" fill="#86198f"/><circle class="yadc-bob" cx="0" cy="2" r="5" fill="#e879f9"/></g>`);
    } else if (d.kind === 'chest') {
      const beam = d.legendary ? 'rgba(245,158,11,0.5)' : 'rgba(56,189,248,0.4)';
      const id = `beam-${d.uid}`;
      out.push(`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="${beam}"/></linearGradient></defs>`
        + `<rect x="${cx - 18}" y="${cy - 58}" width="36" height="70" fill="url(#${id})"/>`
        + imgAt('chest', cx, cy + 2, 46));
    }
  }
  return out.join('');
}

/** An enemy drawn around (0,0); the UI moves its group. */
export function enemySvg(e: Enemy): string {
  const boss = e.type === 'boss';
  const sprite: SpriteName = e.type === 'shield' ? 'shield' : e.type;
  const size = boss ? 58 : 48;
  const parts: string[] = [`<ellipse cx="0" cy="18" rx="16" ry="5" fill="rgba(40,25,15,0.32)"/>`];
  if (e.lit) parts.push(`<circle class="yadc-pulse" r="23" fill="none" stroke="#f472b6" stroke-width="3"/>`);
  else if (e.charging) parts.push(`<circle r="23" fill="none" stroke="#ef4444" stroke-width="3"/>`);
  parts.push(imgAt(sprite, 0, -2, size));
  if (e.frozen) parts.push(`<circle cy="-2" r="20" fill="rgba(125,211,252,0.45)" stroke="#e0f2fe" stroke-width="2"/>`);
  if (e.type === 'shield' && !e.stunned && !e.frozen && !e.exposed && e.dir) {
    const ang = Math.atan2(e.dir.y, e.dir.x);
    const pt = (a: number) => `${(Math.cos(a) * 23).toFixed(2)} ${(Math.sin(a) * 23).toFixed(2)}`;
    parts.push(`<path d="M${pt(ang - 0.85)}A23 23 0 0 1 ${pt(ang + 0.85)}" fill="none" stroke="#60a5fa" stroke-width="5" stroke-linecap="round"/>`);
  }
  const shape = `<g class="yadc-body${e.stunned ? ' yadc-stunned' : ''}">${parts.join('')}</g>`;
  const bw = boss ? 48 : 34;
  const frac = Math.max(0, e.hp / e.maxHp);
  const hud: string[] = [
    `<rect x="${-bw / 2}" y="20" width="${bw}" height="5" fill="rgba(0,0,0,0.75)"/>`,
    `<rect x="${-bw / 2}" y="20" width="${(bw * frac).toFixed(1)}" height="5" fill="${boss ? '#f59e0b' : '#ef4444'}"/>`,
    `<text x="${bw / 2 + 2}" y="23" class="yadc-svg-tiny" text-anchor="start" fill="#fff">${Math.max(0, e.hp)}</text>`,
  ];
  if (e.type !== 'shaman') {
    const atk = e.charging ? chargeDamage(e) : enemyHitDamage(e);
    hud.push(`<circle cx="18" cy="-16" r="8" fill="#b91c1c" stroke="#fecaca" stroke-width="1.5"/><text x="18" y="-15.5" class="yadc-svg-label" fill="#fff">${atk}</text>`);
  }
  const status = e.lit ? ['#f472b6', `BOMB ${e.lit}`] : e.stunned ? ['#fde047', 'STUN 2x'] : e.frozen ? ['#7dd3fc', 'FROZEN'] : e.exposed ? ['#fde047', 'OPEN'] : null;
  if (status) hud.push(`<text y="-24" class="yadc-svg-status" fill="${status[0]}">${status[1]}</text>`);
  return shape + hud.join('');
}

/** The hero drawn around (0,0). */
export function heroSvg(s: YadcState): string {
  const p = s.player;
  const g = p.gear;
  const parts: string[] = [`<ellipse cx="0" cy="17" rx="15" ry="6" fill="rgba(0,0,0,0.32)"/>`];
  if (p.shield > 0) parts.push(`<circle r="23" fill="none" stroke="rgba(56,189,248,0.85)" stroke-width="3"/>`);
  parts.push(imgAt('hero', 0, -2, 50));
  // Splashy relic: an orbiting gem that glows when your next hit will set it off.
  const sCol = ITEMS[g.splashy.id].color;
  const charged = g.splashy.id !== 'ember_pebble' || (p.atkCount + 1) % emberFrequency(g.splashy.lvl) === 0;
  parts.push(`<g>${charged ? `<circle r="8" fill="${sCol}" opacity="0.35"/>` : ''}<path d="M0 -5L4 0L0 5L-4 0Z" fill="${sCol}" stroke="#3a2a1f" stroke-width="1"/>`
    + `<animateMotion dur="3.2s" repeatCount="indefinite" path="M20 -18A20 9 0 1 1 -20 -18A20 9 0 1 1 20 -18"/></g>`);
  if (s.carrying) {
    parts.push(imgAt('barrel', 0, -32, 30));
  }
  return parts.join('');
}

function pill(cx: number, cy: number, text: string, bg: string, fg: string): string {
  const w = Math.max(26, text.length * 6.6 + 10);
  return `<g class="yadc-pill"><rect x="${(cx - w / 2).toFixed(1)}" y="${cy - 8}" width="${w.toFixed(1)}" height="16" rx="8" fill="${bg}"/>`
    + `<text x="${cx}" y="${cy + 0.5}" fill="${fg}">${esc(text)}</text></g>`;
}

/** Danger corner badge: only drawn when ending the turn here costs HP. Safe is the quiet default. */
function lossBadge(x0: number, y0: number, o: ForecastOption): string {
  if (o.loss <= 0) return '';
  const cx = x0 + T - 13;
  const cy = y0 + 13;
  return `<g class="yadc-pill"><circle cx="${cx}" cy="${cy}" r="10" fill="#dc2626" stroke="#1c1917" stroke-width="1.5"/>`
    + `<text x="${cx}" y="${cy + 0.5}" fill="#fff">-${o.loss}</text></g>`;
}

function dangerTint(x0: number, y0: number): string {
  return `<rect x="${x0 + 2}" y="${y0 + 2}" width="${T - 4}" height="${T - 4}" rx="6" fill="rgba(239,68,68,0.16)" stroke="rgba(239,68,68,0.55)" stroke-width="1.5"/>`;
}

function dot(cx: number, cy: number, color: string): string {
  return `<circle cx="${cx}" cy="${cy}" r="3.5" fill="${color}"/>`;
}

/**
 * The turn forecast, kept quiet: a safe tile shows only a small dot, a tile that costs HP is
 * tinted red with a "-N" badge, an enemy shows one pill, and a throw shows a pill only where it
 * does something. Throws never cost HP, so they carry no badge.
 */
export function forecastSvg(s: YadcState, r: Room, options: ForecastOption[]): string {
  const clear = isRoomClear(r);
  if (s.won || s.pending || (clear && !s.carrying)) return '';
  const out: string[] = [];
  for (const o of options) {
    if (clear && o.kind !== 'throw') continue;
    const cx = (o.x + 0.5) * T;
    const cy = (o.y + 0.5) * T;
    const x0 = o.x * T;
    const y0 = o.y * T;
    if (o.kind === 'attack') {
      let label = o.blocked ? 'shield' : o.kills ? 'KILL' : `hit ${o.dmg}`;
      if (o.tag && !o.blocked) label += ` · ${o.tag}`;
      out.push(pill(cx, y0 + T - 8, label, o.blocked ? '#52525b' : '#facc15', o.blocked ? '#fff' : '#1c1917'));
      for (const [sx, sy] of o.splash ?? []) {
        if (tileAt(r, sx, sy) === '#') continue;
        out.push(`<rect x="${sx * T + 8}" y="${sy * T + 8}" width="${T - 16}" height="${T - 16}" rx="4" fill="none" stroke="rgba(251,146,60,0.75)" stroke-width="1.5" stroke-dasharray="3 3"/>`);
      }
      out.push(lossBadge(x0, y0, o));
    } else if (o.kind === 'throw') {
      const k = Number(o.kills ?? 0);
      const label = k ? `${k} kill${k > 1 ? 's' : ''}` : o.hits ? `hits ${o.hits}` : o.walls ? 'wall' : '';
      if (!label) {
        out.push(dot(cx, cy, 'rgba(251,146,60,0.55)'));
        continue;
      }
      // A corner count, not a label: with a barrel in hand most of the room is a target.
      const n = k || Number(o.hits ?? 0);
      const bg = k ? '#ea580c' : n ? '#9a3412' : '#7c3aed';
      out.push(`<rect x="${x0 + 2}" y="${y0 + 2}" width="${T - 4}" height="${T - 4}" rx="6" fill="rgba(249,115,22,0.14)" stroke="rgba(251,146,60,0.6)" stroke-width="1.5"/>`);
      out.push(`<g class="yadc-pill"><title>${esc(label)}</title><circle cx="${x0 + T - 13}" cy="${y0 + 13}" r="10" fill="${bg}" stroke="#1c1917" stroke-width="1.5"/>`
        + `<text x="${x0 + T - 13}" y="${y0 + 13.5}" fill="#fff">${n ? (k ? '✕' : '') + n : '⌁'}</text></g>`);
    } else if (o.kind === 'grab') {
      if (o.loss > 0) out.push(dangerTint(x0, y0));
      out.push(pill(cx, y0 + T - 8, 'grab', '#f97316', '#fff'), lossBadge(x0, y0, o));
    } else if (o.kind === 'loot') {
      out.push(lossBadge(x0, y0, o));
    } else if (o.kind === 'move') {
      if (o.loss > 0) out.push(dangerTint(x0, y0), lossBadge(x0, y0, o));
      else out.push(dot(cx, cy, 'rgba(74,222,128,0.6)'));
    } else if (o.kind === 'guard' && o.n > 0 && o.loss > 0) {
      out.push(pill(cx, y0 + T - 7, `guard -${o.loss}`, '#334155', '#e2e8f0'));
    }
  }
  return out.join('');
}

/** The dungeon map: visited rooms, the current one outlined. Rooms carry data-room for taps. */
export function minimapSvg(s: YadcState): string {
  const out: string[] = [];
  for (const r of Object.values(s.rooms)) {
    if (r.secret && !r.visited) continue;
    const fill = r.id === s.roomId ? '#f59e0b' : r.isBoss ? '#ef4444' : r.secret ? '#a855f7' : r.cleared ? '#10b981' : r.visited ? '#64748b' : 'rgba(148,163,184,0.28)';
    const x = 4 + r.gx * 34;
    const y = 4 + r.gy * 18;
    out.push(`<rect data-room="${esc(r.id)}" x="${x}" y="${y}" width="28" height="13" rx="3" fill="${fill}"${r.id === s.roomId ? ' stroke="#fff" stroke-width="1.5"' : ''}><title>${esc(r.name)}</title></rect>`);
  }
  return out.join('');
}

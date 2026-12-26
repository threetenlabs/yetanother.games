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

export function tilesSvg(s: YadcState, r: Room): string {
  const pal = palette(s);
  const cleared = isRoomClear(r);
  const out: string[] = [`<rect width="${BOARD}" height="${BOARD}" fill="${pal.bg}"/>`];
  for (let y = 0; y < GRID; y++) {
    for (let x = 0; x < GRID; x++) {
      const t = r.tiles[y][x];
      const px = x * T;
      const py = y * T;
      out.push(`<rect x="${px}" y="${py}" width="${T}" height="${T}" fill="${(x + y) % 2 === 0 ? pal.fA : pal.fB}"/>`);
      if (t === '#') {
        out.push(`<rect x="${px}" y="${py}" width="${T}" height="${T}" fill="${pal.wall}"/><rect x="${px + 2}" y="${py + 2}" width="${T - 4}" height="${T - 10}" rx="3" fill="${pal.wallTop}"/>`);
      } else if (t === 'C') {
        out.push(`<rect x="${px}" y="${py}" width="${T}" height="${T}" fill="${pal.wall}"/><rect x="${px + 2}" y="${py + 2}" width="${T - 4}" height="${T - 10}" rx="3" fill="${pal.crack}"/>`
          + `<path class="yadc-crack" d="M${px + 12} ${py + 10}L${px + 29} ${py + 26}L${px + 21} ${py + 41}L${px + 44} ${py + 49}M${px + 29} ${py + 26}L${px + 46} ${py + 18}" fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round"/>`);
      } else if (t === 'I') {
        out.push(`<rect x="${px + 2}" y="${py + 2}" width="${T - 4}" height="${T - 4}" rx="4" fill="rgba(125,211,252,0.38)"/>`
          + `<path d="M${px + 12} ${py + 18}L${px + 24} ${py + 8}M${px + 34} ${py + 48}L${px + 48} ${py + 34}" stroke="rgba(224,242,254,0.6)" stroke-width="2" stroke-linecap="round"/>`);
      } else if (t === 'D') {
        const arrow = y === 0 ? 'M0 -7L8 5H-8Z' : y === GRID - 1 ? 'M0 7L8 -5H-8Z' : x === 0 ? 'M-7 0L5 -8V8Z' : 'M7 0L-5 -8V8Z';
        out.push(`<rect x="${px + 4}" y="${py + 4}" width="${T - 8}" height="${T - 8}" rx="6" fill="${cleared ? '#059669' : '#0f766e'}"/>`
          + `<path transform="translate(${px + T / 2} ${py + T / 2})" d="${arrow}" fill="#d1fae5"/>`);
      } else if (t === 'L') {
        out.push(`<rect x="${px + 4}" y="${py + 4}" width="${T - 8}" height="${T - 8}" rx="6" fill="#b45309"/>`
          + `<path d="M${px + 23} ${py + 26}v-4a7 7 0 0 1 14 0v4" fill="none" stroke="#fef3c7" stroke-width="3"/>`
          + `<rect x="${px + 20}" y="${py + 25}" width="20" height="15" rx="2" fill="#fef3c7"/>`);
      } else if (t === 'P') {
        out.push(`<rect x="${px + 3}" y="${py + 3}" width="${T - 6}" height="${T - 6}" rx="6" fill="${pal.pit}"/>`
          + `<rect x="${px + 8}" y="${py + 8}" width="${T - 16}" height="${T - 16}" rx="4" fill="none" stroke="rgba(168,85,247,0.35)" stroke-width="2"/>`);
      } else if (t === 'S') {
        out.push(`<circle cx="${px + 30}" cy="${py + 30}" r="15" fill="${r.gateOpen ? '#22c55e' : '#eab308'}" stroke="#fff" stroke-width="2"/>`
          + `<text x="${px + 30}" y="${py + 31}" class="yadc-svg-label" fill="#18181b">${r.gateOpen ? 'ON' : 'SW'}</text>`);
      } else if (t === 'G' && !r.gateOpen) {
        for (let b = 8; b < T; b += 14) out.push(`<rect x="${px + b}" y="${py + 2}" width="6" height="${T - 4}" rx="2" fill="#64748b"/>`);
      } else if (t === 'O') {
        out.push(`<ellipse cx="${px + 30}" cy="${py + 46}" rx="17" ry="6" fill="rgba(0,0,0,0.3)"/>`
          + `<rect x="${px + 10}" y="${py + 10}" width="40" height="38" rx="12" fill="#78716c"/>`
          + `<rect x="${px + 14}" y="${py + 13}" width="32" height="16" rx="7" fill="#a8a29e"/>`
          + `<path d="M${px + 22} ${py + 30}H${px + 38}" stroke="#44403c" stroke-width="2"/>`);
      } else if (t === 'X') {
        out.push(barrelSvg(px + 30, py + 30));
      }
      out.push(`<rect x="${px + 0.5}" y="${py + 0.5}" width="${T - 1}" height="${T - 1}" fill="none" stroke="rgba(128,128,128,0.1)"/>`);
    }
  }
  return out.join('');
}

function barrelSvg(cx: number, cy: number, scale = 1): string {
  return `<g transform="translate(${cx} ${cy}) scale(${scale})">`
    + `<rect x="-17" y="-20" width="34" height="40" rx="9" fill="#b91c1c" stroke="#fbbf24" stroke-width="2.5"/>`
    + `<rect x="-17" y="-6" width="34" height="5" fill="#fde047"/>`
    + `<circle class="yadc-wick" cx="0" cy="-22" r="4" fill="#fef08a"/></g>`;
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
      out.push(`<g transform="translate(${cx} ${cy})"><g class="yadc-bob"><circle cx="-6" cy="0" r="7" fill="none" stroke="#fbbf24" stroke-width="3.5"/>`
        + `<path d="M1 0H15M10 0V6M15 0V6" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round"/></g></g>`);
    } else if (d.kind === 'heart') {
      out.push(`<g transform="translate(${cx} ${cy})"><path class="yadc-bob" d="M0 11C-16 0 -14 -14 0 -5C14 -14 16 0 0 11Z" fill="#f43f5e"/></g>`);
    } else if (d.kind === 'shrine') {
      out.push(`<g transform="translate(${cx} ${cy})"><rect x="-16" y="-12" width="32" height="6" fill="#86198f"/><rect x="-12" y="-6" width="6" height="20" fill="#86198f"/>`
        + `<rect x="6" y="-6" width="6" height="20" fill="#86198f"/><circle class="yadc-bob" cx="0" cy="2" r="5" fill="#e879f9"/></g>`);
    } else if (d.kind === 'chest') {
      const beam = d.legendary ? 'rgba(245,158,11,0.45)' : 'rgba(56,189,248,0.36)';
      const id = `beam-${d.uid}`;
      out.push(`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="${beam}"/></linearGradient></defs>`
        + `<rect x="${cx - 17}" y="${cy - 58}" width="34" height="74" fill="url(#${id})"/>`
        + `<rect x="${cx - 17}" y="${cy - 12}" width="34" height="26" rx="5" fill="${d.legendary ? '#d97706' : '#0284c7'}" stroke="#fef08a" stroke-width="2.5"/>`
        + `<rect x="${cx - 4}" y="${cy - 3}" width="8" height="8" fill="#fef08a"/>`);
    }
  }
  return out.join('');
}

/** An enemy drawn around (0,0); the UI moves its group. */
export function enemySvg(e: Enemy): string {
  const boss = e.type === 'boss';
  const body = e.frozen ? '#38bdf8' : e.stunned ? '#eab308'
    : e.type === 'imp' ? '#dc2626' : e.type === 'boar' ? '#b45309' : e.type === 'cactus' ? '#16a34a'
      : e.type === 'shaman' ? '#9333ea' : e.type === 'shield' ? '#475569' : '#991b1b';
  const parts: string[] = [];
  parts.push(`<ellipse cx="0" cy="16" rx="15" ry="6" fill="rgba(0,0,0,0.32)"/>`);
  if (e.lit) parts.push(`<circle class="yadc-pulse" r="21" fill="none" stroke="#f472b6" stroke-width="3"/>`);
  else if (e.charging) parts.push(`<circle r="21" fill="none" stroke="#ef4444" stroke-width="3"/>`);
  if (e.type === 'cactus') {
    parts.push(`<rect x="-8" y="-14" width="16" height="28" rx="7" fill="${body}"/><rect x="-16" y="-6" width="9" height="10" rx="4" fill="${body}"/>`
      + `<rect x="7" y="-10" width="9" height="10" rx="4" fill="${body}"/><rect x="-4" y="-7" width="2.5" height="3" fill="#fef08a"/><rect x="2" y="-7" width="2.5" height="3" fill="#fef08a"/>`);
  } else if (e.type === 'boar' || boss) {
    parts.push(`<circle cy="1" r="16" fill="${body}"/><path d="M-11 -8L-18 -16M11 -8L18 -16" stroke="#fef3c7" stroke-width="3.5" stroke-linecap="round"/>`
      + `<rect x="-7" y="-4" width="4" height="4" fill="${boss ? '#fde047' : '#fef2f2'}"/><rect x="3" y="-4" width="4" height="4" fill="${boss ? '#fde047' : '#fef2f2'}"/>`);
    if (boss) parts.push(`<path d="M-8 -14L-5 -21L0 -16L5 -21L8 -14Z" fill="#f59e0b"/>`);
  } else if (e.type === 'shaman') {
    parts.push(`<path d="M-13 14L0 -17L13 14Z" fill="${body}"/><circle cx="12" cy="-8" r="5" fill="#f472b6"/>`
      + `<rect x="-4" y="-3" width="2.5" height="2.5" fill="#fde047"/><rect x="2" y="-3" width="2.5" height="2.5" fill="#fde047"/>`);
  } else if (e.type === 'shield') {
    parts.push(`<rect x="-13" y="-13" width="26" height="26" rx="6" fill="${body}"/><rect x="-7" y="-5" width="14" height="4" fill="#e2e8f0"/>`);
    if (!e.stunned && !e.frozen && !e.exposed && e.dir) {
      const ang = Math.atan2(e.dir.y, e.dir.x);
      const a0 = ang - 0.85;
      const a1 = ang + 0.85;
      const pt = (a: number) => `${(Math.cos(a) * 20).toFixed(2)} ${(Math.sin(a) * 20).toFixed(2)}`;
      parts.push(`<path d="M${pt(a0)}A20 20 0 0 1 ${pt(a1)}" fill="none" stroke="#60a5fa" stroke-width="5.5" stroke-linecap="round"/>`);
    }
  } else {
    parts.push(`<circle cy="2" r="13" fill="${body}"/><path d="M-8 -8L-12 -16L-3 -10Z" fill="${body}"/><path d="M8 -8L12 -16L3 -10Z" fill="${body}"/>`
      + `<rect x="-5" y="-2" width="3" height="3" fill="#fef08a"/><rect x="2" y="-2" width="3" height="3" fill="#fef08a"/>`);
  }
  const shape = `<g class="yadc-body"${boss ? ' transform="scale(1.22)"' : ''}>${parts.join('')}</g>`;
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
  parts.push(`<path class="yadc-cloak" d="M-14 15L-9 -6H9L14 15Z" fill="#2563eb"/><circle cy="-8" r="9.5" fill="#fde68a"/>`
    + `<path d="M-10 -10A10 10 0 0 1 10 -10Z" fill="#1d4ed8"/><rect x="-4" y="-9" width="2.5" height="3" fill="#18181b"/><rect x="2" y="-9" width="2.5" height="3" fill="#18181b"/>`);
  // Meaty relic: a shield on the off hand, in the relic's colour, bigger with level.
  const ms = 6 + g.meaty.lvl * 1.5;
  const sx = -14;
  parts.push(`<path d="M${sx} ${2 - ms}L${sx + ms} ${2 - ms * 0.6}L${sx + ms * 0.8} ${2 + ms * 0.5}L${sx} ${2 + ms}L${sx - ms * 0.8} ${2 + ms * 0.5}L${sx - ms} ${2 - ms * 0.6}Z" fill="${ITEMS[g.meaty.id].color}" stroke="#0f172a" stroke-width="1.5"/>`);
  // Splashy relic: an orbiting gem that glows when your next hit will set it off.
  const sCol = ITEMS[g.splashy.id].color;
  const charged = g.splashy.id !== 'ember_pebble' || (p.atkCount + 1) % emberFrequency(g.splashy.lvl) === 0;
  parts.push(`<g>${charged ? `<circle r="8" fill="${sCol}" opacity="0.35"/>` : ''}<path d="M0 -5L4 0L0 5L-4 0Z" fill="${sCol}"/>`
    + `<animateMotion dur="3.2s" repeatCount="indefinite" path="M20 -18A20 9 0 1 1 -20 -18A20 9 0 1 1 20 -18"/></g>`);
  // Stabby weapon silhouette.
  const w = ITEMS[g.stabby.id].color;
  if (g.stabby.id === 'ram_hammer') parts.push(`<path d="M12 10L18 -10" stroke="${w}" stroke-width="3.5" stroke-linecap="round"/><rect x="12" y="-14" width="12" height="7" fill="${w}"/>`);
  else if (g.stabby.id === 'viper_spear') parts.push(`<path d="M12 14L20 -16" stroke="${w}" stroke-width="3.5" stroke-linecap="round"/>`);
  else parts.push(`<path d="M11 10L19 -8" stroke="${w}" stroke-width="3.5" stroke-linecap="round"/><path d="M10 4L17 7" stroke="#fbbf24" stroke-width="2" stroke-linecap="round"/>`);
  if (s.carrying) {
    parts.push(`<g transform="translate(0 -30)"><rect x="-10" y="-9" width="20" height="18" rx="4" fill="#9a3412"/><path d="M-10 -3H10M-10 3H10" stroke="#fdba74" stroke-width="2"/></g>`);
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

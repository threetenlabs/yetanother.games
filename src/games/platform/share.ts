import { StudioProfileStore } from './achievements.ts';
import { formatElapsed } from './dailyClock.ts';
import {
  DailyStore,
  type DailyTierCompletion,
  type DifficultyTier,
  type StorageLike,
} from './dailyStore.ts';
import type { LeaderboardDailyStats } from './firebase.ts';
import type { ActiveGameId } from './gameChrome.ts';
import { t } from './i18n.ts';
import { escapeHtml } from './profile.ts';

export type ShareScope = 'puzzle' | 'today';

export interface ShareCommunityContext {
  rank?: number | null;
  stats?: LeaderboardDailyStats | null;
}

export interface YarpShareInput {
  gameId: 'yarp';
  mode: 'daily' | 'free';
  puzzleNumber: number;
  dateKey: string;
  tier: DifficultyTier;
  seed: string;
  moves: number;
  optimal: number;
  elapsedSec: number;
  resets: number;
  score: number;
  movePucks?: number[];
  dayCompletions?: Record<DifficultyTier, DailyTierCompletion | null>;
  community?: ShareCommunityContext;
}

export interface YadsShareInput {
  gameId: 'yads';
  mode: 'daily' | 'free';
  puzzleNumber: number;
  dateKey: string;
  tier: DifficultyTier;
  seed: string;
  moves: number;
  parMoves: number;
  elapsedSec: number;
  resets: number;
  score: number;
  dragonOrder?: Array<'red' | 'green' | 'white'>;
  dayCompletions?: Record<DifficultyTier, DailyTierCompletion | null>;
  community?: ShareCommunityContext;
}

export interface YappShareInput {
  gameId: 'yapp';
  mode: 'daily' | 'free';
  puzzleNumber: number;
  dateKey: string;
  tier: DifficultyTier;
  seed: number;
  gridLabel: string;
  waypoints: number;
  backtracks: number;
  resets: number;
  elapsedSec: number;
  score: number;
  legTrims?: number[];
  dayCompletions?: Record<DifficultyTier, DailyTierCompletion | null>;
  community?: ShareCommunityContext;
}

export type GameShareInput = YarpShareInput | YadsShareInput | YappShareInput;

export interface StudioGameRowSummary {
  gameId: ActiveGameId;
  label: string;
  tiers: Record<DifficultyTier, DailyTierCompletion | null>;
  completedCount: number;
  perfectCount: number;
  totalScore: number;
}

export interface StudioDailySummary {
  dateKey: string;
  puzzleNumber: number;
  streak: number;
  games: StudioGameRowSummary[];
  totalTiersCompleted: number;
  gamesPlayedCount: number;
  totalScore: number;
}

const TIER_LABELS: Record<DifficultyTier, string> = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
};

const TIER_ORDER: readonly DifficultyTier[] = ['easy', 'medium', 'hard'];
const PUCK_EMOJIS = ['🔴', '🔵', '🟢', '🟡'] as const;
const DRAGON_EMOJIS: Record<'red' | 'green' | 'white', string> = {
  red: '🔴',
  green: '🟢',
  white: '⚪',
};
const DEFAULT_DRAGONS_BY_TIER: Record<DifficultyTier, Array<'red' | 'green' | 'white'>> = {
  easy: ['red'],
  medium: ['red', 'green'],
  hard: ['red', 'green', 'white'],
};

export const SHARE_ICON_SVG = `<svg class="ttl-share-svg" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>`;

export function isPerfectCompletion(gameId: ActiveGameId, comp: DailyTierCompletion): boolean {
  if (gameId === 'yarp') return comp.moves <= comp.optimal;
  if (gameId === 'yads') return comp.moves <= comp.optimal;
  return comp.moves === 0 && comp.resets === 0;
}

/**
 * Spoiler-free bank-shot puck sequence for Y.A.R.P.
 */
export function buildYarpGlyphStrip(movePucks?: number[]): string {
  if (!movePucks || movePucks.length === 0) return '';
  const maxIcons = 16;
  const sliced = movePucks.slice(0, maxIcons);
  const icons = sliced.map((p) => PUCK_EMOJIS[p] ?? '⚪').join('');
  return movePucks.length > maxIcons ? `${icons}…⭐` : `${icons}⭐`;
}

/**
 * Spoiler-free Dragon lock-order strip for Y.A.D.S.
 */
export function buildYadsGlyphStrip(
  tier: DifficultyTier,
  dragonOrder?: Array<'red' | 'green' | 'white'>
): string {
  const expected = DEFAULT_DRAGONS_BY_TIER[tier];
  const order =
    dragonOrder && dragonOrder.length === expected.length ? dragonOrder : expected;
  return `🐉 ${order.map((d) => DRAGON_EMOJIS[d]).join('')}`;
}

/**
 * Spoiler-free waypoint-leg trace strip for Y.A.P.P.
 * One block per leg: 🟨 clean, 🟧 1 trim, 🟥 2+ trims.
 */
export function buildYappGlyphStrip(
  waypoints: number,
  legTrims?: number[],
  totalBacktracks = 0
): string {
  const legs = Math.max(1, waypoints - 1);
  if (legTrims && legTrims.length === legs) {
    const blocks = legTrims
      .map((t) => (t <= 0 ? '🟨' : t === 1 ? '🟧' : '🟥'))
      .join('');
    return `${blocks}⚡`;
  }
  if (totalBacktracks === 0) {
    return `${'🟨'.repeat(legs)}⚡`;
  }
  const trimmed = Math.min(legs, totalBacktracks);
  const clean = Math.max(0, legs - trimmed);
  return `${'🟨'.repeat(clean)}${'🟧'.repeat(trimmed)}⚡`;
}

/**
 * Clean, 4-line spoiler-free share text across all three games.
 */
export function buildShareText(input: GameShareInput): string {
  const tierLabel = TIER_LABELS[input.tier];

  if (input.gameId === 'yarp') {
    const isPerfect = input.moves <= input.optimal;
    const header =
      input.mode === 'daily'
        ? `Y.A.R.P. #${input.puzzleNumber} · ${tierLabel}`
        : `Y.A.R.P. · ${tierLabel}`;
    const glyph = buildYarpGlyphStrip(input.movePucks);
    const statLine = `${input.moves}/${input.optimal}${isPerfect ? ' ★' : ''} · ${formatElapsed(input.elapsedSec)} · ${input.score.toLocaleString()} pts`;
    const url =
      input.mode === 'daily'
        ? 'yetanother.games/yarp'
        : `https://yetanother.games/yarp/?seed=${encodeURIComponent(input.seed)}&tier=${input.tier}`;
    return glyph ? [header, glyph, statLine, url].join('\n') : [header, statLine, url].join('\n');
  }

  if (input.gameId === 'yads') {
    const isUnderPar = input.moves <= input.parMoves;
    const header =
      input.mode === 'daily'
        ? `Y.A.D.S. #${input.puzzleNumber} · ${tierLabel}`
        : `Y.A.D.S. · ${tierLabel}`;
    const glyph = buildYadsGlyphStrip(input.tier, input.dragonOrder);
    const statLine = `${input.moves} moves${isUnderPar ? ' ★' : ''} · ${formatElapsed(input.elapsedSec)} · ${input.score.toLocaleString()} pts`;
    const url =
      input.mode === 'daily'
        ? 'yetanother.games/yads'
        : `https://yetanother.games/yads/?seed=${encodeURIComponent(input.seed)}&tier=${input.tier}`;
    return [header, glyph, statLine, url].join('\n');
  }

  // Y.A.P.P.
  const flawless = input.backtracks === 0 && input.resets === 0;
  const header =
    input.mode === 'daily'
      ? `Y.A.P.P. #${input.puzzleNumber} · ${tierLabel}`
      : `Y.A.P.P. · ${tierLabel}`;
  const glyph = buildYappGlyphStrip(input.waypoints, input.legTrims, input.backtracks);
  const trimPart = flawless
    ? '★'
    : `· ${input.backtracks} ${input.backtracks === 1 ? 'trim' : 'trims'}`;
  const statLine = `${formatElapsed(input.elapsedSec)} ${trimPart} · ${input.score.toLocaleString()} pts`;
  const url =
    input.mode === 'daily'
      ? 'yetanother.games/yapp'
      : `https://yetanother.games/yapp/?seed=${encodeURIComponent(String(input.seed))}&tier=${input.tier}`;
  return [header, glyph, statLine, url].join('\n');
}

export function collectStudioDailySummary(
  dateKey: string,
  puzzleNumber: number,
  storage?: StorageLike | null
): StudioDailySummary {
  const specs: Array<{ gameId: ActiveGameId; label: string }> = [
    { gameId: 'yarp', label: 'Y.A.R.P.' },
    { gameId: 'yads', label: 'Y.A.D.S.' },
    { gameId: 'yapp', label: 'Y.A.P.P.' },
  ];

  const games: StudioGameRowSummary[] = specs.map(({ gameId, label }) => {
    const store = new DailyStore(gameId, storage !== undefined ? { storage } : undefined);
    const tiers = store.getDayCompletions(dateKey);
    let completedCount = 0;
    let perfectCount = 0;
    let totalScore = 0;
    for (const t of TIER_ORDER) {
      const rec = tiers[t];
      if (!rec) continue;
      completedCount += 1;
      if (isPerfectCompletion(gameId, rec)) perfectCount += 1;
      totalScore += rec.score;
    }
    return { gameId, label, tiers, completedCount, perfectCount, totalScore };
  });

  const studio = new StudioProfileStore(storage !== undefined ? { storage } : undefined);
  const streak = studio.getState().currentStreak;
  const totalTiersCompleted = games.reduce((sum, g) => sum + g.completedCount, 0);
  const gamesPlayedCount = games.filter((g) => g.completedCount > 0).length;
  const totalScore = games.reduce((sum, g) => sum + g.totalScore, 0);

  return {
    dateKey,
    puzzleNumber,
    streak,
    games,
    totalTiersCompleted,
    gamesPlayedCount,
    totalScore,
  };
}

export function buildStudioDailyCardText(summary: StudioDailySummary): string {
  const streakPart = summary.streak >= 2 ? ` 🔥${summary.streak}` : '';
  const lines = [`Yet Another Games #${summary.puzzleNumber}${streakPart}`];

  for (const row of summary.games) {
    const perfectTile = row.gameId === 'yarp' ? '🟦' : row.gameId === 'yapp' ? '🟨' : '🟩';
    const clearTile = row.gameId === 'yapp' ? '🟧' : '🟩';
    const squares = TIER_ORDER.map((t) => {
      const rec = row.tiers[t];
      if (!rec) return '⬜';
      return isPerfectCompletion(row.gameId, rec) ? perfectTile : clearTile;
    }).join('');
    lines.push(`${row.label}  ${squares}`);
  }

  lines.push(`${summary.totalScore.toLocaleString()} pts · yetanother.games`);
  return lines.join('\n');
}

/* ==========================================================================
 * Offscreen Canvas PNG Card (generated on demand when saving/sharing image)
 * ========================================================================== */

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number
): void {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

export function renderShareCardCanvas(
  canvas: HTMLCanvasElement,
  scope: ShareScope,
  input: GameShareInput,
  summary: StudioDailySummary | null
): void {
  const W = 1080;
  const H = 640;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const monoFont = '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';
  const sansFont = '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

  if (scope === 'today' && summary) {
    drawStudioTodayCard(ctx, W, H, summary, sansFont, monoFont);
    return;
  }

  const themes: Record<
    ActiveGameId,
    { bg: string; accent: string; border: string; name: string }
  > = {
    yarp: { bg: '#131823', accent: '#38bdf8', border: 'rgba(148,163,184,0.2)', name: 'Y.A.R.P.' },
    yads: { bg: '#0f2d25', accent: '#f6c963', border: 'rgba(246,201,99,0.22)', name: 'Y.A.D.S.' },
    yapp: { bg: '#101b30', accent: '#fbbf24', border: 'rgba(251,191,36,0.22)', name: 'Y.A.P.P.' },
  };
  const theme = themes[input.gameId];

  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, W, H);

  drawRoundedRect(ctx, 36, 36, W - 72, H - 72, 26);
  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Header
  ctx.fillStyle = '#ffffff';
  ctx.font = `800 44px ${sansFont}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(theme.name, 80, 112);

  const badge =
    input.mode === 'daily'
      ? `#${input.puzzleNumber} · ${TIER_LABELS[input.tier]}`
      : `${TIER_LABELS[input.tier]}`;
  ctx.textAlign = 'right';
  ctx.font = `700 28px ${monoFont}`;
  ctx.fillStyle = theme.accent;
  ctx.fillText(badge, W - 80, 112);

  // Score + key stat
  const isPerfect =
    input.gameId === 'yarp'
      ? input.moves <= input.optimal
      : input.gameId === 'yads'
        ? input.moves <= input.parMoves
        : input.backtracks === 0 && input.resets === 0;

  ctx.textAlign = 'left';
  ctx.font = `800 76px ${monoFont}`;
  ctx.fillStyle = '#ffffff';
  ctx.fillText(`${input.score.toLocaleString()} pts`, 80, 224);

  const statLine =
    input.gameId === 'yarp'
      ? `${input.moves}/${input.optimal} moves${isPerfect ? ' ★' : ''}  ·  ${formatElapsed(input.elapsedSec)}`
      : input.gameId === 'yads'
        ? `${input.moves} moves${isUnderParSuffix(input.moves, input.parMoves)}  ·  ${formatElapsed(input.elapsedSec)}`
        : `${formatElapsed(input.elapsedSec)}  ·  ${isPerfect ? 'Flawless ★' : `${input.backtracks} ${input.backtracks === 1 ? 'trim' : 'trims'}`}`;

  ctx.font = `600 28px ${monoFont}`;
  ctx.fillStyle = '#cbd5e1';
  ctx.fillText(statLine, 80, 294);

  // Minimal Visual Glyph Strip
  if (input.gameId === 'yarp') {
    drawYarpGlyphRow(ctx, 80, 360, W - 160, 140, input);
  } else if (input.gameId === 'yads') {
    drawYadsGlyphRow(ctx, 80, 360, W - 160, 140, input, sansFont);
  } else {
    drawYappGlyphRow(ctx, 80, 360, W - 160, 140, input, monoFont);
  }

  // Footer
  ctx.textAlign = 'right';
  ctx.font = `700 24px ${monoFont}`;
  ctx.fillStyle = '#94a3b8';
  ctx.fillText(`yetanother.games/${input.gameId}`, W - 80, 560);
}

function isUnderParSuffix(moves: number, par: number): string {
  return moves <= par ? ' ★' : '';
}

function drawYarpGlyphRow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  input: YarpShareInput
): void {
  const pucks = input.movePucks && input.movePucks.length > 0 ? input.movePucks : [1, 2, 0];
  const list = pucks.slice(0, 12);
  const puckColors = ['#d93829', '#1f64a8', '#15803d', '#d97706'];
  const count = list.length + 1;
  const r = count > 10 ? 22 : 28;
  const gap = count > 10 ? 14 : 20;
  const totalW = count * (r * 2) + (count - 1) * gap;
  let cx = x + (w - totalW) / 2 + r;
  const cy = y + h / 2;

  ctx.strokeStyle = 'rgba(148, 163, 184, 0.3)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + (count - 1) * (r * 2 + gap), cy);
  ctx.stroke();

  for (const p of list) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = puckColors[p] ?? '#64748b';
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    if (p === 0) {
      drawStar(ctx, cx, cy, r * 0.54, r * 0.25);
      ctx.fill();
    } else if (p === 1) {
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.3, 0, Math.PI * 2);
      ctx.fill();
    } else if (p === 2) {
      const sq = r * 0.52;
      ctx.fillRect(cx - sq / 2, cy - sq / 2, sq, sq);
    } else {
      ctx.beginPath();
      ctx.moveTo(cx, cy - r * 0.36);
      ctx.lineTo(cx + r * 0.36, cy + r * 0.3);
      ctx.lineTo(cx - r * 0.36, cy + r * 0.3);
      ctx.closePath();
      ctx.fill();
    }
    cx += r * 2 + gap;
  }

  ctx.beginPath();
  ctx.arc(cx, cy, r + 2, 0, Math.PI * 2);
  ctx.strokeStyle = '#f6c963';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#f6c963';
  drawStar(ctx, cx, cy, r * 0.56, r * 0.26);
  ctx.fill();
}

function drawYadsGlyphRow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  input: YadsShareInput,
  sansFont: string
): void {
  const expected = DEFAULT_DRAGONS_BY_TIER[input.tier];
  const order =
    input.dragonOrder && input.dragonOrder.length === expected.length ? input.dragonOrder : expected;
  const items = order.map((d) =>
    d === 'red'
      ? { glyph: '中', bg: '#7f1d1d', fg: '#fecaca', border: '#ef4444' }
      : d === 'green'
        ? { glyph: '發', bg: '#14532d', fg: '#bbf7d0', border: '#22c55e' }
        : { glyph: '白', bg: '#334155', fg: '#f8fafc', border: '#cbd5e1' }
  );

  const cardW = 104;
  const cardH = 104;
  const gap = 36;
  const totalW = items.length * cardW + (items.length - 1) * gap;
  let sx = x + (w - totalW) / 2;
  const sy = y + (h - cardH) / 2;

  for (const it of items) {
    drawRoundedRect(ctx, sx, sy, cardW, cardH, 18);
    ctx.fillStyle = it.bg;
    ctx.fill();
    ctx.strokeStyle = it.border;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = it.fg;
    ctx.font = `800 44px ${sansFont}`;
    ctx.fillText(it.glyph, sx + cardW / 2, sy + cardH / 2 + 2);
    sx += cardW + gap;
  }
}

function drawYappGlyphRow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  input: YappShareInput,
  monoFont: string
): void {
  const wpCount = Math.max(2, input.waypoints);
  const legCount = wpCount - 1;
  const trims =
    input.legTrims && input.legTrims.length === legCount
      ? input.legTrims
      : Array(legCount).fill(0);

  const padX = 40;
  const span = w - padX * 2;
  const step = span / legCount;
  const cy = y + h / 2;
  const nodeR = wpCount >= 10 ? 22 : 26;

  for (let i = 0; i < legCount; i++) {
    const x1 = x + padX + i * step;
    const x2 = x + padX + (i + 1) * step;
    const t = trims[i] ?? 0;

    ctx.save();
    ctx.lineWidth = t === 0 ? 10 : 7;
    ctx.lineCap = 'round';
    if (t === 0) {
      ctx.strokeStyle = '#fbbf24';
    } else if (t === 1) {
      ctx.strokeStyle = '#fb923c';
      ctx.setLineDash([12, 8]);
    } else {
      ctx.strokeStyle = '#f87171';
      ctx.setLineDash([8, 8]);
    }
    ctx.beginPath();
    ctx.moveTo(x1 + nodeR - 4, cy);
    ctx.lineTo(x2 - nodeR + 4, cy);
    ctx.stroke();
    ctx.restore();
  }

  for (let i = 0; i < wpCount; i++) {
    const cx = x + padX + i * step;
    ctx.beginPath();
    ctx.arc(cx, cy, nodeR, 0, Math.PI * 2);
    ctx.fillStyle = '#1e293b';
    ctx.fill();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `800 ${wpCount >= 10 ? 19 : 22}px ${monoFont}`;
    ctx.fillStyle = '#fef3c7';
    ctx.fillText(String(i + 1), cx, cy + 1);
  }
}

function drawStudioTodayCard(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  summary: StudioDailySummary,
  sansFont: string,
  monoFont: string
): void {
  ctx.fillStyle = '#131823';
  ctx.fillRect(0, 0, W, H);

  drawRoundedRect(ctx, 36, 36, W - 72, H - 72, 26);
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = `800 38px ${sansFont}`;
  ctx.fillStyle = '#ffffff';
  ctx.fillText('Yet Another Games', 80, 108);

  const badge = `#${summary.puzzleNumber}${summary.streak >= 2 ? ` · 🔥${summary.streak}` : ''}`;
  ctx.textAlign = 'right';
  ctx.font = `700 28px ${monoFont}`;
  ctx.fillStyle = '#f6c963';
  ctx.fillText(badge, W - 80, 108);

  const rowColors: Record<ActiveGameId, { perf: string; clear: string }> = {
    yarp: { perf: '#38bdf8', clear: '#22c55e' },
    yads: { perf: '#f6c963', clear: '#34d399' },
    yapp: { perf: '#fbbf24', clear: '#fb923c' },
  };

  let ry = 186;
  for (const row of summary.games) {
    const palette = rowColors[row.gameId];
    ctx.textAlign = 'left';
    ctx.font = `800 32px ${sansFont}`;
    ctx.fillStyle = '#ffffff';
    ctx.fillText(row.label, 80, ry + 42);

    let px = 360;
    for (const t of TIER_ORDER) {
      const rec = row.tiers[t];
      const perf = rec ? isPerfectCompletion(row.gameId, rec) : false;
      drawRoundedRect(ctx, px, ry + 16, 92, 52, 12);
      if (!rec) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
        ctx.fill();
        ctx.fillStyle = '#64748b';
      } else {
        ctx.fillStyle = perf ? palette.perf : palette.clear;
        ctx.fill();
        ctx.fillStyle = '#0f172a';
      }
      ctx.textAlign = 'center';
      ctx.font = `800 20px ${monoFont}`;
      ctx.fillText(
        rec ? (perf ? `${TIER_LABELS[t][0]} ★` : `${TIER_LABELS[t][0]} ✓`) : TIER_LABELS[t][0],
        px + 46,
        ry + 43
      );
      px += 108;
    }

    ctx.textAlign = 'right';
    ctx.font = `700 28px ${monoFont}`;
    ctx.fillStyle = row.completedCount > 0 ? '#f8fafc' : '#475569';
    ctx.fillText(
      row.completedCount > 0 ? `${row.totalScore.toLocaleString()} pts` : '—',
      W - 80,
      ry + 43
    );

    ry += 110;
  }

  ctx.textAlign = 'left';
  ctx.font = `800 28px ${monoFont}`;
  ctx.fillStyle = '#f6c963';
  ctx.fillText(`${summary.totalScore.toLocaleString()} pts`, 80, 560);

  ctx.textAlign = 'right';
  ctx.font = `700 24px ${monoFont}`;
  ctx.fillStyle = '#94a3b8';
  ctx.fillText('yetanother.games', W - 80, 560);
}

/* ==========================================================================
 * Minimal Share Modal
 * ========================================================================== */

export function canUseNativeShare(): boolean {
  return typeof navigator !== 'undefined' && typeof navigator.share === 'function';
}

export function renderShareModal(params: {
  open: boolean;
  scope: ShareScope;
  input: GameShareInput | null;
  summary: StudioDailySummary | null;
  copied: boolean;
  savedImage: boolean;
}): string {
  if (!params.open || !params.input) return '';

  const showTodayTab =
    params.input.mode === 'daily' &&
    Boolean(params.summary && params.summary.totalTiersCompleted >= 2);
  const activeScope: ShareScope = showTodayTab ? params.scope : 'puzzle';
  const text =
    activeScope === 'today' && params.summary
      ? buildStudioDailyCardText(params.summary)
      : buildShareText(params.input);

  const nativeShare = canUseNativeShare();

  return `
    <div class="ttl-share-backdrop" id="ttlShareBackdrop" role="dialog" aria-modal="true" aria-labelledby="ttlShareTitle">
      <div class="ttl-share-modal">
        <div class="ttl-share-head">
          <h2 id="ttlShareTitle">${escapeHtml(t('share'))}</h2>
          <button type="button" class="ttl-share-close" id="btnCloseShare" aria-label="${escapeHtml(t('close'))}">✕</button>
        </div>

        ${
          showTodayTab
            ? `
          <div class="ttl-share-tabs" role="tablist">
            <button type="button" class="ttl-share-tab ${activeScope === 'puzzle' ? 'active' : ''}" data-share-scope="puzzle" role="tab">
              ${escapeHtml(t('this_puzzle'))}
            </button>
            <button type="button" class="ttl-share-tab ${activeScope === 'today' ? 'active' : ''}" data-share-scope="today" role="tab">
              ${escapeHtml(t('todays_card'))}
            </button>
          </div>
        `
            : ''
        }

        <pre class="ttl-share-text" id="ttlShareTextPreview">${escapeHtml(text)}</pre>

        <div class="ttl-share-actions">
          ${
            nativeShare
              ? `
                <button type="button" class="ttl-share-btn primary" id="btnShareNative">${SHARE_ICON_SVG} ${escapeHtml(t('share'))}</button>
                <button type="button" class="ttl-share-btn secondary" id="btnShareCopyText">${escapeHtml(params.copied ? t('copied') : t('copy'))}</button>
              `
              : `
                <button type="button" class="ttl-share-btn primary" id="btnShareCopyText">${escapeHtml(params.copied ? t('copied') : t('copy_result'))}</button>
                <button type="button" class="ttl-share-btn secondary" id="btnShareImage">${escapeHtml(params.savedImage ? t('saved_png') : t('save_image'))}</button>
              `
          }
        </div>
      </div>
    </div>
  `;
}

function downloadCanvasPng(canvas: HTMLCanvasElement, filename: string): void {
  const url = canvas.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export function bindShareModal(params: {
  root: HTMLElement;
  open: boolean;
  scope: ShareScope;
  input: GameShareInput | null;
  summary: StudioDailySummary | null;
  onClose: () => void;
  onScopeChange: (next: ShareScope) => void;
  onCopied: () => void;
  onSavedImage: () => void;
  onTrackShare: () => void;
}): void {
  if (!params.open || !params.input) return;

  const showTodayTab =
    params.input.mode === 'daily' &&
    Boolean(params.summary && params.summary.totalTiersCompleted >= 2);
  const activeScope: ShareScope = showTodayTab ? params.scope : 'puzzle';

  const text =
    activeScope === 'today' && params.summary
      ? buildStudioDailyCardText(params.summary)
      : buildShareText(params.input);

  const fileName =
    activeScope === 'today'
      ? `yetanother-daily-${params.input.puzzleNumber}.png`
      : `${params.input.gameId}-${params.input.mode === 'daily' ? `daily-${params.input.puzzleNumber}` : 'free'}-${params.input.tier}.png`;

  params.root.querySelector('#btnCloseShare')?.addEventListener('click', params.onClose);
  params.root.querySelector('#ttlShareBackdrop')?.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).id === 'ttlShareBackdrop') params.onClose();
  });

  params.root.querySelectorAll<HTMLElement>('[data-share-scope]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.shareScope === 'today' ? 'today' : 'puzzle';
      if (next !== activeScope) params.onScopeChange(next);
    });
  });

  params.root.querySelector('#btnShareCopyText')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text);
      params.onTrackShare();
      params.onCopied();
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        params.onTrackShare();
        params.onCopied();
      } catch {
        // ignore
      }
      ta.remove();
    }
  });

  params.root.querySelector('#btnShareNative')?.addEventListener('click', async () => {
    if (!canUseNativeShare()) return;
    try {
      await navigator.share({ text });
      params.onTrackShare();
    } catch {
      // User dismissed share sheet
    }
  });

  params.root.querySelector('#btnShareImage')?.addEventListener('click', () => {
    const offscreen = document.createElement('canvas');
    renderShareCardCanvas(offscreen, activeScope, params.input!, params.summary);
    downloadCanvasPng(offscreen, fileName);
    params.onTrackShare();
    params.onSavedImage();
  });
}

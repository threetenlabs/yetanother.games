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
  gridLabel: string; // e.g. '5×5'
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
 * Formats a compact, flattering single-line community comparison from live Firestore stats.
 * Returns null when offline, Free Play, or too few solvers (< 2) so low-volume days stay crisp.
 */
export function buildCommunityLine(params: {
  isPerfect: boolean;
  perfectWord: string;
  elapsedSec: number;
  community?: ShareCommunityContext;
}): string | null {
  const stats = params.community?.stats;
  if (!stats || stats.totalSolves < 2) return null;

  const rank = params.community?.rank ?? null;
  const total = stats.totalSolves;
  const avgSec = Math.max(1, Math.round(stats.avgElapsedSec));
  const beatAvg = params.elapsedSec < avgSec;
  const perfectPct = Math.max(1, Math.min(100, Math.round((stats.perfectSolves / total) * 100)));

  if (rank === 1) {
    return beatAvg
      ? `🏆 #1 of ${total} today · Beat avg (${formatElapsed(avgSec)})`
      : `🏆 #1 of ${total} today`;
  }
  if (params.isPerfect && total >= 3) {
    return `${perfectPct}% ${params.perfectWord} today · ${total} solvers`;
  }
  if (rank && rank > 0) {
    return beatAvg
      ? `Rank #${rank} of ${total} · Beat avg (${formatElapsed(avgSec)})`
      : `Rank #${rank} of ${total} today`;
  }
  if (beatAvg) {
    return `Beat today's avg (${formatElapsed(avgSec)}) · ${total} solvers`;
  }
  return null;
}

/**
 * Builds the spoiler-free bank-shot puck sequence for Y.A.R.P.
 * Shows which pucks moved (never directions or coordinates), ending in ⭐.
 */
export function buildYarpGlyphStrip(movePucks?: number[]): string {
  if (!movePucks || movePucks.length === 0) return '';
  const maxIcons = 18;
  const sliced = movePucks.slice(0, maxIcons);
  const icons = sliced.map((p) => PUCK_EMOJIS[p] ?? '⚪').join('');
  return movePucks.length > maxIcons ? `${icons}…⭐` : `${icons}⭐`;
}

/**
 * Builds the spoiler-free Dragon lock-order strip for Y.A.D.S.
 */
export function buildYadsGlyphStrip(
  tier: DifficultyTier,
  dragonOrder?: Array<'red' | 'green' | 'white'>
): string {
  const expected = DEFAULT_DRAGONS_BY_TIER[tier];
  const order =
    dragonOrder && dragonOrder.length === expected.length ? dragonOrder : expected;
  return `🪷 🐉${order.map((d) => DRAGON_EMOJIS[d]).join('')}`;
}

/**
 * Builds the spoiler-free waypoint-leg trace strip for Y.A.P.P.
 * One block per waypoint leg: 🟨 clean first try, 🟧 1 trim, 🟥 2+ trims.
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
  // Legacy fallback without per-leg telemetry
  const trimmed = Math.min(legs, totalBacktracks);
  const clean = Math.max(0, legs - trimmed);
  return `${'🟨'.repeat(clean)}${'🟧'.repeat(trimmed)}⚡`;
}

function buildTierSweepBar(
  gameId: ActiveGameId,
  dayCompletions?: Record<DifficultyTier, DailyTierCompletion | null>
): string | null {
  if (!dayCompletions) return null;
  const doneCount = TIER_ORDER.filter((t) => Boolean(dayCompletions[t])).length;
  if (doneCount < 2) return null;

  const perfectTile = gameId === 'yarp' ? '🟦' : gameId === 'yapp' ? '🟨' : '🟩';
  const clearTile = gameId === 'yapp' ? '🟧' : '🟩';

  return TIER_ORDER.map((t) => {
    const rec = dayCompletions[t];
    const initial = TIER_LABELS[t][0];
    if (!rec) return `${initial} ⬜`;
    const perf = isPerfectCompletion(gameId, rec);
    return perf ? `${initial} ${perfectTile}★` : `${initial} ${clearTile}`;
  }).join(' · ');
}

export function buildShareText(input: GameShareInput): string {
  const tierLabel = TIER_LABELS[input.tier];

  if (input.gameId === 'yarp') {
    const diff = input.moves - input.optimal;
    const isPerfect = diff <= 0;
    const header =
      input.mode === 'daily'
        ? `Y.A.R.P. Daily #${input.puzzleNumber} · ${tierLabel}`
        : `Y.A.R.P. · ${tierLabel}`;
    const lead = isPerfect
      ? `★ Optimal · ${input.moves}/${input.optimal} moves · ${formatElapsed(input.elapsedSec)}`
      : `+${diff} over optimal · ${input.moves}/${input.optimal} moves · ${formatElapsed(input.elapsedSec)}`;
    const glyph = buildYarpGlyphStrip(input.movePucks);
    const sweep = input.mode === 'daily' ? buildTierSweepBar('yarp', input.dayCompletions) : null;
    const community =
      input.mode === 'daily'
        ? buildCommunityLine({
            isPerfect,
            perfectWord: 'matched Optimal',
            elapsedSec: input.elapsedSec,
            community: input.community,
          })
        : null;

    const lines = [header, `${lead} · ${input.score.toLocaleString()} pts`];
    if (glyph) lines.push(glyph);
    if (sweep) lines.push(sweep);
    if (community) lines.push(community);
    lines.push(
      input.mode === 'daily'
        ? 'yetanother.games/yarp'
        : `Beat my run → https://yetanother.games/yarp/?seed=${encodeURIComponent(input.seed)}&tier=${input.tier}`
    );
    return lines.join('\n');
  }

  if (input.gameId === 'yads') {
    const isUnderPar = input.moves <= input.parMoves;
    const header =
      input.mode === 'daily'
        ? `Y.A.D.S. Daily #${input.puzzleNumber} · ${tierLabel}`
        : `Y.A.D.S. · ${tierLabel}`;
    const parTag = isUnderPar ? '★ Under Par' : `Par ${input.parMoves}`;
    const glyph = buildYadsGlyphStrip(input.tier, input.dragonOrder);
    const sweep = input.mode === 'daily' ? buildTierSweepBar('yads', input.dayCompletions) : null;
    const community =
      input.mode === 'daily'
        ? buildCommunityLine({
            isPerfect: isUnderPar,
            perfectWord: 'cleared Under Par',
            elapsedSec: input.elapsedSec,
            community: input.community,
          })
        : null;

    const lines = [
      header,
      `${input.moves} moves (${parTag}) · ${formatElapsed(input.elapsedSec)} · ${input.score.toLocaleString()} pts`,
      glyph,
    ];
    if (sweep) lines.push(sweep);
    if (community) lines.push(community);
    lines.push(
      input.mode === 'daily'
        ? 'yetanother.games/yads'
        : `Beat my deal → https://yetanother.games/yads/?seed=${encodeURIComponent(input.seed)}&tier=${input.tier}`
    );
    return lines.join('\n');
  }

  // Y.A.P.P.
  const flawless = input.backtracks === 0 && input.resets === 0;
  const header =
    input.mode === 'daily'
      ? `Y.A.P.P. Daily #${input.puzzleNumber} · ${tierLabel} ${input.gridLabel}`
      : `Y.A.P.P. · ${tierLabel} ${input.gridLabel}`;
  const trimPart = flawless
    ? '★ Flawless'
    : `${input.backtracks} ${input.backtracks === 1 ? 'trim' : 'trims'}`;
  const glyph = buildYappGlyphStrip(input.waypoints, input.legTrims, input.backtracks);
  const sweep = input.mode === 'daily' ? buildTierSweepBar('yapp', input.dayCompletions) : null;
  const community =
    input.mode === 'daily'
      ? buildCommunityLine({
          isPerfect: flawless,
          perfectWord: 'went Flawless',
          elapsedSec: input.elapsedSec,
          community: input.community,
        })
      : null;

  const lines = [
    header,
    `${formatElapsed(input.elapsedSec)} · ${trimPart} · ${input.score.toLocaleString()} pts`,
    glyph,
  ];
  if (sweep) lines.push(sweep);
  if (community) lines.push(community);
  lines.push(
    input.mode === 'daily'
      ? 'yetanother.games/yapp'
      : `Beat my time → https://yetanother.games/yapp/?seed=${encodeURIComponent(String(input.seed))}&tier=${input.tier}`
  );
  return lines.join('\n');
}

/**
 * Reads today's Daily completions across Y.A.R.P., Y.A.D.S., and Y.A.P.P.
 * from local DailyStore + StudioProfileStore for the unified Today's Card.
 */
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
  const streakPart = summary.streak >= 2 ? ` · 🔥 ${summary.streak}d` : '';
  const lines = [`Yet Another Games · Daily #${summary.puzzleNumber}${streakPart}`];

  for (const row of summary.games) {
    const perfectTile = row.gameId === 'yarp' ? '🟦' : row.gameId === 'yapp' ? '🟨' : '🟩';
    const clearTile = row.gameId === 'yapp' ? '🟧' : '🟩';
    const squares = TIER_ORDER.map((t) => {
      const rec = row.tiers[t];
      if (!rec) return '⬜';
      return isPerfectCompletion(row.gameId, rec) ? perfectTile : clearTile;
    }).join('');
    const pts = row.completedCount > 0 ? `${row.totalScore.toLocaleString()} pts` : '—';
    lines.push(`${row.label}  ${squares}  ${pts}`);
  }

  lines.push(
    `Total: ${summary.totalScore.toLocaleString()} pts (${summary.totalTiersCompleted}/9)`
  );
  lines.push('yetanother.games');
  return lines.join('\n');
}

/* ==========================================================================
 * Offscreen HTML5 Canvas Score Card Renderer (1080 × 720, crisp 3:2)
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
  const H = 720;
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

  // Palette per game matching each game's exact hardware aesthetic
  const themes: Record<
    ActiveGameId,
    { bgA: string; bgB: string; accent: string; accentSoft: string; border: string; name: string }
  > = {
    yarp: {
      bgA: '#171d29',
      bgB: '#0f131c',
      accent: '#38bdf8',
      accentSoft: 'rgba(56, 189, 248, 0.14)',
      border: 'rgba(148, 163, 184, 0.22)',
      name: 'Y.A.R.P.',
    },
    yads: {
      bgA: '#153d32',
      bgB: '#0a1f19',
      accent: '#f6c963',
      accentSoft: 'rgba(246, 201, 99, 0.14)',
      border: 'rgba(246, 201, 99, 0.24)',
      name: 'Y.A.D.S.',
    },
    yapp: {
      bgA: '#132038',
      bgB: '#0b1220',
      accent: '#fbbf24',
      accentSoft: 'rgba(251, 191, 36, 0.14)',
      border: 'rgba(251, 191, 36, 0.24)',
      name: 'Y.A.P.P.',
    },
  };
  const theme = themes[input.gameId];

  // Background gradient
  const grad = ctx.createRadialGradient(W * 0.5, H * 0.12, 40, W * 0.5, H * 0.5, W * 0.78);
  grad.addColorStop(0, theme.bgA);
  grad.addColorStop(1, theme.bgB);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Subtle architectural dot grid
  ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
  for (let gx = 48; gx < W; gx += 36) {
    for (let gy = 48; gy < H; gy += 36) {
      ctx.beginPath();
      ctx.arc(gx, gy, 1.35, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Outer card frame
  drawRoundedRect(ctx, 36, 36, W - 72, H - 72, 28);
  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Top header row: Game name + Daily/Free pill
  ctx.fillStyle = '#ffffff';
  ctx.font = `800 44px ${sansFont}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(theme.name, 78, 108);

  const badgeText =
    input.mode === 'daily'
      ? `DAILY #${input.puzzleNumber} · ${TIER_LABELS[input.tier].toUpperCase()}`
      : `FREE PLAY · ${TIER_LABELS[input.tier].toUpperCase()}`;
  ctx.font = `700 21px ${monoFont}`;
  const badgeW = ctx.measureText(badgeText).width + 44;
  drawRoundedRect(ctx, W - 78 - badgeW, 82, badgeW, 50, 25);
  ctx.fillStyle = theme.accentSoft;
  ctx.fill();
  ctx.strokeStyle = theme.accent;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = theme.accent;
  ctx.textAlign = 'center';
  ctx.fillText(badgeText, W - 78 - badgeW / 2, 108);

  // Big Score + Stat Pill Row
  const isPerfect =
    input.gameId === 'yarp'
      ? input.moves <= input.optimal
      : input.gameId === 'yads'
        ? input.moves <= input.parMoves
        : input.backtracks === 0 && input.resets === 0;

  const statusTag =
    input.gameId === 'yarp'
      ? isPerfect
        ? '★ OPTIMAL SOLUTION'
        : `SOLVED (+${input.moves - input.optimal} OVER OPTIMAL)`
      : input.gameId === 'yads'
        ? isUnderParLabel(input.moves, input.parMoves)
        : isPerfect
          ? '★ FLAWLESS SINGLE STROKE'
          : 'CIRCUIT COMPLETE';

  ctx.textAlign = 'left';
  ctx.font = `700 22px ${monoFont}`;
  ctx.fillStyle = isPerfect ? '#f6c963' : theme.accent;
  ctx.fillText(statusTag, 78, 186);

  ctx.font = `800 84px ${monoFont}`;
  ctx.fillStyle = '#ffffff';
  ctx.fillText(`${input.score.toLocaleString()} pts`, 78, 266);

  // Metric chips row
  const metricText =
    input.gameId === 'yarp'
      ? `${input.moves}/${input.optimal} moves   ·   ${formatElapsed(input.elapsedSec)}`
      : input.gameId === 'yads'
        ? `${input.moves} moves (Par ${input.parMoves})   ·   ${formatElapsed(input.elapsedSec)}`
        : `${formatElapsed(input.elapsedSec)}   ·   ${input.backtracks === 0 ? '0 trims' : `${input.backtracks} ${input.backtracks === 1 ? 'trim' : 'trims'}`}   ·   ${input.gridLabel}`;

  ctx.font = `600 28px ${monoFont}`;
  ctx.fillStyle = '#cbd5e1';
  ctx.fillText(metricText, 78, 344);

  // Centerpiece Visual Spoiler-Free Artifact Panel
  drawRoundedRect(ctx, 78, 392, W - 156, 178, 22);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  if (input.gameId === 'yarp') {
    drawYarpGlyphPanel(ctx, 78, 392, W - 156, 178, input, monoFont);
  } else if (input.gameId === 'yads') {
    drawYadsGlyphPanel(ctx, 78, 392, W - 156, 178, input, sansFont, monoFont);
  } else {
    drawYappGlyphPanel(ctx, 78, 392, W - 156, 178, input, monoFont);
  }

  // Community comparison line or footer
  const community =
    input.mode === 'daily'
      ? buildCommunityLine({
          isPerfect,
          perfectWord:
            input.gameId === 'yarp'
              ? 'matched Optimal'
              : input.gameId === 'yads'
                ? 'cleared Under Par'
                : 'went Flawless',
          elapsedSec: input.elapsedSec,
          community: input.community,
        })
      : null;

  ctx.textAlign = 'left';
  ctx.font = `600 24px ${community ? sansFont : monoFont}`;
  ctx.fillStyle = '#94a3b8';
  ctx.fillText(
    community ?? (input.mode === 'daily' ? input.dateKey : `SEED ${input.seed}`),
    78,
    632
  );

  ctx.textAlign = 'right';
  ctx.font = `700 26px ${monoFont}`;
  ctx.fillStyle = '#f8fafc';
  ctx.fillText(`yetanother.games/${input.gameId}`, W - 78, 632);
}

function isUnderParLabel(moves: number, parMoves: number): string {
  return moves <= parMoves ? '★ CLEARED UNDER PAR' : 'TABLE CLEARED';
}

function drawYarpGlyphPanel(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  input: YarpShareInput,
  monoFont: string
): void {
  const pucks = input.movePucks && input.movePucks.length > 0 ? input.movePucks : [1, 2, 0];
  const maxShow = 12;
  const trimmed = pucks.length > maxShow;
  const list = pucks.slice(0, maxShow);
  const puckColors = ['#d93829', '#1f64a8', '#15803d', '#d97706'];

  // Label top-left
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = `700 17px ${monoFont}`;
  ctx.fillStyle = '#94a3b8';
  ctx.fillText('BANK-SHOT SEQUENCE (SPOILER-FREE)', x + 28, y + 34);

  const count = list.length + 1; // + target star
  const r = count > 10 ? 22 : 28;
  const gap = count > 10 ? 14 : 20;
  const totalW = count * (r * 2) + (count - 1) * gap;
  let cx = x + (w - totalW) / 2 + r;
  const cy = y + h / 2 + 16;

  // Connecting trajectory spine
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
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
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Inner shape matching puck accessibility glyphs
    ctx.fillStyle = '#ffffff';
    if (p === 0) {
      drawStar(ctx, cx, cy, r * 0.56, r * 0.25);
      ctx.fill();
    } else if (p === 1) {
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.32, 0, Math.PI * 2);
      ctx.fill();
    } else if (p === 2) {
      const sq = r * 0.54;
      ctx.fillRect(cx - sq / 2, cy - sq / 2, sq, sq);
    } else {
      ctx.beginPath();
      ctx.moveTo(cx, cy - r * 0.38);
      ctx.lineTo(cx + r * 0.38, cy + r * 0.32);
      ctx.lineTo(cx - r * 0.38, cy + r * 0.32);
      ctx.closePath();
      ctx.fill();
    }
    cx += r * 2 + gap;
  }

  // Final target star ring
  ctx.beginPath();
  ctx.arc(cx, cy, r + 2, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(246, 201, 99, 0.16)';
  ctx.fill();
  ctx.strokeStyle = '#f6c963';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#f6c963';
  drawStar(ctx, cx, cy, r * 0.58, r * 0.27);
  ctx.fill();

  if (trimmed) {
    ctx.font = `700 16px ${monoFont}`;
    ctx.fillStyle = '#94a3b8';
    ctx.textAlign = 'right';
    ctx.fillText(`+${pucks.length - maxShow} more steps`, x + w - 28, y + 34);
  }
}

function drawYadsGlyphPanel(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  input: YadsShareInput,
  sansFont: string,
  monoFont: string
): void {
  const expected = DEFAULT_DRAGONS_BY_TIER[input.tier];
  const order =
    input.dragonOrder && input.dragonOrder.length === expected.length
      ? input.dragonOrder
      : expected;

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = `700 17px ${monoFont}`;
  ctx.fillStyle = '#a7f3d0';
  ctx.fillText('SEALED DRAGONS (LOCK ORDER)', x + 28, y + 34);

  const items: Array<{ label: string; glyph: string; bg: string; fg: string; border: string }> = [
    {
      label: 'LOTUS',
      glyph: '❀',
      bg: '#1c3b31',
      fg: '#fbbf24',
      border: '#f6c963',
    },
    ...order.map((d) =>
      d === 'red'
        ? { label: 'RED', glyph: '中', bg: '#7f1d1d', fg: '#fecaca', border: '#ef4444' }
        : d === 'green'
          ? { label: 'GREEN', glyph: '發', bg: '#14532d', fg: '#bbf7d0', border: '#22c55e' }
          : { label: 'WHITE', glyph: '白', bg: '#334155', fg: '#f8fafc', border: '#cbd5e1' }
    ),
  ];

  const cardW = 112;
  const cardH = 96;
  const gap = 36;
  const totalW = items.length * cardW + (items.length - 1) * gap;
  let sx = x + (w - totalW) / 2;
  const sy = y + 58;

  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    if (i > 0) {
      ctx.strokeStyle = 'rgba(246, 201, 99, 0.35)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(sx - gap + 6, sy + cardH / 2);
      ctx.lineTo(sx - 6, sy + cardH / 2);
      ctx.stroke();
    }
    drawRoundedRect(ctx, sx, sy, cardW, cardH, 16);
    ctx.fillStyle = it.bg;
    ctx.fill();
    ctx.strokeStyle = it.border;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = it.fg;
    ctx.font = `800 38px ${sansFont}`;
    ctx.fillText(it.glyph, sx + cardW / 2, sy + 42);

    ctx.font = `700 14px ${monoFont}`;
    ctx.fillStyle = 'rgba(255,255,255,0.78)';
    ctx.fillText(it.label, sx + cardW / 2, sy + 77);
    sx += cardW + gap;
  }
}

function drawYappGlyphPanel(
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

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = `700 17px ${monoFont}`;
  ctx.fillStyle = '#fde68a';
  ctx.fillText('WAYPOINT CIRCUIT TRACE (SPOILER-FREE)', x + 28, y + 34);

  const padX = 54;
  const span = w - padX * 2;
  const step = span / legCount;
  const cy = y + h / 2 + 16;
  const nodeR = wpCount >= 10 ? 22 : 26;

  // Draw segments first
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

  // Draw waypoint nodes 1..N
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
  const grad = ctx.createRadialGradient(W * 0.5, 80, 40, W * 0.5, H * 0.5, W * 0.8);
  grad.addColorStop(0, '#1c2434');
  grad.addColorStop(1, '#0e131d');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  drawRoundedRect(ctx, 36, 36, W - 72, H - 72, 28);
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.24)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = `800 40px ${sansFont}`;
  ctx.fillStyle = '#ffffff';
  ctx.fillText('Yet Another Games', 78, 108);

  const badge = `DAILY #${summary.puzzleNumber}${summary.streak >= 2 ? ` · 🔥 ${summary.streak}D` : ''}`;
  ctx.font = `700 22px ${monoFont}`;
  const bw = ctx.measureText(badge).width + 44;
  drawRoundedRect(ctx, W - 78 - bw, 82, bw, 50, 25);
  ctx.fillStyle = 'rgba(246, 201, 99, 0.14)';
  ctx.fill();
  ctx.strokeStyle = '#f6c963';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#f6c963';
  ctx.textAlign = 'center';
  ctx.fillText(badge, W - 78 - bw / 2, 108);

  // 3 game rows
  const rowColors: Record<ActiveGameId, { perf: string; clear: string; sub: string }> = {
    yarp: { perf: '#38bdf8', clear: '#22c55e', sub: 'Ricochet Puzzle' },
    yads: { perf: '#f6c963', clear: '#34d399', sub: 'Dragon Solitaire' },
    yapp: { perf: '#fbbf24', clear: '#fb923c', sub: 'Path Puzzle' },
  };

  let ry = 186;
  for (const row of summary.games) {
    drawRoundedRect(ctx, 78, ry, W - 156, 114, 20);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    const palette = rowColors[row.gameId];
    ctx.textAlign = 'left';
    ctx.font = `800 32px ${sansFont}`;
    ctx.fillStyle = '#ffffff';
    ctx.fillText(row.label, 110, ry + 42);
    ctx.font = `500 20px ${sansFont}`;
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(palette.sub, 110, ry + 78);

    // E / M / H pills
    let px = 420;
    for (const t of TIER_ORDER) {
      const rec = row.tiers[t];
      const perf = rec ? isPerfectCompletion(row.gameId, rec) : false;
      drawRoundedRect(ctx, px, ry + 31, 96, 52, 12);
      if (!rec) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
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
        px + 48,
        ry + 58
      );
      px += 110;
    }

    // Points right-aligned
    ctx.textAlign = 'right';
    ctx.font = `800 30px ${monoFont}`;
    ctx.fillStyle = row.completedCount > 0 ? '#ffffff' : '#475569';
    ctx.fillText(
      row.completedCount > 0 ? `${row.totalScore.toLocaleString()} pts` : '—',
      W - 110,
      ry + 58
    );

    ry += 132;
  }

  // Total Footer
  ctx.textAlign = 'left';
  ctx.font = `800 34px ${monoFont}`;
  ctx.fillStyle = '#f6c963';
  ctx.fillText(
    `TOTAL ${summary.totalScore.toLocaleString()} PTS · ${summary.totalTiersCompleted}/9 TIERS`,
    78,
    632
  );

  ctx.textAlign = 'right';
  ctx.font = `700 26px ${monoFont}`;
  ctx.fillStyle = '#f8fafc';
  ctx.fillText('yetanother.games', W - 78, 632);
}

/* ==========================================================================
 * Share Modal Markup & Native Share / Clipboard / PNG Export Controller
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
          <h2 id="ttlShareTitle">Share Result</h2>
          <button type="button" class="ttl-share-close" id="btnCloseShare" aria-label="Close">✕</button>
        </div>

        ${
          showTodayTab
            ? `
          <div class="ttl-share-tabs" role="tablist">
            <button type="button" class="ttl-share-tab ${activeScope === 'puzzle' ? 'active' : ''}" data-share-scope="puzzle" role="tab">
              This Puzzle
            </button>
            <button type="button" class="ttl-share-tab ${activeScope === 'today' ? 'active' : ''}" data-share-scope="today" role="tab">
              Today’s Card (${params.summary!.totalTiersCompleted}/9)
            </button>
          </div>
        `
            : ''
        }

        <div class="ttl-share-canvas-wrap">
          <canvas id="ttlShareCanvas" class="ttl-share-canvas" width="1080" height="720" aria-label="Spoiler-free result card preview"></canvas>
        </div>

        <pre class="ttl-share-text" id="ttlShareTextPreview">${escapeHtml(text)}</pre>

        <div class="ttl-share-actions">
          <button type="button" class="ttl-share-btn primary" id="btnShareCopyText">
            ${params.copied ? '✓ Copied' : 'Copy Text'}
          </button>
          ${
            nativeShare
              ? `<button type="button" class="ttl-share-btn secondary" id="btnShareNative">${SHARE_ICON_SVG} Share…</button>`
              : ''
          }
          <button type="button" class="ttl-share-btn secondary" id="btnShareImage">
            ${params.savedImage ? '✓ Saved PNG' : nativeShare ? 'Share Image' : 'Save Card PNG'}
          </button>
        </div>
      </div>
    </div>
  `;
}

async function canvasToPngFile(canvas: HTMLCanvasElement, filename: string): Promise<File | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        resolve(null);
        return;
      }
      try {
        resolve(new File([blob], filename, { type: 'image/png' }));
      } catch {
        resolve(null);
      }
    }, 'image/png');
  });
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

  const canvas = params.root.querySelector<HTMLCanvasElement>('#ttlShareCanvas');
  if (canvas) {
    renderShareCardCanvas(canvas, activeScope, params.input, params.summary);
  }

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
      // Fallback copy via textarea for restricted contexts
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
      await navigator.share({
        title:
          activeScope === 'today'
            ? `Yet Another Games · Daily #${params.input!.puzzleNumber}`
            : `${params.input!.gameId.toUpperCase()} Result`,
        text,
      });
      params.onTrackShare();
    } catch {
      // User dismissed share sheet
    }
  });

  params.root.querySelector('#btnShareImage')?.addEventListener('click', async () => {
    if (!canvas) return;
    const nav = navigator as Navigator & {
      canShare?: (data: ShareData) => boolean;
    };
    if (canUseNativeShare() && typeof nav.canShare === 'function') {
      const file = await canvasToPngFile(canvas, fileName);
      if (file && nav.canShare({ files: [file] })) {
        try {
          await navigator.share({
            files: [file],
            title:
              activeScope === 'today'
                ? `Yet Another Games · Daily #${params.input!.puzzleNumber}`
                : `${params.input!.gameId.toUpperCase()} Result`,
            text,
          });
          params.onTrackShare();
          return;
        } catch {
          // User cancelled native share sheet; do not force download
          return;
        }
      }
    }
    downloadCanvasPng(canvas, fileName);
    params.onTrackShare();
    params.onSavedImage();
  });
}

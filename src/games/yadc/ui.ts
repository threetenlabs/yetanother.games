/**
 * Y.A.D.C. page: mounts the board, the HUD, relic cards and the loot / shrine / win dialogs.
 * The rules live in engine.ts; this file draws the state and turns taps and keys into actions.
 */
import { trackGameEvent } from '../platform/analytics.ts';
import { puzzleAudio, type SoundCue } from '../platform/audio.ts';
import { GUIDE_ICON_SVG, renderNewBoardLabel, renderSoundIconSvg } from '../platform/gameChrome.ts';
import { escapeHtml } from '../platform/profile.ts';
import { ITEMS, PLAIN, SLOT_LABEL, STAT, TRAIT, biomeOf } from './content.ts';
import {
  actionForTap,
  applyAction,
  buildShareText,
  canLob,
  computeScore,
  currentRoom,
  emberFrequency,
  formatSeed,
  freeSeed,
  generateDungeon,
  isRoomClear,
  lobDir,
  parseSeedNumber,
  replay,
} from './engine.ts';
import { forecast } from './forecast.ts';
import { BOARD, SPRITES, SPRITE_DIR, T, chargeLanesSvg, dropsSvg, enemySvg, forecastSvg, heroSvg, minimapSvg, tilesSvg } from './render.ts';
import type { FxTone, Slot, YadcAction, YadcEvent, YadcSfx, YadcState, YadcTier } from './types.ts';

const SESSION_KEY = 'ttl_yadc_free_session_v1';
const GUIDE_SEEN_KEY = 'ttl_yadc_guide_seen_v1';
const TIERS: YadcTier[] = ['easy', 'medium', 'hard'];
const TIER_LABEL: Record<YadcTier, string> = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
const SLOTS: Slot[] = ['stabby', 'splashy', 'meaty'];
const SVG_NS = 'http://www.w3.org/2000/svg';

const SFX: Record<YadcSfx, SoundCue> = {
  step: 'step', hit: 'bump', hurt: 'retract', boom: 'gong', zap: 'select', shove: 'slide', ice: 'slide',
  pit: 'retract', loot: 'collect', door: 'tile', secret: 'perfect', bridge: 'tile', zip: 'slide', win: 'win',
};

const TONE_COLOR: Record<FxTone, string> = {
  hurt: '#f87171', hit: '#fda4af', crit: '#fde047', heal: '#4ade80', shield: '#7dd3fc', gold: '#fbbf24',
  info: '#e2e8f0', pit: '#c084fc', fuse: '#fb923c', ice: '#7dd3fc',
};

interface Session {
  seed: string;
  tier: YadcTier;
  actions: YadcAction[];
}

function randomFreeNumber(): number {
  return Math.floor(100000 + Math.random() * 899999);
}

function readSession(): Session | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as Session;
    if (typeof v.seed !== 'string' || !TIERS.includes(v.tier) || !Array.isArray(v.actions)) return null;
    return v;
  } catch {
    return null;
  }
}

function writeSession(v: Session) {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(v));
  } catch {
    // Private mode or full storage: the run just isn't resumable.
  }
}

const HOWTO = `
  <ul class="yadc-howto-list">
    <li><b>Each turn:</b> you act, then every enemy acts.</li>
    <li><b>Walk into an enemy</b> to hit it. Every hit pushes it back 1 tile. If it lands in a wall, pit, barrel or another enemy, that's a <b>slam</b>: +2 damage and a stun.</li>
    <li><b>Barrels:</b> walk into one to pick it up, then tap a highlighted tile 2 to 4 steps away to throw it there (Shift+arrow on a keyboard). It explodes for 4 around where it lands. A barrel set off on the floor next to you hurts you too.</li>
    <li><b>Enemies hit you</b> when they end their turn next to you. The red number on each enemy is how hard it hits. Chargers show their lane in red first.</li>
    <li><b>The board forecasts your turn.</b> A green dot is a safe step. A red tile with "-2" costs you 2 HP if you end your turn there. Enemies show "hit 2" or "KILL".</li>
    <li><b>Relics:</b> STABBY is your weapon, SPLASHY fires by itself off your hits, MEATY protects you. Chests let you swap in a new relic or level up yours (★ at level 3).</li>
    <li><b>Shield Knights</b> block hits from the front, but a bash knocks the shield aside (OPEN) for your next hit. Or flank them.</li>
    <li><b>Tap yourself to Guard</b>: blocks 1 damage from each hit this turn.</li>
    <li><b>Stunned enemies</b> take double damage.</li>
    <li><b>Knocked out?</b> The room resets and you're back at its door with full HP, for a points penalty.</li>
    <li><b>Cleared rooms</b> are free: tap anywhere to walk there, or tap a room on the map to travel.</li>
  </ul>`;

export function mountYadcApp(root: HTMLElement) {
  // Warm the sprite cache so the first board doesn't pop in piece by piece.
  for (const name of SPRITES) new Image().src = `${SPRITE_DIR}${name}.webp`;
  const params = new URLSearchParams(location.search);
  const sharedN = parseSeedNumber(params.get('seed'));
  const sharedTier = TIERS.find((t) => t === params.get('tier')) ?? null;

  let session: Session = readSession() ?? { seed: freeSeed(randomFreeNumber()), tier: 'easy', actions: [] };
  if (sharedN !== null) {
    const seed = freeSeed(sharedN);
    const tier = sharedTier ?? session.tier;
    if (seed !== session.seed || tier !== session.tier) session = { seed, tier, actions: [] };
  }
  let state: YadcState = replay(session.seed, session.tier, session.actions).state;
  let startedAt = Date.now();
  let startedTracked = session.actions.length > 0;
  let endShown = state.won;

  root.innerHTML = `
    <div class="yadc-app">
      <header class="yadc-header">
        <div class="yadc-brand">
          <h1>Y.A.D.C.</h1>
          <p>Yet Another Dungeon Crawler: a tiny turn-based dungeon you can read one turn ahead. <span class="yadc-preview">Preview · Free Play</span></p>
        </div>
        <div class="yadc-header-actions">
          <button type="button" class="yadc-pill-btn" id="yadcGuide">${GUIDE_ICON_SVG}<span>Guide</span></button>
          <button type="button" class="yadc-pill-btn" id="yadcNew">${renderNewBoardLabel('New', 'Dungeon')}</button>
          <button type="button" class="yadc-pill-btn yadc-icon-btn" id="yadcMute" aria-label="Sound"></button>
        </div>
      </header>
      <div class="yadc-stage">
        <div class="yadc-bar">
          <div class="yadc-tiers" role="group" aria-label="Difficulty">
            ${TIERS.map((t) => `<button type="button" data-tier="${t}">${TIER_LABEL[t]}</button>`).join('')}
          </div>
          <div class="yadc-seed" id="yadcSeed"></div>
        </div>
        <div class="yadc-hud" id="yadcHud"></div>
        <div class="yadc-board-wrap" id="yadcBoardWrap">
          <svg id="yadcBoard" class="yadc-board" viewBox="0 0 ${BOARD} ${BOARD}" role="img" aria-label="Dungeon room">
            <g id="yLayerTiles"></g><g id="yLayerLanes"></g><g id="yLayerDrops"></g><g id="yLayerFlash"></g>
            <g id="yLayerEnts"></g><g id="yLayerForecast"></g><g id="yLayerFx"></g>
          </svg>
        </div>
        <div class="yadc-toast" id="yadcToast" aria-live="polite"></div>
        <div class="yadc-under">
          <div class="yadc-map-wrap">
            <span class="yadc-label">Map</span>
            <svg id="yadcMap" class="yadc-map" viewBox="0 0 106 76" role="group" aria-label="Dungeon map"></svg>
          </div>
          <button type="button" class="yadc-guard" id="yadcGuard">Guard<small>blocks 1 per hit</small></button>
        </div>
        <div class="yadc-slots" id="yadcSlots">
          ${SLOTS.map((s) => `<button type="button" class="yadc-slot" data-slot="${s}"></button>`).join('')}
        </div>
      </div>
      <div class="yadc-modal" id="yadcModal" hidden></div>
    </div>`;

  const $ = <E extends Element = HTMLElement>(id: string) => root.querySelector(`#${id}`) as E;
  const board = $<SVGSVGElement>('yadcBoard');
  const layers = {
    tiles: $<SVGGElement>('yLayerTiles'),
    lanes: $<SVGGElement>('yLayerLanes'),
    drops: $<SVGGElement>('yLayerDrops'),
    flash: $<SVGGElement>('yLayerFlash'),
    ents: $<SVGGElement>('yLayerEnts'),
    forecast: $<SVGGElement>('yLayerForecast'),
    fx: $<SVGGElement>('yLayerFx'),
  };
  const toastEl = $('yadcToast');
  const modal = $('yadcModal');
  const entEls = new Map<string, SVGGElement>();
  let drawnRoom = '';

  const setToast = (t: string) => {
    toastEl.textContent = t;
  };

  // ===== drawing =====
  function placeEnt(id: string, x: number, y: number, html: string, instant: boolean) {
    let g = entEls.get(id);
    if (!g) {
      g = document.createElementNS(SVG_NS, 'g');
      g.setAttribute('class', id === 'player' ? 'yadc-ent yadc-hero' : 'yadc-ent');
      g.dataset.uid = id;
      layers.ents.appendChild(g);
      entEls.set(id, g);
      instant = true;
    }
    if (instant) g.classList.add('no-anim');
    g.style.transform = `translate(${(x + 0.5) * T}px, ${(y + 0.5) * T}px)`;
    g.innerHTML = html;
    if (instant) {
      void g.getBoundingClientRect();
      g.classList.remove('no-anim');
    }
  }

  function drawBoard() {
    const r = currentRoom(state);
    const roomChanged = drawnRoom !== state.roomId;
    if (roomChanged) {
      for (const g of entEls.values()) g.remove();
      entEls.clear();
      drawnRoom = state.roomId;
    }
    layers.tiles.innerHTML = tilesSvg(state, r);
    layers.lanes.innerHTML = chargeLanesSvg(r);
    layers.drops.innerHTML = dropsSvg(r);
    const alive = new Set<string>();
    for (const e of r.enemies) {
      if (e.hp <= 0) continue;
      alive.add(e.uid);
      placeEnt(e.uid, e.x, e.y, enemySvg(e), roomChanged);
    }
    for (const [id, g] of entEls) {
      if (id === 'player' || alive.has(id)) continue;
      g.classList.add('is-dying');
      entEls.delete(id);
      window.setTimeout(() => g.remove(), 260);
    }
    placeEnt('player', state.player.x, state.player.y, heroSvg(state), roomChanged);
    layers.forecast.innerHTML = forecastSvg(state, r, forecast(state));
    $<SVGSVGElement>('yadcMap').innerHTML = minimapSvg(state);
  }

  function drawHud() {
    const p = state.player;
    const r = currentRoom(state);
    const hpPct = Math.max(0, Math.round((p.hp / p.maxHp) * 100));
    $('yadcHud').innerHTML = `
      <div class="yadc-hp" title="Health"><span class="yadc-hp-bar"><i style="width:${hpPct}%"></i></span><b>${p.hp}/${p.maxHp}</b></div>
      <span class="yadc-chip" title="Shield soaks damage first">🛡 ${p.shield}</span>
      <span class="yadc-chip${p.keys ? '' : ' is-dim'}" title="Boss key">🗝 ${p.keys}</span>
      <span class="yadc-chip" title="Fighting turns, against par">T ${state.turns}/${state.parTurns}</span>
      <span class="yadc-chip" title="Secret rooms found">★ ${state.secretsFound}/${state.totalSecrets}</span>
      <span class="yadc-room">${escapeHtml(r.name)}${isRoomClear(r) && !r.isBoss ? ' · <em>clear</em>' : ''}</span>`;
    $('yadcSeed').textContent = `${formatSeed(state.seed)} · ${biomeOf(state.biome).name}`;
    for (const b of root.querySelectorAll<HTMLButtonElement>('[data-tier]')) {
      b.classList.toggle('is-on', b.dataset.tier === state.tier);
      b.setAttribute('aria-pressed', String(b.dataset.tier === state.tier));
    }
    for (const b of root.querySelectorAll<HTMLButtonElement>('.yadc-slot')) {
      const slot = b.dataset.slot as Slot;
      const g = p.gear[slot];
      let short = g.lvl >= 3 ? `★ ${PLAIN[g.id].l3}` : g.lvl === 2 ? `${PLAIN[g.id].l2} · ${PLAIN[g.id].does}` : PLAIN[g.id].does;
      if (g.id === 'ember_pebble') {
        const f = emberFrequency(g.lvl);
        const left = f - (p.atkCount % f);
        short = `Burn in ${left} hit${left === 1 ? '' : 's'}`;
      }
      b.style.setProperty('--relic', ITEMS[g.id].color);
      b.innerHTML = `<span class="yadc-slot-head"><span>${SLOT_LABEL[slot].name} <small>${SLOT_LABEL[slot].role}</small></span><span class="yadc-lvl${g.lvl >= 3 ? ' is-max' : ''}">${g.lvl >= 3 ? '★' : ''}L${g.lvl}</span></span>`
        + `<b>${escapeHtml(ITEMS[g.id].name)}</b><span class="yadc-slot-text">${escapeHtml(short)}</span>`;
    }
    $<HTMLButtonElement>('yadcGuard').disabled = isRoomClear(r) || state.won || !!state.pending;
    $('yadcMute').innerHTML = renderSoundIconSvg(puzzleAudio.isMuted());
  }

  function fx(e: YadcEvent, delay: number) {
    const add = (markup: string, life = 900) => {
      const g = document.createElementNS(SVG_NS, 'g');
      g.innerHTML = markup;
      g.style.animationDelay = `${delay}ms`;
      for (const c of Array.from(g.children)) (c as SVGElement).style.animationDelay = `${delay}ms`;
      layers.fx.appendChild(g);
      window.setTimeout(() => g.remove(), life + delay);
    };
    if (e.k === 'float') {
      add(`<text class="yadc-float" x="${(e.x + 0.5) * T}" y="${(e.y + 0.3) * T}" fill="${TONE_COLOR[e.tone]}">${escapeHtml(e.text)}</text>`, 1100);
    } else if (e.k === 'burst') {
      const n = Math.min(14, e.n);
      let dots = '';
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + Math.random() * 0.5;
        const d = 14 + Math.random() * 22;
        dots += `<circle class="yadc-spark" cx="${(e.x + 0.5) * T}" cy="${(e.y + 0.5) * T}" r="${(2.5 + Math.random() * 3).toFixed(1)}" fill="${e.color}" style="--dx:${(Math.cos(a) * d).toFixed(1)}px;--dy:${(Math.sin(a) * d).toFixed(1)}px"/>`;
      }
      add(dots, 700);
    } else if (e.k === 'beam') {
      add(`<line class="yadc-beam" x1="${(e.x1 + 0.5) * T}" y1="${(e.y1 + 0.5) * T}" x2="${(e.x2 + 0.5) * T}" y2="${(e.y2 + 0.5) * T}" stroke="${e.color}" stroke-width="4" stroke-linecap="round"/>`, 600);
    } else if (e.k === 'flash') {
      add(`<rect class="yadc-flash" x="${e.x * T + 2}" y="${e.y * T + 2}" width="${T - 4}" height="${T - 4}" rx="4" fill="${e.color}"/>`, 600);
    } else if (e.k === 'shake' && e.n >= 8) {
      const w = $('yadcBoardWrap');
      w.classList.remove('is-shaking');
      void w.offsetWidth;
      w.classList.add('is-shaking');
    } else if (e.k === 'sfx') {
      puzzleAudio.play(SFX[e.cue]);
    } else if (e.k === 'relic') {
      const el = root.querySelector(`.yadc-slot[data-slot="${e.slot}"]`);
      el?.classList.remove('is-pulse');
      void (el as HTMLElement | null)?.offsetWidth;
      el?.classList.add('is-pulse');
    } else if (e.k === 'hurt') {
      const g = entEls.get(e.uid);
      if (g) {
        window.setTimeout(() => g.classList.add('is-hurt'), delay);
        window.setTimeout(() => g.classList.remove('is-hurt'), delay + 220);
      }
    }
  }

  function render() {
    drawBoard();
    drawHud();
    renderModal();
  }

  // ===== actions =====
  function act(a: YadcAction) {
    if (state.won) return;
    const before = state.roomId;
    const res = applyAction(state, a);
    if (!res.ok) {
      if (res.toast) setToast(res.toast);
      for (const e of res.events) fx(e, 0);
      return;
    }
    session.actions.push(a);
    writeSession(session);
    if (!startedTracked) {
      startedTracked = true;
      startedAt = Date.now();
      trackGameEvent('game_started', { game_id: 'yadc', mode: 'free', tier: state.tier, seed: state.seed });
    }
    render();
    const sameRoom = before === state.roomId;
    let sparks = 0;
    for (const e of res.events) {
      if (!sameRoom && e.k !== 'sfx') continue;
      fx(e, e.k === 'sfx' ? 0 : Math.min(500, sparks++ * 28));
    }
    const lines = res.log.length > 6 ? [...res.log.slice(0, 5), `+${res.log.length - 5} more`] : res.log;
    if (res.toast && (!lines.length || !sameRoom)) setToast(res.toast);
    else if (lines.length) setToast(lines.join(' · ') + (res.toast ? ` · ${res.toast}` : ''));
    if (state.won && !endShown) {
      endShown = true;
      const sc = computeScore(state);
      trackGameEvent('game_completed', {
        game_id: 'yadc', mode: 'free', tier: state.tier, seed: state.seed, moves: state.turns, par: state.parTurns,
        score: sc.total, knockouts: state.knockouts, elapsed_sec: Math.round((Date.now() - startedAt) / 1000), is_optimal: sc.flawless,
      });
      window.setTimeout(() => renderModal(), 700);
    }
  }

  function newRun(seed: string, tier: YadcTier) {
    session = { seed, tier, actions: [] };
    writeSession(session);
    state = generateDungeon(seed, tier);
    startedTracked = false;
    endShown = false;
    drawnRoom = '';
    modalKind = null;
    setToast(currentRoom(state).hint);
    render();
  }

  // ===== modals =====
  let modalKind: 'guide' | 'end' | null = null;
  function renderModal() {
    const pend = state.pending;
    let html = '';
    if (pend?.kind === 'loot') {
      const it = ITEMS[pend.itemId];
      const cur = state.player.gear[it.slot];
      const curIt = ITEMS[cur.id];
      const L = cur.lvl;
      const next = L + 1;
      html = `
        <div class="yadc-card yadc-loot" role="dialog" aria-modal="true" aria-labelledby="yadcLootTitle">
          <div class="yadc-card-kicker"><span class="yadc-rarity is-${it.rarity}">${it.rarity}</span> ${SLOT_LABEL[it.slot].name} slot · ${SLOT_LABEL[it.slot].role}</div>
          <h2 id="yadcLootTitle">Chest! Pick one</h2>
          <div class="yadc-compare">
            <button type="button" class="yadc-choice" data-loot="swap" style="--relic:${it.color}">
              <span class="yadc-choice-title">Swap to new</span>
              <b>${escapeHtml(it.name)} L${L}</b><span class="yadc-stat">${escapeHtml(STAT[it.id](L))}</span>
              <span>${escapeHtml(TRAIT[it.id])}</span><span class="yadc-l3">★ L3${L >= 3 ? ' active' : ''}: ${escapeHtml(PLAIN[it.id].l3)}</span>
            </button>
            <button type="button" class="yadc-choice" data-loot="${L >= 3 ? 'keep' : 'upgrade'}" style="--relic:${curIt.color}">
              <span class="yadc-choice-title">${L >= 3 ? 'Keep yours (maxed)' : next === 3 ? 'Upgrade yours to ★' : 'Upgrade yours'}</span>
              <b>${escapeHtml(curIt.name)} ${L >= 3 ? 'L3' : `L${L} → L${next}`}</b>
              <span class="yadc-stat">${escapeHtml(L >= 3 ? STAT[cur.id](L) : `${STAT[cur.id](L)} → ${STAT[cur.id](next).replace(/^\D+/, '')}`)}</span>
              <span>${escapeHtml(TRAIT[cur.id])}</span><span class="yadc-l3">★ L3${L >= 3 ? ' active' : ''}: ${escapeHtml(PLAIN[cur.id].l3)}</span>
            </button>
          </div>
        </div>`;
    } else if (pend?.kind === 'shrine') {
      const hp = state.player.hp;
      html = `
        <div class="yadc-card" role="dialog" aria-modal="true" aria-labelledby="yadcShrineTitle">
          <h2 id="yadcShrineTitle">Cursed Shrine</h2>
          <p>Give 3 HP for a Legendary relic. ${hp <= 3 ? '<b>You don\'t have enough HP.</b>' : `You'd drop from ${hp} to ${hp - 3} HP.`}</p>
          <div class="yadc-actions">
            <button type="button" class="yadc-btn is-primary" data-shrine="pay"${hp <= 3 ? ' disabled' : ''}>Pay 3 HP</button>
            <button type="button" class="yadc-btn" data-shrine="leave">Leave it</button>
          </div>
        </div>`;
    } else if (state.won && endShown && modalKind !== 'guide') {
      modalKind = 'end';
      const sc = computeScore(state);
      html = `
        <div class="yadc-card yadc-end" role="dialog" aria-modal="true" aria-labelledby="yadcEndTitle">
          <div class="yadc-card-kicker">Free Play · ${TIER_LABEL[state.tier]}${sc.flawless ? ' · <span class="yadc-flawless">Flawless</span>' : ''}</div>
          <h2 id="yadcEndTitle">${escapeHtml(biomeOf(state.biome).bossName)} defeated!</h2>
          <div class="yadc-score">${sc.total.toLocaleString('en-US')} <small>pts</small></div>
          <div class="yadc-breakdown">
            <span>Boss clear</span><b>+${sc.base.toLocaleString('en-US')}</b>
            <span>Turns (${state.turns}, par ${state.parTurns})</span><b>+${sc.turnBonus.toLocaleString('en-US')}</b>
            <span>Secrets (${state.secretsFound}/${state.totalSecrets}) and chests</span><b>+${sc.secretBonus.toLocaleString('en-US')}</b>
            <span>Best chain (${state.maxDomino}x) and health</span><b>+${(sc.dominoBonus + sc.hpBonus).toLocaleString('en-US')}</b>
            ${state.knockouts ? `<span class="is-bad">Knockouts (${state.knockouts})</span><b class="is-bad">-${sc.koPenalty.toLocaleString('en-US')}</b>` : ''}
          </div>
          <pre class="yadc-share" id="yadcShareText">${escapeHtml(shareText())}</pre>
          <div class="yadc-actions">
            <button type="button" class="yadc-btn is-primary" data-end="new">New dungeon</button>
            <button type="button" class="yadc-btn" data-end="share">Copy result</button>
            <button type="button" class="yadc-btn" data-end="again">Replay this one</button>
          </div>
        </div>`;
    } else if (modalKind === 'guide') {
      html = `
        <div class="yadc-card yadc-guide" role="dialog" aria-modal="true" aria-labelledby="yadcGuideTitle">
          <h2 id="yadcGuideTitle">How a turn works</h2>
          ${HOWTO}
          <p class="yadc-muted">Controls: tap a tile or swipe; arrow keys or WASD; Space to guard.</p>
          <div class="yadc-actions"><button type="button" class="yadc-btn is-primary" data-guide="close">Let's go</button></div>
        </div>`;
    }
    modal.hidden = !html;
    if (modal.innerHTML !== html) modal.innerHTML = html;
  }

  function shareText(): string {
    const link = `yetanother.games/yadc/?seed=${encodeURIComponent(formatSeed(state.seed))}&tier=${state.tier}`;
    return buildShareText(state, link);
  }

  modal.addEventListener('click', (ev) => {
    const el = (ev.target as HTMLElement).closest<HTMLElement>('[data-loot],[data-shrine],[data-end],[data-guide]');
    if (!el) return;
    if (el.dataset.loot) act({ t: 'loot', choice: el.dataset.loot as 'swap' | 'upgrade' | 'keep' });
    else if (el.dataset.shrine) act({ t: 'shrine', pay: el.dataset.shrine === 'pay' });
    else if (el.dataset.guide) {
      modalKind = state.won ? 'end' : null;
      try {
        localStorage.setItem(GUIDE_SEEN_KEY, '1');
      } catch {
        /* ignore */
      }
      renderModal();
    } else if (el.dataset.end === 'new') {
      trackGameEvent('game_new_free_deal', { game_id: 'yadc', tier: state.tier });
      newRun(freeSeed(randomFreeNumber()), state.tier);
    } else if (el.dataset.end === 'again') {
      trackGameEvent('game_restarted', { game_id: 'yadc', tier: state.tier, seed: state.seed });
      newRun(state.seed, state.tier);
    } else if (el.dataset.end === 'share') {
      const text = shareText();
      void navigator.clipboard?.writeText(text).catch(() => undefined);
      el.textContent = 'Copied!';
      trackGameEvent('share_game', { game_id: 'yadc', tier: state.tier, method: 'clipboard' });
      window.setTimeout(() => (el.textContent = 'Copy result'), 1400);
    }
  });

  // ===== input =====
  function tileFromClient(cx: number, cy: number): [number, number] {
    const rect = board.getBoundingClientRect();
    return [Math.floor(((cx - rect.left) / rect.width) * 7), Math.floor(((cy - rect.top) / rect.height) * 7)];
  }

  let down: { x: number; y: number; id: number } | null = null;
  board.addEventListener('pointerdown', (ev) => {
    down = { x: ev.clientX, y: ev.clientY, id: ev.pointerId };
  });
  board.addEventListener('pointerup', (ev) => {
    if (!down || down.id !== ev.pointerId || state.pending || state.won) {
      down = null;
      return;
    }
    const dx = ev.clientX - down.x;
    const dy = ev.clientY - down.y;
    const swipe = Math.hypot(dx, dy) > 26;
    const [tx, ty] = tileFromClient(down.x, down.y);
    down = null;
    if (swipe) {
      act(Math.abs(dx) > Math.abs(dy) ? { t: 'step', dx: dx > 0 ? 1 : -1, dy: 0 } : { t: 'step', dx: 0, dy: dy > 0 ? 1 : -1 });
      return;
    }
    const a = actionForTap(state, tx, ty);
    if (a) act(a);
  });
  board.addEventListener('pointercancel', () => (down = null));

  $('yadcMap').addEventListener('click', (ev) => {
    const id = (ev.target as Element).getAttribute('data-room');
    if (id && id !== state.roomId) act({ t: 'travel', room: id });
  });

  const keyHandler = (ev: KeyboardEvent) => {
    if (ev.target instanceof HTMLElement && /INPUT|TEXTAREA|SELECT/.test(ev.target.tagName)) return;
    if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
    if (!modal.hidden) {
      if (ev.key === 'Escape' && modalKind === 'guide') {
        modalKind = state.won ? 'end' : null;
        renderModal();
      }
      return;
    }
    const dirs: Record<string, [number, number]> = {
      ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0],
      w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0], W: [0, -1], S: [0, 1], A: [-1, 0], D: [1, 0],
    };
    const d = dirs[ev.key];
    if (d && ev.shiftKey && state.carrying && ev.key.startsWith('Arrow')) {
      ev.preventDefault();
      const land = lobDir(state, currentRoom(state), d[0], d[1]);
      if (land && canLob(state, currentRoom(state), land.x, land.y)) act({ t: 'throw', x: land.x, y: land.y });
      else setToast('Too close or out of reach: throw at a tile 2 to 4 steps away.');
      return;
    }
    if (d) {
      ev.preventDefault();
      act({ t: 'step', dx: d[0], dy: d[1] });
    } else if (ev.key === ' ') {
      ev.preventDefault();
      act({ t: 'guard' });
    }
  };
  window.addEventListener('keydown', keyHandler);

  $('yadcGuard').addEventListener('click', () => act({ t: 'guard' }));
  $('yadcNew').addEventListener('click', () => {
    trackGameEvent('game_new_free_deal', { game_id: 'yadc', tier: state.tier });
    newRun(freeSeed(randomFreeNumber()), state.tier);
  });
  $('yadcGuide').addEventListener('click', () => {
    modalKind = 'guide';
    trackGameEvent('tutorial_opened', { game_id: 'yadc' });
    renderModal();
  });
  $('yadcMute').addEventListener('click', () => {
    puzzleAudio.toggleMute();
    drawHud();
  });
  for (const b of root.querySelectorAll<HTMLButtonElement>('[data-tier]')) {
    b.addEventListener('click', () => {
      const tier = b.dataset.tier as YadcTier;
      if (tier === state.tier) return;
      trackGameEvent('tier_changed', { game_id: 'yadc', tier });
      newRun(state.seed, tier);
    });
  }
  for (const b of root.querySelectorAll<HTMLButtonElement>('.yadc-slot')) {
    b.addEventListener('click', () => {
      const g = state.player.gear[b.dataset.slot as Slot];
      setToast(`${ITEMS[g.id].name} L${g.lvl}: ${STAT[g.id](g.lvl)}. ${TRAIT[g.id]}. ★ L3: ${PLAIN[g.id].l3}${g.lvl >= 3 ? ' (active)' : ''}`);
    });
  }

  let firstVisit = false;
  try {
    firstVisit = !localStorage.getItem(GUIDE_SEEN_KEY);
  } catch {
    /* ignore */
  }
  if (firstVisit) modalKind = 'guide';
  setToast(session.actions.length ? `Welcome back: ${currentRoom(state).name}.` : currentRoom(state).hint);
  render();
  trackGameEvent('game_viewed', { game_id: 'yadc', mode: 'free', tier: state.tier });
}

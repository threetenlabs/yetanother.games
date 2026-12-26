import {
  getAnalytics,
  isSupported,
  logEvent,
  setAnalyticsCollectionEnabled,
  setUserId,
  setUserProperties,
  type Analytics,
} from 'firebase/analytics';
import { ensureFirebaseApp, resolveFirebaseEnv } from './firebase.ts';

export type AnalyticsGameId = 'hub' | 'stats' | 'yass' | 'yarp' | 'yads' | 'yapp' | 'yadc';

export type AnalyticsEventName =
  | 'game_viewed'
  | 'game_switched'
  | 'stats_tab_viewed'
  | 'theme_changed'
  | 'locale_changed'
  | 'mode_changed'
  | 'tier_changed'
  | 'game_started'
  | 'game_completed'
  | 'game_restarted'
  | 'game_new_free_deal'
  | 'hint_used'
  | 'tutorial_opened'
  | 'tutorial_completed'
  | 'yesterday_solution_opened'
  | 'dotd_cta_shown'
  | 'dotd_cta_tapped'
  | 'sign_in_completed'
  | 'sign_in_failed'
  | 'profile_updated'
  | 'score_submitted'
  | 'share_game'
  | 'achievement_unlocked';

export type RawEventParams = Record<string, string | number | boolean | null | undefined>;

/**
 * Normalizes event parameters for GA4 / Firebase Analytics:
 *  - Drops null/undefined values
 *  - Converts booleans to `'true'`/`'false'` (matching Y.A.S.S. convention)
 *  - Truncates strings to 100 chars (GA4 parameter value limit)
 *  - Drops non-finite numbers
 */
export function sanitizeEventParams(
  params: RawEventParams
): Record<string, string | number> {
  const out: Record<string, string | number> = {};
  for (const [key, val] of Object.entries(params)) {
    if (val === null || val === undefined) continue;
    const cleanKey = key.slice(0, 40);
    if (typeof val === 'boolean') {
      out[cleanKey] = val ? 'true' : 'false';
    } else if (typeof val === 'number') {
      if (Number.isFinite(val)) out[cleanKey] = val;
    } else if (typeof val === 'string') {
      out[cleanKey] = val.slice(0, 100);
    }
  }
  return out;
}

export function isStandalonePwa(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return (
    Boolean(nav.standalone) ||
    Boolean(window.matchMedia?.('(display-mode: standalone)').matches)
  );
}

export function isAnalyticsDebugMode(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('analytics_debug') === '1';
}

export function shouldCollectAnalytics(): boolean {
  if (typeof window === 'undefined') return false;
  if (isAnalyticsDebugMode()) return true;
  return resolveFirebaseEnv() === 'prod';
}

let analyticsPromise: Promise<Analytics | null> | null = null;
let initialized = false;

async function ensureAnalytics(): Promise<Analytics | null> {
  if (typeof window === 'undefined') return null;
  if (!shouldCollectAnalytics()) return null;
  if (analyticsPromise) return analyticsPromise;

  analyticsPromise = (async () => {
    try {
      const supported = await isSupported();
      if (!supported) return null;
      const app = ensureFirebaseApp();
      const inst = getAnalytics(app);
      setAnalyticsCollectionEnabled(inst, true);
      if (!initialized) {
        initialized = true;
        const docLang = typeof document !== 'undefined' ? document.documentElement.lang || 'en' : 'en';
        const docTheme =
          typeof document !== 'undefined' ? document.documentElement.dataset.theme || 'light' : 'light';
        setUserProperties(inst, {
          surface: 'web',
          site: window.location.hostname || 'yetanother.games',
          is_pwa: isStandalonePwa() ? 'true' : 'false',
          ui_locale: docLang,
          ui_theme: docTheme,
        });
      }
      return inst;
    } catch {
      return null;
    }
  })();

  return analyticsPromise;
}

/**
 * Links signed-in web puzzle sessions to the player's shared Y.A.S.S. Firebase UID
 * so GA4 reports can measure cross-game retention across all 4 titles.
 */
export function identifyAnalyticsUser(
  uid: string | null,
  props?: { provider?: string }
): void {
  if (typeof window === 'undefined') return;
  if (isAnalyticsDebugMode()) {
    console.info('[analytics] identify', { uid: uid ? `${uid.slice(0, 6)}...` : null, ...props });
  }
  void ensureAnalytics().then((inst) => {
    if (!inst) return;
    try {
      setUserId(inst, uid);
      if (props?.provider) {
        setUserProperties(inst, { auth_provider: props.provider });
      }
    } catch {
      // ignore ad-blocker / browser privacy errors
    }
  });
}

/**
 * Logs a structured gameplay or funnel event to Firebase Analytics / GA4.
 * Always safe under SSR, unit tests, offline mode, and ad blockers.
 */
export function trackGameEvent(
  name: AnalyticsEventName,
  params: RawEventParams = {}
): void {
  if (typeof window === 'undefined') return;
  const docLang = typeof document !== 'undefined' ? document.documentElement.lang || 'en' : 'en';
  const docTheme =
    typeof document !== 'undefined' ? document.documentElement.dataset.theme || 'light' : 'light';
  const clean = sanitizeEventParams({
    surface: 'web',
    site: window.location.hostname || 'yetanother.games',
    is_pwa: isStandalonePwa(),
    ui_locale: docLang,
    ui_theme: docTheme,
    ...params,
  });

  if (isAnalyticsDebugMode()) {
    console.info(`[analytics] ${name}`, clean);
  }

  void ensureAnalytics().then((inst) => {
    if (!inst) return;
    try {
      logEvent(inst, name, clean);
    } catch {
      // ignore blocked analytics beacons
    }
  });
}

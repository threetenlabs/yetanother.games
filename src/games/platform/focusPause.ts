/**
 * Shared NYT-Crossword-style focus-loss auto-pause watcher for Three Ten Labs games.
 * - Immediately pauses when the tab/app becomes hidden (`visibilitychange`).
 * - Gently pauses after a short grace period (~1s) when the browser window loses focus
 *   (`window.blur`), cancelling automatically if focus returns before the grace window.
 * - Never fires if `shouldPause()` returns false (e.g., solved, not started, sign-in popup, or modal open).
 */
export interface FocusPauseOptions {
  shouldPause: () => boolean;
  onPause: (reason: 'visibility' | 'blur') => void;
  blurGraceMs?: number;
}

export function watchFocusPause(opts: FocusPauseOptions): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }

  const graceMs = opts.blurGraceMs ?? 1000;
  let blurTimer: number | null = null;

  const clearBlurTimer = () => {
    if (blurTimer !== null) {
      window.clearTimeout(blurTimer);
      blurTimer = null;
    }
  };

  const handleVisibility = () => {
    if (document.hidden) {
      clearBlurTimer();
      if (opts.shouldPause()) {
        opts.onPause('visibility');
      }
    }
  };

  const handleBlur = () => {
    clearBlurTimer();
    if (!opts.shouldPause()) return;
    blurTimer = window.setTimeout(() => {
      blurTimer = null;
      if (!document.hasFocus() && opts.shouldPause()) {
        opts.onPause('blur');
      }
    }, graceMs);
  };

  const handleFocus = () => {
    clearBlurTimer();
  };

  document.addEventListener('visibilitychange', handleVisibility);
  window.addEventListener('blur', handleBlur);
  window.addEventListener('focus', handleFocus);

  return () => {
    clearBlurTimer();
    document.removeEventListener('visibilitychange', handleVisibility);
    window.removeEventListener('blur', handleBlur);
    window.removeEventListener('focus', handleFocus);
  };
}

/**
 * Keeps a thumb on the game card from scrolling the page.
 *
 * The board itself already sets `touch-action: none`, but on a phone the rest of the
 * card (goal strip, metrics, buttons, puck bar, board footer) sits right where a thumb
 * rests, so a slightly-off swipe dragged the whole page (and on iOS the address bar
 * with it). This marks the game's page section with `data-stage-locked` while the
 * card fits on screen, and the game's CSS turns page panning off across the card.
 * Everything outside the card (site header, mode tabs, side panel, the guide and FAQ
 * below) still scrolls normally, so the rest of the site stays one swipe away.
 *
 * The lock only applies while the card fits the viewport: on a short screen (a phone
 * in landscape) part of the card would otherwise be unreachable, so there the old
 * behaviour stands and only the board blocks scrolling. Two fingers always pass
 * through, so pinch-zoom still works.
 */

/** True when `el` or an ancestor up to `root` sets `touch-action: none` (the boards do). */
function insideNoPan(el: Element, root: Element): boolean {
  for (let n: Element | null = el; n && n !== root; n = n.parentElement) {
    if (getComputedStyle(n).touchAction === 'none') return true;
  }
  return false;
}

export const STAGE_LOCK_ATTR = 'data-stage-locked';

/** Room left for something outside the card to grab, so the page never becomes all-card. */
export const STAGE_LOCK_MIN_FREE_PX = 24;

/** True when a card of `stageHeight` fits a `viewportHeight` screen with room to spare. */
export function stageFitsViewport(stageHeight: number, viewportHeight: number): boolean {
  if (!(stageHeight > 0) || !(viewportHeight > 0)) return false;
  return stageHeight + STAGE_LOCK_MIN_FREE_PX <= viewportHeight;
}

/**
 * Watches `root` (the game's mount point, re-rendered wholesale) and toggles
 * `data-stage-locked` on `host` whenever the card inside it starts or stops fitting.
 *
 * CSS alone is not enough on iOS Safari: YAPP swaps the board's SVG under the finger on
 * every step of a drag, and once the touched node has left the document Safari can let
 * the rest of the gesture pan the page. So a touch that starts on a locked card also
 * cancels its own `touchmove`s, on the touched node itself (a detached node still gets
 * them, but they no longer bubble) and on the window. Cancelling `touchmove` stops
 * scrolling without touching taps or pointer events, which the games play on.
 *
 * Fit is measured against the small viewport height (`100svh`, Safari's toolbars
 * showing), which does not change as the toolbars collapse and expand; measuring the
 * live height let the lock flicker on and off mid-game.
 *
 * Returns a function that stops watching and removes the lock.
 */
export function watchStageScrollLock(root: HTMLElement, host: HTMLElement, stageSelector: string): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return () => {};

  const probe = document.createElement('div');
  probe.setAttribute('aria-hidden', 'true');
  probe.style.cssText =
    'position:fixed;top:0;left:0;width:0;height:100vh;height:100svh;visibility:hidden;pointer-events:none;';
  document.body.appendChild(probe);
  const viewportHeight = () => probe.getBoundingClientRect().height || window.innerHeight;

  let locked = false;
  let touching = false;
  let pendingUpdate = false;

  const update = () => {
    // Never flip the lock under a finger; settle it once the touch ends.
    if (touching) {
      pendingUpdate = true;
      return;
    }
    const stage = root.querySelector<HTMLElement>(stageSelector);
    locked = !!stage && stageFitsViewport(stage.getBoundingClientRect().height, viewportHeight());
    if (locked) host.setAttribute(STAGE_LOCK_ATTR, '');
    else host.removeAttribute(STAGE_LOCK_ATTR);
  };

  const cancel = (e: TouchEvent) => {
    if (e.cancelable) e.preventDefault();
  };
  let touchedNode: EventTarget | null = null;

  const endTouch = () => {
    touchedNode?.removeEventListener('touchmove', cancel as EventListener);
    touchedNode?.removeEventListener('touchend', onTouchEnd as EventListener);
    touchedNode?.removeEventListener('touchcancel', onTouchEnd as EventListener);
    touchedNode = null;
    window.removeEventListener('touchmove', cancel);
    touching = false;
    if (pendingUpdate) {
      pendingUpdate = false;
      update();
    }
  };

  const onTouchStart = (e: TouchEvent) => {
    // A touch whose end we never heard (its node was re-rendered away) must not
    // leave the page blocked: every new gesture starts clean.
    endTouch();
    // A second finger means a pinch: let it zoom.
    if (e.touches.length > 1) return;
    touching = true;
    const target = e.target;
    if (!(target instanceof Element) || !root.contains(target)) return;
    // On a locked card, any touch on it; otherwise (card taller than the screen) only
    // touches on something that already opts out of panning, like the board.
    if (!(locked && target.closest(stageSelector)) && !insideNoPan(target, root)) return;
    touchedNode = target;
    target.addEventListener('touchmove', cancel as EventListener, { passive: false });
    // If the node is re-rendered away, its touchend stops bubbling to the document.
    target.addEventListener('touchend', onTouchEnd as EventListener, { passive: true });
    target.addEventListener('touchcancel', onTouchEnd as EventListener, { passive: true });
    window.addEventListener('touchmove', cancel, { passive: false });
  };

  const onTouchEnd = (e: TouchEvent) => {
    if (e.touches.length === 0) endTouch();
  };

  // The card is replaced on every render, so watch the mount point's size instead of the card.
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
  ro?.observe(root);
  window.addEventListener('resize', update);
  document.addEventListener('touchstart', onTouchStart, { capture: true, passive: true });
  document.addEventListener('touchend', onTouchEnd, { capture: true, passive: true });
  document.addEventListener('touchcancel', onTouchEnd, { capture: true, passive: true });
  update();

  return () => {
    endTouch();
    ro?.disconnect();
    window.removeEventListener('resize', update);
    document.removeEventListener('touchstart', onTouchStart, { capture: true });
    document.removeEventListener('touchend', onTouchEnd, { capture: true });
    document.removeEventListener('touchcancel', onTouchEnd, { capture: true });
    probe.remove();
    host.removeAttribute(STAGE_LOCK_ATTR);
  };
}

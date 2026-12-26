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
 * behaviour stands and only the board blocks scrolling.
 */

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
 * Returns a function that stops watching and removes the lock.
 */
export function watchStageScrollLock(root: HTMLElement, host: HTMLElement, stageSelector: string): () => void {
  if (typeof window === 'undefined') return () => {};

  const viewportHeight = () => window.visualViewport?.height ?? window.innerHeight;

  const update = () => {
    const stage = root.querySelector<HTMLElement>(stageSelector);
    const fits = !!stage && stageFitsViewport(stage.getBoundingClientRect().height, viewportHeight());
    if (fits) host.setAttribute(STAGE_LOCK_ATTR, '');
    else host.removeAttribute(STAGE_LOCK_ATTR);
  };

  // The card is replaced on every render, so watch the mount point's size instead of the card.
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
  ro?.observe(root);
  window.addEventListener('resize', update);
  window.visualViewport?.addEventListener('resize', update);
  update();

  return () => {
    ro?.disconnect();
    window.removeEventListener('resize', update);
    window.visualViewport?.removeEventListener('resize', update);
    host.removeAttribute(STAGE_LOCK_ATTR);
  };
}

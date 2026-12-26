import { useSyncExternalStore } from 'react';

/*
 * Every laptop section is drawn on a fixed 1440×900 board, like the approved designs.
 * The board is scaled so one section fills one screen: by the window's height, or by its
 * width when the window is narrower than the board. Extra width on wide screens is handed
 * to the section as --bleed, which its backgrounds use to reach the edges.
 */
export const W = 1440;
export const H = 900;

function measure() {
  const w = document.documentElement.clientWidth;
  const h = window.innerHeight;
  let k = h / H;
  if (w / k < W) k = w / W;
  const bleed = Math.max(0, (w / k - W) / 2);
  return `${k}|${bleed}`;
}

function subscribe(cb) {
  window.addEventListener('resize', cb);
  return () => window.removeEventListener('resize', cb);
}

export function useStageFit() {
  const snap = useSyncExternalStore(subscribe, measure, () => '1|0');
  const [k, bleed] = snap.split('|').map(Number);
  return { k, bleed };
}

const MOBILE = '(max-width: 899px)';
function subscribeMobile(cb) {
  const mq = window.matchMedia(MOBILE);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
}

/** True on phones and narrow tablets, where the sections use their mobile layouts. */
export function useIsMobile() {
  return useSyncExternalStore(
    subscribeMobile,
    () => window.matchMedia(MOBILE).matches,
    () => false,
  );
}

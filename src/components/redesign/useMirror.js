import { useLayoutEffect } from 'react';

/*
 * Arabic on the laptop boards. Each board is drawn at fixed positions, so instead of rewriting
 * every position, the whole board is mirrored (.rd-board, scale: -1 1) and then everything that
 * must not read backwards is turned back the right way, in place:
 *  - the outermost element around each piece of text, and form fields and the logo,
 *  - photos (some show signage), except the hero's painting, which is one mirrored composition,
 *  - a few self-contained blocks, turned back whole: the project tour (so its hotspots line up)
 *    and the stats counters (each digit is its own element).
 * Turned-back elements get [data-uf]; index.css flips them and sets them right-to-left.
 */
const BLOCKS = '.rd-about .tour, .rd-stats .big';
const OWN = 'input, textarea, select, img[src*="logo"]';

function hasOwnText(el) {
  for (const n of el.childNodes) if (n.nodeType === 3 && /\S/.test(n.data)) return true;
  return false;
}

function collect(el, out) {
  for (const child of el.children) {
    if (child.namespaceURI === 'http://www.w3.org/2000/svg') continue; // icons mirror with the board
    const photo =
      (child.tagName === 'IMG' || child.tagName === 'VIDEO') && !child.closest('.rd-hero');
    if (child.matches(BLOCKS) || hasOwnText(child) || child.matches(OWN) || photo) out.add(child);
    else collect(child, out);
  }
}

function mark(board) {
  const want = new Set();
  collect(board, want);
  board
    .querySelectorAll('[data-uf]')
    .forEach((el) => want.has(el) || el.removeAttribute('data-uf'));
  // An inline element cannot be flipped, so it is flipped as an inline-block ('i').
  want.forEach((el) => {
    if (el.hasAttribute('data-uf')) return;
    el.setAttribute('data-uf', getComputedStyle(el).display === 'inline' ? 'i' : '');
  });
}

export function useMirror(ref, on) {
  useLayoutEffect(() => {
    const board = ref.current;
    if (!board) return undefined;
    if (!on) {
      board.querySelectorAll('[data-uf]').forEach((el) => el.removeAttribute('data-uf'));
      return undefined;
    }
    mark(board);
    let raf = 0;
    const mo = new MutationObserver(() => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        mark(board);
      });
    });
    mo.observe(board, { childList: true, characterData: true, subtree: true });
    return () => {
      mo.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [ref, on]);
}

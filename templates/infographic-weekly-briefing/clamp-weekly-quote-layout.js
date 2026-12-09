// v3.10.63 — protection area for «النص البارز» (Hasan: "a protection area so no text hits or
// overlaps another text or box … 20px"; choice: stop the sliders only).
//
// Takes the requested slider values { scale, x, y } (percent) and returns the closest values
// that keep the quote's TEXT at least 20 px from the speaker block
// (portrait + title / name / position) beside it, the white card band below and the canvas
// edge on the open side, and 10 px from the headline above (stacked lines). Bigger size is reduced 1 % at a time until the quote fits where it
// stands; it is never pushed below 100 % (or below what was asked, if that is smaller).
//
// Text that is already too long at its normal place is NOT moved or shrunk here — the
// default position (no move, 100 %) is always allowed; the panel warning reports it instead.
// Leaves the quote column's CSS variables at the returned values.
import { getWeeklySafeAreaBoxes } from './get-weekly-safe-area-boxes.js';

export function clampWeeklyQuoteLayout(requested) {
  const GAP = 20;
  const column = document.querySelector('.quote-column');
  const canvas = document.getElementById('infographicCanvas') || document.querySelector('.canvas');
  const want = { scale: requested.scale, x: requested.x, y: requested.y };
  if (!column || !canvas) return { ...want, limited: false };

  const setVars = (s, x, y) => {
    column.style.setProperty('--qna-quote-scale', String(s / 100));
    column.style.setProperty('--qna-quote-x', String(x));
    column.style.setProperty('--qna-quote-y', String(y));
  };
  const c = canvas.getBoundingClientRect();
  const floor = Math.min(want.scale, 100);
  let result = null;

  for (let s = want.scale; s >= floor; s--) {
    setVars(s, 0, 0);
    const b = getWeeklySafeAreaBoxes();
    const q = b.quote;
    if (!q) { result = { ...want, scale: s }; break; }
    const col = column.getBoundingClientRect();
    const W = col.width || 1, H = col.height || 1;

    let dxLo = c.left + GAP - q.left, dxHi = c.right - GAP - q.right;
    if (b.speaker) {
      const speakerOnRight = (b.speaker.left + b.speaker.right) / 2 > (q.left + q.right) / 2;
      if (speakerOnRight) dxHi = b.speaker.left - GAP - q.right;
      else dxLo = b.speaker.right + GAP - q.left;
    }
    // Under the headline the stacked-lines gap applies (10 px), as in find-weekly-safe-area-collisions.js.
    const dyLo = (b.headline ? b.headline.bottom + 10 : c.top + GAP) - q.top;
    const dyHi = (b.band1 ? b.band1.top : c.bottom) - GAP - q.bottom;
    const clear = dxLo <= 0 && dxHi >= 0 && dyLo <= 0 && dyHi >= 0;
    if (!clear && s > floor) continue;

    const xLo = Math.ceil(Math.min(dxLo, 0) / W * 100), xHi = Math.floor(Math.max(dxHi, 0) / W * 100);
    const yLo = Math.ceil(Math.min(dyLo, 0) / H * 100), yHi = Math.floor(Math.max(dyHi, 0) / H * 100);
    result = {
      scale: s,
      x: Math.min(Math.max(want.x, xLo), xHi),
      y: Math.min(Math.max(want.y, yLo), yHi)
    };
    break;
  }
  if (!result) result = { ...want, scale: floor, x: 0, y: 0 };
  result.x = result.x || 0;
  result.y = result.y || 0;
  setVars(result.scale, result.x, result.y);
  result.limited = result.scale !== want.scale || result.x !== want.x || result.y !== want.y;
  return result;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.clampQuoteLayout = clampWeeklyQuoteLayout;
}

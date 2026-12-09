// v3.10.63 — size and position of «النص البارز» (the highlighted quote) in الإحاطة الأسبوعية.
// Shared by the Arabic template and its English / LTR edition (both load this file).
//
// Reads three values (set by the panel sliders, see render-infographic-text-controls.js):
//   highlightQuoteScale  80..120  font size in percent (blank → 100)
//   highlightQuoteX     -20..20   move right (+) / left (−) by % of the quote box's own width
//   highlightQuoteY     -20..20   move down (+) / up (−) by % of the quote box's own height
// then keeps them inside the protection area (clamp-weekly-quote-layout.js: 20 px from the
// headline, the speaker block, the card band and the canvas edge). The values actually used
// are published as window.QNA._textControlsApplied.highlightQuote so the panel sliders can
// stop where the quote stopped. weekly-text-controls.css turns the CSS variables into
// font-size / line-height and a translate.
//
// The export renders this page from the URL and never calls setAll(), so on load (and again
// once the fonts are ready, since the measurement depends on them) the values are also read
// from the `infographicFields` URL parameter.
import { clampWeeklyQuoteLayout } from './clamp-weekly-quote-layout.js';

export function setWeeklyQuoteLayout(values) {
  const column = document.querySelector('.quote-column');
  if (!column) { console.warn('[QNA] setWeeklyQuoteLayout: .quote-column missing'); return; }
  const v = values || {};
  const pick = (raw, fallback, min, max) => {
    const n = Number(raw);
    if (raw === '' || raw === null || raw === undefined || !Number.isFinite(n)) return fallback;
    return Math.round(Math.min(max, Math.max(min, n)));
  };
  const requested = {
    scale: pick(v.highlightQuoteScale, 100, 80, 120),
    x: pick(v.highlightQuoteX, 0, -20, 20),
    y: pick(v.highlightQuoteY, 0, -20, 20)
  };
  const applied = clampWeeklyQuoteLayout(requested);
  window.QNA = window.QNA || {};
  window.QNA._textControlsApplied = window.QNA._textControlsApplied || {};
  window.QNA._textControlsApplied.highlightQuote = {
    Scale: applied.scale, X: applied.x, Y: applied.y, limited: applied.limited
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.setQuoteLayout = setWeeklyQuoteLayout;
  let initial = window.QNA._quoteLayout;
  if (!initial) {
    try { initial = JSON.parse(new URLSearchParams(location.search).get('infographicFields') || 'null'); } catch (_) { initial = null; }
  }
  const run = () => setWeeklyQuoteLayout(window.QNA._quoteLayout || initial || {});
  run();
  // The protection area measures the texts around the quote, so it must run again once the
  // OTHER modules have laid them out (e.g. «المنصب» in 5-word lines — before that it is one long
  // line that would wrongly push the quote back to 100 %) and once the fonts are in. The page's
  // `load` event comes after every module script; fonts.ready after that covers late fonts.
  const settle = () => { run(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(run); };
  if (document.readyState === 'complete') settle();
  else window.addEventListener('load', settle, { once: true });
}

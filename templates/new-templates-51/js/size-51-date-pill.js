// v3.14.276 (Hasan, 2026-12-26) — the date of the 51 templates has ONE size in every language (16.5px). A longer date
// (German, English …) widens its background instead of shrinking; the text stands exactly in the middle of it.
// The extra width grows away from the page edge: --date-pill-grow, used in template.html.
// The vertical middle is measured on the digits with this computer's own font numbers, so Windows, Mac and the
// server's export agree (before: a fixed 5px, plus 3px on Windows).
window.QNA.size51DatePill = function size51DatePill(box) {
  if (!box || !box.textContent.trim()) return;
  const WIDTH = 186;
  const SIDE = 15;
  const s = box.style;
  s.fontSize = '16.5px';
  s.whiteSpace = 'nowrap';
  s.padding = `0 ${SIDE}px`;
  const range = document.createRange();
  range.selectNodeContents(box);
  const width = Math.max(WIDTH, Math.ceil(range.getBoundingClientRect().width + 2 * SIDE));
  s.width = width + 'px';
  s.setProperty('--date-pill-grow', (width - WIDTH) + 'px');

  const css = getComputedStyle(box);
  const ctx = document.createElement('canvas').getContext('2d');
  ctx.font = `${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
  const m = ctx.measureText('0');
  const text = range.getBoundingClientRect();
  const frame = box.getBoundingClientRect();
  const digitsMiddle = text.top + m.fontBoundingBoxAscent - m.actualBoundingBoxAscent / 2;
  const move = frame.top + frame.height / 2 - digitsMiddle;
  s.padding = ''; // from here the template's own rule, with the measured values
  if (!Number.isFinite(move)) return;
  s.setProperty('--date-pad-top', (move > 0 ? 2 * move : 0) + 'px');
  s.setProperty('--date-pad-bottom', (move < 0 ? -2 * move : 0) + 'px');
};

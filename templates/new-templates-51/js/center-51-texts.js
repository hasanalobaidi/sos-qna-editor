// v3.14.277 (Hasan, 2026-12-26) — the subtitle (T2) and the main text of the 51 templates stand exactly in the middle of
// their backgrounds: the space above the letters equals the space below them. It is measured on the real letters with this
// computer's own font numbers, so Mac, Windows and the server's export agree (before: fixed 5px / 7px corrections).
// The two sliders still move the text up or down from that middle.
window.QNA.center51Texts = function center51Texts() {
  const root = document.documentElement.style;
  const ctx = document.createElement('canvas').getContext('2d');
  const inkOf = (el) => {
    if (!el.textContent.trim()) return null;
    const css = getComputedStyle(el);
    ctx.font = `${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
    ctx.direction = css.direction;
    const range = document.createRange();
    range.selectNodeContents(el);
    const m = ctx.measureText(el.textContent);
    const baseline = range.getBoundingClientRect().top + m.fontBoundingBoxAscent;
    return { top: baseline - m.actualBoundingBoxAscent, bottom: baseline + m.actualBoundingBoxDescent };
  };
  const center = (box, mover, parts, name) => {
    if (!box || !mover || !box.getClientRects().length) return;
    const kept = mover.style.transform;
    mover.style.transform = 'none';
    const inks = parts.map(inkOf).filter(Boolean);
    const frame = box.getBoundingClientRect();
    mover.style.transform = kept;
    if (!inks.length) return;
    const middle = (Math.min(...inks.map((i) => i.top)) + Math.max(...inks.map((i) => i.bottom))) / 2;
    const move = frame.top + frame.height / 2 - middle;
    if (Number.isFinite(move)) root.setProperty(name, move.toFixed(2) + 'px');
  };
  const t2 = document.getElementById('t2Background');
  const t2Text = t2 && t2.querySelector('.t2-text');
  center(t2, t2Text, [t2Text], '--t2-center');
  const text = document.getElementById('headlineText');
  center(document.getElementById('headline'), text, text ? [...text.querySelectorAll('.headline-line')] : [], '--headline-center');
};

// v3.14.98 — Paint the digits of one already-drawn text line in their own colour (layer.digitColor; Doha Forum main
// text, Hasan 2026-12-04: «let any digits be in turquoise colour in the main text only»).
//
// Canvas has no per-character colour, and in an Arabic line a number is re-ordered by the bidi algorithm, so its
// place cannot be measured along the string. The browser's own text layout is asked instead: the line is laid out
// once in a hidden <span> with the same font, size, direction and letter spacing, a Range over every number gives
// its on-screen box (plus the canvas letter spacing of the characters left of it), and the line is drawn a second time in the digit colour, clipped to those boxes. A number's
// inner separators (2,000 · 3.5 · ٢٫٥) take the colour too. No DOM (node tests) → nothing is drawn.
export function drawTextLineDigitColor(ctx, line, layer, size, dir, color) {
  if (!color || typeof document === 'undefined' || !/[0-9٠-٩۰-۹]/.test(line.text)) return;
  const span = document.createElement('span');
  span.textContent = line.text;
  span.dir = dir;
  // Laid out WITHOUT letter spacing: canvas adds it after every non-Arabic character (spaces, digits, Latin) but never
  // inside a joined Arabic word, while the DOM adds none to Arabic text — so it is added back below, per character.
  span.style.cssText = `position:fixed;left:0;top:-10000px;visibility:hidden;white-space:pre;font:${size}px '${layer.fontFamily || 'DINNextArabic-Bold'}';`
    + `letter-spacing:0;direction:${dir};unicode-bidi:isolate;`;
  document.body.appendChild(span);
  try {
    const node = span.firstChild;
    const origin = span.getBoundingClientRect().left;
    const spacing = parseFloat(ctx.letterSpacing) || 0;
    // Visual left edge of every character that canvas spaces (anything that is not Arabic script).
    const spacedLefts = [];
    if (spacing) {
      for (let i = 0; i < line.text.length; i++) {
        if (/\p{Script=Arabic}/u.test(line.text[i]) && !/[0-9\u0660-\u0669\u06F0-\u06F9]/.test(line.text[i])) continue;
        const r = document.createRange();
        r.setStart(node, i);
        r.setEnd(node, i + 1);
        const box = r.getBoundingClientRect();
        if (box.width > 0 || line.text[i] === ' ') spacedLefts.push(box.left - origin);
      }
    }
    const re = /[0-9٠-٩۰-۹]+(?:[.,٫٬][0-9٠-٩۰-۹]+)*/g;
    const boxes = [];
    let m;
    while ((m = re.exec(line.text))) {
      const range = document.createRange();
      range.setStart(node, m.index);
      range.setEnd(node, m.index + m[0].length);
      for (const r of range.getClientRects()) {
        if (!(r.width > 0)) continue;
        const left = r.left - origin;
        const before = spacedLefts.filter(x => x < left - 0.5).length;
        boxes.push([left + spacing * before, r.width + spacing * m[0].length]);
      }
    }
    if (!boxes.length) return;
    ctx.save();
    ctx.beginPath();
    for (const [left, width] of boxes) ctx.rect(line.drawX + left, line.baselineY - size * 1.5, width, size * 2.2);
    ctx.clip();
    ctx.fillStyle = color;
    ctx.fillText(line.text, line.drawX, line.baselineY);
    ctx.restore();
  } finally {
    span.remove();
  }
}

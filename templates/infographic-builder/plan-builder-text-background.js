// v3.11.61 — Hasan (2026-10-20): a text on its own background keeps its font size; the background follows the text.
// Pure calculation (no DOM), unit pixels. One-line designs: the height stays and the WIDTH follows the text
// (centred text grows both sides, right-aligned keeps its right edge, left-aligned its left edge). Several lines,
// or a one-line text wider than maxW: the width stays and the HEIGHT follows the number of lines, downwards.
// With the design's own sample text nothing changes. Input:
//   bg { x, y, w, h }      the background box      text { x, y, w }  the text frame
//   align, lead, oneLine   from the design         defaultW / textW  natural one-line widths (sample / current)
//   defaultLines / lines   wrapped line counts in the design width (sample / current)          maxW  widest background
// Returns { mode: 'none' | 'width' | 'height', bg, textX, textW, a, b, dy }:
//   a / b = the kept band at the start / end of the background picture (left / right for width, top / bottom for
//   height), in the picture's own design pixels; the band between them is stretched / repeated. dy = height change.
export function planBuilderTextBackground(input) {
  const none = { mode: 'none', dy: 0 };
  const n = input || {};
  const bg = n.bg, text = n.text;
  if (!bg || !text || !(bg.w > 0) || !(bg.h > 0) || !(text.w > 0) || !(n.lead > 0)) return none;
  const heightPlan = () => {
    const sampleLines = Math.max(1, Math.round(n.defaultLines) || 1);
    const lines = Math.max(1, Math.round(n.lines) || 1);
    const dy = (lines - sampleLines) * n.lead;
    if (Math.abs(dy) < 0.5) return none;
    let a, b;
    if (sampleLines > 1) {
      a = Math.min(bg.h - 2, Math.max(1, text.y - bg.y + n.lead)); // down to the end of the first line
      b = Math.max(1, bg.h - a - (sampleLines - 1) * n.lead);
      if (a + b >= bg.h) b = Math.max(1, bg.h - a - 2);
    } else {
      a = bg.h / 2 - 1; b = bg.h / 2 - 1; // one-line design pushed to several lines: repeat its middle row
    }
    const h = Math.max(a + b, bg.h + dy);
    return { mode: 'height', bg: { x: bg.x, y: bg.y, w: bg.w, h }, textX: text.x, textW: text.w, a, b, dy: h - bg.h };
  };
  if (!n.oneLine) return heightPlan();
  const sample = Math.min(n.defaultW > 0 ? n.defaultW : text.w, text.w);
  let dw = (n.textW > 0 ? n.textW : sample) - sample;
  dw = Math.max(dw, -(text.w - 1)); // never narrower than the two kept ends
  if (n.maxW > 0 && bg.w + dw > n.maxW) return heightPlan();
  if (Math.abs(dw) < 0.5) return none;
  const shift = n.align === 'center' ? dw / 2 : (n.align === 'left' ? 0 : dw);
  const a = Math.max(0, text.x - bg.x), b = Math.max(0, bg.x + bg.w - (text.x + text.w));
  return { mode: 'width', bg: { x: bg.x - shift, y: bg.y, w: bg.w + dw, h: bg.h }, textX: text.x - shift, textW: text.w + dw, a, b, dy: 0 };
}

import { measureTextLayerLines } from '../image-editor/measure-text-layer-lines.js';

// v3.14.100 — Doha Forum gap balance (Hasan, 2026-12-04): «the upper gap between the T2 and the main text should never
// be more than the gap between the main text and the footer; the lower gap may be bigger». Measured on the REAL wrapped
// and shrunk main text (letter ink, not the text box), after every change of photo, text, size or manual move, so the
// preview and every export follow it. When the upper gap is bigger, the main text moves up until both gaps are equal
// (its box keeps its lower edge, so the text is not shrunk again). Opt-in: meta.headlineGap.footerTop (Doha 1282 =
// top of the footer line). Returns the layers unchanged for every other template.
export function balanceDohaForumHeadlineGaps(meta, layers, scale = 1) {
  const footerTop = meta && meta.headlineGap && Number(meta.headlineGap.footerTop);
  if (!(footerTop > 0) || typeof document === 'undefined' || !Array.isArray(layers)) return layers;
  const headline = layers.find(layer => layer && layer.type === 'text' && layer.fieldName === 'headline');
  // v3.14.103 T2 hidden: the upper gap is measured from the photo's lower edge (or the logo box in logo mode).
  const badge = layers.find(layer => layer && String(layer.id || '').endsWith('badge-bg'))
    || layers.find(layer => layer && layer.templateRole === 'image-slot');
  if (!headline || !badge || !String(headline.text || '').trim()) return layers;
  const ctx = document.createElement('canvas').getContext('2d');
  const layout = measureTextLayerLines(ctx, headline, scale);
  if (!layout.lines || !layout.lines.length) return layers;
  const k = scale || 1;
  let inkTop = Infinity;
  let inkBottom = -Infinity;
  for (const line of layout.lines) {
    const m = ctx.measureText(line.text);
    inkTop = Math.min(inkTop, (line.baselineY - (m.actualBoundingBoxAscent || layout.size * 0.75)) / k);
    inkBottom = Math.max(inkBottom, (line.baselineY + (m.actualBoundingBoxDescent || layout.size * 0.25)) / k);
  }
  const upper = inkTop - (Number(badge.y) + Number(badge.height));
  const lower = footerTop - inkBottom;
  if (!(upper > lower)) return layers;
  const shift = Math.ceil((upper - lower) / 2);
  return layers.map(layer => (layer === headline
    ? { ...layer, y: layer.y - shift, height: (Number(layer.height) || 0) + shift, gapBalanceShift: shift }
    : layer));
}

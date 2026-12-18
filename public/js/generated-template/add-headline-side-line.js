import { measureTextLayerLines } from '../image-editor/measure-text-layer-lines.js';

// v3.14.95 — Doha Forum 2026 news: the vertical side line with a small dot beside the main title (Hasan's approved
// sample, 2026-12-04). Opt-in with meta.headlineSideLine = { color, gap, width, dot }. Measured from the REAL wrapped
// headline after the fit-to-box shrink: the line sits `gap` px outside the widest line (right in Arabic, left in
// LTR), starts at the middle of the first line (dot there) and fades out at the middle of the last line.
export function addHeadlineSideLine(meta, layers, scale = 1, isLtr = false) {
  const opts = meta && meta.headlineSideLine;
  if (!opts || typeof document === 'undefined') return layers;
  const headline = layers.find(layer => layer && layer.type === 'text' && layer.fieldName === 'headline');
  if (!headline || !String(headline.text || '').trim()) return layers;
  const ctx = document.createElement('canvas').getContext('2d');
  const layout = measureTextLayerLines(ctx, headline, scale);
  if (!layout.lines || !layout.lines.length) return layers;
  const k = scale || 1;
  const lineMiddle = line => (line.baselineY - layout.size * 0.3) / k;
  const top = lineMiddle(layout.lines[0]);
  const bottom = Math.max(top + 60, lineMiddle(layout.lines[layout.lines.length - 1]));
  const gap = opts.gap != null ? opts.gap : 36;
  const width = opts.width || 4;
  const dot = opts.dot || 16;
  const left = Math.min(...layout.lines.map(line => line.drawX)) / k;
  const right = Math.max(...layout.lines.map(line => line.drawX + line.width)) / k;
  const x = isLtr ? Math.max(20, left - gap - width) : Math.min(1060 - width, right + gap);
  const color = opts.color || '#0097AF';
  const base = { type: 'shape', scale: 100, fitScale: 1, rotate: 0, opacity: 100, fillColor: color, fillOpacity: 100, strokeWidth: 0, templateRole: 'fixed-element' };
  return layers.concat([
    { ...base, id: 'df-headline-side-line', shapeType: 'rectangle', x, y: top, width, height: bottom - top,
      originalWidth: width, originalHeight: bottom - top, borderRadius: 0, featherBottom: 75 },
    { ...base, id: 'df-headline-side-dot', shapeType: 'circle', x: x + width / 2 - dot / 2, y: top - dot / 2, width: dot, height: dot,
      originalWidth: dot, originalHeight: dot, borderRadius: 50 } // shape radius is a % (50 = circle)
  ]);
}

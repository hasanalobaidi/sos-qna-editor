import { detectTextDirection } from './detect-text-direction.js';
import { applyKashidaTextPreview } from './apply-kashida-text-preview.js';

// Pushes a text layer's character and paragraph values onto its DOM element.
//
// This is the single place the preview reads the text model, so every panel
// control can simply mutate the layer and call this. The export renderer will read
// the same fields, which is what keeps preview and PNG in agreement.
export function applyTextLayerStyles(layer) {
  if (!layer || layer.type !== 'text' || !layer.textEl) return;
  const el = layer.textEl;
  const dir = layer.direction === 'auto' ? detectTextDirection(layer.text) : layer.direction;

  el.style.fontFamily = `'${layer.fontFamily}', system-ui, sans-serif`;
  el.style.fontSize = `${layer.fontSize}px`;
  el.style.color = layer.color;
  el.style.letterSpacing = `${layer.letterSpacing}px`;
  el.style.lineHeight = String(layer.lineHeight);
  el.style.textTransform = layer.textTransform || 'none';
  el.style.textDecoration = layer.underline ? 'underline' : 'none';

  el.dir = dir;
  // 'start'/'end' resolve against the text's own direction, so one value works for
  // both scripts instead of branching on language.
  el.style.textAlign = layer.align;
  el.style.textIndent = `${layer.firstLineIndent}px`;
  el.style.paddingTop = `${layer.spaceBefore}px`;
  el.style.paddingBottom = `${layer.spaceAfter}px`;

  // Last, because it may override textAlign: Arabic justification is done with kashida here,
  // not by stretching word gaps, and the two must not both be applied.
  applyKashidaTextPreview(layer);
}

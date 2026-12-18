// One editable text box, placed at the InDesign frame (insets removed). The vertical
// position is corrected after the fonts load (fit-builder-text.js).
export function createBuilderText(spec) {
  const el = document.createElement('div');
  el.className = `builder-text f-${spec.font}` + (spec.lines === 1 ? ' is-one-line' : '');
  el.dataset.key = spec.key;
  // InDesign's Arabic composer squeezes a full line a little; the browser cannot, so every
  // frame gets a little more room (on the left for right-aligned text, both sides when centred).
  const extra = Math.max(6, spec.box[2] * 0.02);
  const shiftLeft = spec.align === 'center' ? extra / 2 : (spec.align === 'left' ? 0 : extra);
  el.style.left = (spec.box[0] - shiftLeft) + 'px';
  el.style.top = spec.box[1] + 'px';
  el.style.width = (spec.box[2] + extra) + 'px';
  el.style.fontSize = spec.size + 'px';
  el.style.lineHeight = spec.lead + 'px';
  el.style.color = spec.color;
  el.style.textAlign = spec.align;
  if (spec.align === 'justify') el.style.textAlignLast = 'right';
  el.__spec = spec;
  return el;
}

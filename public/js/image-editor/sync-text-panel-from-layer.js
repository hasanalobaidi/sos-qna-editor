import { detectTextDirection } from './detect-text-direction.js';

// Fills the Character and Paragraph controls from the selected layer.
//
// Visibility is NOT decided here — apply-panel-visibility-for-layer.js owns that
// for every panel uniformly. This only loads values, because without it the
// panels would keep whatever the previously selected text layer had and the next
// edit would silently apply that stale value to the new layer.
export function syncTextPanelFromLayer(layer) {
  if (!layer || layer.type !== 'text') return;

  const set = (id, value) => { const el = document.getElementById(id); if (el) el.value = value; };
  const text = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };

  set('textFontFamily', layer.fontFamily);
  set('textSize', layer.fontSize);       set('inputTextSize', layer.fontSize);  text('valTextSize', layer.fontSize);
  set('textColor', layer.color);         set('textColorHex', layer.color);
  set('textTracking', layer.letterSpacing); text('valTextTracking', layer.letterSpacing);
  set('textLeading', layer.lineHeight);  text('valTextLeading', layer.lineHeight);
  set('textBoxWidth', layer.boxWidth);   text('valTextBoxWidth', layer.boxWidth);
  set('textIndent', layer.firstLineIndent); text('valTextIndent', layer.firstLineIndent);
  set('textSpaceBefore', layer.spaceBefore); text('valTextSpaceBefore', layer.spaceBefore);
  set('textSpaceAfter', layer.spaceAfter);   text('valTextSpaceAfter', layer.spaceAfter);

  // 'auto' has no button of its own to look active, so the resolved direction is
  // shown instead — the editor can see what auto actually decided.
  const resolved = layer.direction === 'auto' ? detectTextDirection(layer.text) : layer.direction;
  for (const btn of document.querySelectorAll('.btn-text-align')) {
    btn.classList.toggle('is-active', btn.dataset.textAlign === layer.align);
  }
  for (const btn of document.querySelectorAll('.btn-text-dir')) {
    const active = btn.dataset.textDir === layer.direction
      || (layer.direction === 'auto' && btn.dataset.textDir === 'auto');
    btn.classList.toggle('is-active', active);
    btn.dataset.resolved = resolved;
  }
  const underline = document.getElementById('btnTextUnderline');
  const caps = document.getElementById('btnTextUppercase');
  if (underline) underline.classList.toggle('is-active', Boolean(layer.underline));
  if (caps) caps.classList.toggle('is-active', layer.textTransform === 'uppercase');
}

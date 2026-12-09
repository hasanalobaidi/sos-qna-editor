import { state } from './state.js';
import { updateTextProperty } from './update-text-property.js';
import { syncTextPanelFromLayer } from './sync-text-panel-from-layer.js';

// Binds every Character and Paragraph control once, at start-up.
//
// The controls act on whatever text layer is selected AT THE TIME, read from
// state, rather than being re-bound whenever the selection changes — re-binding
// per selection is how duplicate listeners accumulate and one slider drag starts
// firing several times.
export function installTextPanel() {
  const selected = () => state.layers.find(l => l.id === state.selectedLayerId && l.type === 'text');

  const apply = (key, value, badgeId) => {
    const layer = selected();
    if (!layer) return;
    const next = updateTextProperty(layer.id, key, value);
    if (badgeId && next !== null) {
      const badge = document.getElementById(badgeId);
      if (badge) badge.textContent = next;
    }
  };

  const onInput = (id, key, badgeId, transform = v => v) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => apply(key, transform(el.value), badgeId));
  };

  onInput('textSize', 'fontSize', 'valTextSize');
  onInput('inputTextSize', 'fontSize', 'valTextSize');
  onInput('textTracking', 'letterSpacing', 'valTextTracking');
  onInput('textLeading', 'lineHeight', 'valTextLeading');
  onInput('textBoxWidth', 'boxWidth', 'valTextBoxWidth');
  onInput('textIndent', 'firstLineIndent', 'valTextIndent');
  onInput('textSpaceBefore', 'spaceBefore', 'valTextSpaceBefore');
  onInput('textSpaceAfter', 'spaceAfter', 'valTextSpaceAfter');

  const family = document.getElementById('textFontFamily');
  if (family) family.addEventListener('change', () => apply('fontFamily', family.value));

  // Colour: the picker and the hex field are two views of one value, so each
  // writes the other back or they drift apart.
  const colour = document.getElementById('textColor');
  const hex = document.getElementById('textColorHex');
  if (colour) colour.addEventListener('input', () => { apply('color', colour.value); if (hex) hex.value = colour.value; });
  if (hex) hex.addEventListener('input', () => {
    if (!/^#[0-9a-fA-F]{6}$/.test(hex.value)) return;
    apply('color', hex.value);
    if (colour) colour.value = hex.value;
  });

  for (const btn of document.querySelectorAll('.btn-text-align')) {
    btn.addEventListener('click', () => { apply('align', btn.dataset.textAlign); syncTextPanelFromLayer(selected()); });
  }
  for (const btn of document.querySelectorAll('.btn-text-dir')) {
    btn.addEventListener('click', () => { apply('direction', btn.dataset.textDir); syncTextPanelFromLayer(selected()); });
  }

  const underline = document.getElementById('btnTextUnderline');
  if (underline) underline.addEventListener('click', () => {
    const layer = selected(); if (!layer) return;
    apply('underline', !layer.underline); syncTextPanelFromLayer(layer);
  });
  const caps = document.getElementById('btnTextUppercase');
  if (caps) caps.addEventListener('click', () => {
    const layer = selected(); if (!layer) return;
    apply('textTransform', layer.textTransform === 'uppercase' ? 'none' : 'uppercase');
    syncTextPanelFromLayer(layer);
  });
}

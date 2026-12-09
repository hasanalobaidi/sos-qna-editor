import { fitBuilderText } from './fit-builder-text.js';
import { fitBuilderCenterText } from './fit-builder-center-text.js';

// Writes the current values into the text boxes. Empty text or «إخفاء» hides a box.
export function applyBuilderTexts(values = {}) {
  for (const el of document.querySelectorAll('#builderTexts .builder-text')) {
    const spec = el.__spec;
    const raw = values[spec.key];
    const text = raw === undefined || raw === null ? spec.default : String(raw);
    const hidden = values[spec.key + 'Hidden'] === true || values[spec.key + 'Hidden'] === '1' || !text.trim();
    el.classList.toggle('is-hidden', hidden);
    if (el.textContent !== text) el.textContent = text;
    if (spec.fit === 'center') fitBuilderCenterText(el); else fitBuilderText(el); // v3.11.01
  }
}

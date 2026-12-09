import { setBackground } from './set-background.js';
import { setMinistryLogo } from './set-ministry-logo.js';

export function setValues(data = {}) {
  for (const el of document.querySelectorAll('[data-field]')) {
    const key = el.dataset.field;
    if (data[key] !== undefined && data[key] !== null) {
      el.textContent = data[key];
    }
  }

  if (data.ministryLogo !== undefined) {
    setMinistryLogo(data.ministryLogo);
  }

  if (data.backgroundImage !== undefined || data.backgroundId !== undefined) {
    setBackground(data.backgroundImage, { id: data.backgroundId });
  }
  // v3.10.98 — «إظهار / إخفاء» per text box (public/js/infographics/hidden-text/).
  window.applyInfographicHiddenTexts?.(data);
  window.applyInfographicTextBoxLayout?.(data);
}

import { setBackground } from './set-background.js';
import { setImage1 } from './set-image1.js';
import { setImage2 } from './set-image2.js';
import { setImage1Scale } from './set-image1-scale.js';
import { setImage2Scale } from './set-image2-scale.js';
import { setMinistryLogo } from './set-ministry-logo.js';

export function setValues(data = {}) {
  for (const el of document.querySelectorAll('[data-field]')) {
    const key = el.dataset.field;
    if (data[key] !== undefined && data[key] !== null) {
      el.textContent = data[key];
    }
  }

  if (data.image1 !== undefined) {
    setImage1(data.image1);
  }

  if (data.image2 !== undefined) {
    setImage2(data.image2);
  }

  if (data.image1Scale !== undefined) {
    setImage1Scale(data.image1Scale);
  }

  if (data.image2Scale !== undefined) {
    setImage2Scale(data.image2Scale);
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

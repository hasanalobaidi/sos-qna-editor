import { setImage } from './set-image.js';
import { setBackground } from './set-background.js';

export function setValues(data = {}) {
  for (const el of document.querySelectorAll('[data-field]')) {
    const field = el.dataset.field;
    if (data[field] !== undefined) {
      el.textContent = data[field];
    }
  }

  if (data.image !== undefined) {
    setImage(data.image);
  }

  if (data.backgroundImage !== undefined || data.background !== undefined) {
    setBackground(data.backgroundImage || data.background);
  }
}

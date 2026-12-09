import { setInterviewFlags } from './set-interview-flags.js';
import { setInterviewImageScale } from './set-interview-image-scale.js';
import { setInterviewFlagsScale } from './set-interview-flags-scale.js';

export function setInterviewValues(data = {}) {
  for (const el of document.querySelectorAll('[data-field]')) {
    if (data[el.dataset.field] !== undefined) el.textContent = data[el.dataset.field];
  }
  if (data.image !== undefined) window.QNA.setImage(data.image);
  if (data.flagsImage !== undefined) setInterviewFlags(data.flagsImage);
  // «حجم الصورة» rides in with the rest of the values, one key per image field.
  if (data.imageScale !== undefined) setInterviewImageScale(data.imageScale);
  if (data.flagsImageScale !== undefined) setInterviewFlagsScale(data.flagsImageScale);
  // v3.10.98 — «إظهار / إخفاء» per text box (public/js/infographics/hidden-text/).
  window.applyInfographicHiddenTexts?.(data);
  window.applyInfographicTextBoxLayout?.(data);
}

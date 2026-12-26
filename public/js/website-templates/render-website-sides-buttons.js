import { getGeneratedFieldValues } from '../generated-template/get-generated-field-values.js';

// Marks the active button of «اتجاه الصور». Called on every preview sync, so a post opened from the archive shows its own choice.
export function renderWebsiteSidesButtons() {
  const rtl = document.getElementById('btnWebsiteSidesRtl');
  const ltr = document.getElementById('btnWebsiteSidesLtr');
  if (!rtl || !ltr) { console.warn('[QNA] website sides: buttons missing'); return; }
  const template = window.state && window.state.template;
  const isLtr = Boolean(template) && getGeneratedFieldValues().websiteSidesLtr === template;
  rtl.setAttribute('aria-pressed', String(!isLtr));
  ltr.setAttribute('aria-pressed', String(isLtr));
}

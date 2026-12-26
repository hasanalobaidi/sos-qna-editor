import { setWebsiteSides } from './set-website-sides.js';
import { renderWebsiteSidesButtons } from './render-website-sides-buttons.js';

// Wires «اتجاه الصور» (index.html #websiteSidesRow; shown by qnd-website-template.css on the phone calls and the flags only).
export function installWebsiteSidesSwitch() {
  window.QNA = window.QNA || {};
  window.QNA.setWebsiteSides = setWebsiteSides;
  window.QNA.renderWebsiteSidesButtons = renderWebsiteSidesButtons;
  for (const [id, leftToRight] of [['btnWebsiteSidesRtl', false], ['btnWebsiteSidesLtr', true]]) {
    const button = document.getElementById(id);
    if (!button) { console.warn(`[QNA] website sides: #${id} missing`); continue; }
    button.addEventListener('click', () => {
      setWebsiteSides(leftToRight);
      if (typeof window.syncPreview === 'function') window.syncPreview();
      renderWebsiteSidesButtons();
    });
  }
  renderWebsiteSidesButtons();
}

installWebsiteSidesSwitch();

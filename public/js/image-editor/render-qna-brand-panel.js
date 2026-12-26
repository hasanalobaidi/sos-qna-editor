import { state } from './state.js';
import { getQnaBrandAssets } from './get-qna-brand-assets.js';

// Draws the four QNA brand tiles. Each tile shows the mark on a swatch that contrasts
// with it, so the white logo is actually visible in the picker rather than appearing as
// an empty box.
//
// The footer is a 650x32 strip — a wide, short shape. Its tile spans the full row rather
// than sharing a square cell, or it would render as an unreadable sliver.
export function renderQnaBrandPanel() {
  const grid = document.getElementById('qnaBrandGrid');
  if (!grid) return;

  const lang = state.lang === 'en' ? 'en' : 'ar';

  grid.innerHTML = getQnaBrandAssets().map(asset => {
    const label = asset[lang] || asset.ar;
    const wide = asset.kind === 'footer' ? ' qna-brand-btn-wide' : '';
    const dark = asset.onDark ? ' is-on-dark' : '';
    return `
      <button type="button" class="qna-brand-btn${wide}${dark}" data-qna-asset="${asset.id}" title="${label}">
        <img src="${asset.url}" alt="${label}" loading="lazy">
        <span class="qna-brand-label">${label}</span>
      </button>`;
  }).join('');
}

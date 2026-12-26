// v3.11.48 — Hasan (2026-10-19): an empty portrait circle shows grey (not transparent) until a photo is placed.
// Toggles .is-empty on every circle whose photo value is empty; style.css fills its clip QNA light grey #D1D3D4.
export function applyBuilderPortraitCircleEmpty(values = {}) {
  for (const circle of document.querySelectorAll('.builder-portrait-circle[data-circle-for]')) {
    const v = values[circle.dataset.circleFor];
    circle.classList.toggle('is-empty', !(typeof v === 'string' && v.trim()));
  }
}

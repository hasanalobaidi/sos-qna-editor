// Fills the Line panel from the selected layer.
//
// Re-read on every selection change, so one line's thickness can never be shown against —
// or silently applied to — the next one. The controls are bound once at start-up and read
// the selected layer from state, rather than being re-bound per selection, which is how
// duplicate listeners accumulate.
export function syncLinePanelFromLayer(layer) {
  const colour = document.getElementById('lineColor');
  const colourHex = document.getElementById('lineColorHex');
  const thickness = document.getElementById('lineThickness');
  const valThickness = document.getElementById('valLineThickness');
  const dash = document.getElementById('lineDash');
  const valDash = document.getElementById('valLineDash');
  const gap = document.getElementById('lineGap');
  const valGap = document.getElementById('valLineGap');
  if (!thickness) return;

  const isLine = Boolean(layer && layer.type === 'line');
  const c = isLine ? (layer.lineColor || '#8a1538') : '#8a1538';
  const t = isLine && layer.lineThickness != null ? layer.lineThickness : 4;
  const d = isLine && layer.lineDash != null ? layer.lineDash : 0;
  const g = isLine && layer.lineGap != null ? layer.lineGap : 0;

  if (colour) colour.value = c;
  if (colourHex) colourHex.value = c;
  thickness.value = t;
  if (valThickness) valThickness.textContent = `${t} px`;
  if (dash) dash.value = d;
  if (valDash) valDash.textContent = d > 0 ? `${d} px` : '—';
  if (gap) gap.value = g;
  if (valGap) valGap.textContent = g > 0 ? `${g} px` : '—';

  for (const btn of document.querySelectorAll('[data-line-cap]')) {
    btn.classList.toggle('is-active', isLine && btn.dataset.lineCap === (layer.lineCap || 'round'));
  }
}

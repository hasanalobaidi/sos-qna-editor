// Fills the Effects panel from the selected layer.
//
// Re-read from the layer on every selection change, so a previous layer's tolerance can
// never be shown against — or silently applied to — the next one. The panel controls are
// bound once at start-up and read the selected layer from state, rather than being
// re-bound per selection, which is how duplicate listeners accumulate.
export function syncEffectsPanelFromLayer(layer) {
  const toggle = document.getElementById('fxRemoveWhite');
  const tolerance = document.getElementById('fxWhiteTolerance');
  const softness = document.getElementById('fxWhiteSoftness');
  const valTolerance = document.getElementById('valFxWhiteTolerance');
  const valSoftness = document.getElementById('valFxWhiteSoftness');
  const controls = document.getElementById('fxWhiteControls');
  if (!toggle) return;

  const on = Boolean(layer && layer.removeWhite);
  const tol = layer && layer.whiteTolerance != null ? layer.whiteTolerance : 12;
  const soft = layer && layer.whiteSoftness != null ? layer.whiteSoftness : 8;

  toggle.checked = on;
  if (tolerance) tolerance.value = tol;
  if (softness) softness.value = soft;
  if (valTolerance) valTolerance.textContent = `${tol} %`;
  if (valSoftness) valSoftness.textContent = `${soft} %`;
  // The sliders do nothing until the effect is on; hiding them says so without a
  // disabled state the user has to interpret.
  if (controls) controls.style.display = on ? 'block' : 'none';
}

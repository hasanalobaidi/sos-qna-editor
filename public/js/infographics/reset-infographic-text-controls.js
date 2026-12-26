// v3.10.63 — puts every text-field slider (size / vertical / horizontal) back to its
// default and refreshes the word-limit warnings.
//
// resetInfographicFields blanks every value, and a blank reads as the default in the
// template (100 % size, no move), so the PREVIEW resets on its own. Without this the panel
// would still show the old numbers, and a warning for text that is no longer there.
function resetInfographicTextControls() {
  document.querySelectorAll('.infographic-text-controls input[type="range"]').forEach(slider => {
    slider.value = slider.dataset.base || '0';
    const key = slider.dataset.textControlField + slider.dataset.control;
    const readout = document.getElementById('info_text_control_value_' + key);
    if (readout) readout.textContent = slider.dataset.control === 'Scale' ? slider.value + '%' : slider.value + '%';
  });
  document.querySelectorAll('[id^="info_text_controls_hint_"]').forEach(hint => { hint.textContent = ''; hint.style.display = 'none'; });
  document.getElementById('info_safe_area_warning')?.remove();
  document.querySelectorAll('.infographic-word-limit-warning').forEach(note => {
    note.style.display = 'none';
    note.textContent = '';
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.resetInfographicTextControls = resetInfographicTextControls;
}

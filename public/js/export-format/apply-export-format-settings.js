window.QNA = window.QNA || {};

// v3.10.47 — applies the admin's export-format settings to the top bar.
// The format chips stay in the page (experimentalExportConfig() reads the active one), but the
// picker is hidden by CSS unless the admin turned «showPicker» on. Unknown format → PNG.
window.QNA.applyExportFormatSettings = function applyExportFormatSettings(settings) {
  const picker = document.getElementById('experimentalFormat');
  if (!picker) {
    console.warn('[QNA] export format picker #experimentalFormat missing');
    return;
  }
  const allowed = ['png', 'jpg', 'webp'];
  const wanted = settings && allowed.includes(settings.format) ? settings.format : 'png';
  const chips = picker.querySelectorAll('.chip[data-exp-format]');
  let matched = false;
  chips.forEach((chip) => {
    const on = chip.dataset.expFormat === wanted;
    chip.classList.toggle('is-active', on);
    if (on) matched = true;
  });
  if (!matched) {
    console.warn('[QNA] export format chip for "' + wanted + '" missing — falling back to PNG');
    chips.forEach((chip) => chip.classList.toggle('is-active', chip.dataset.expFormat === 'png'));
  }
  document.body.classList.toggle('qna-show-export-format-picker', !!(settings && settings.showPicker === true));
};

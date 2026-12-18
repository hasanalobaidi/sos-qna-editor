window.QNA = window.QNA || {};

// v3.10.47 — on page load: PNG is already the active chip in index.html and the picker is
// hidden by CSS, so nothing flashes. Then load the admin's choice and listen for changes.
window.QNA.installExportFormatSettings = async function installExportFormatSettings() {
  if (typeof window.QNA.listenExportFormatSettingsChanges === 'function') {
    window.QNA.listenExportFormatSettingsChanges();
  }
  if (typeof window.QNA.fetchExportFormatSettings !== 'function' ||
      typeof window.QNA.applyExportFormatSettings !== 'function') {
    console.warn('[QNA] export format helpers missing — keeping PNG');
    return;
  }
  const settings = await window.QNA.fetchExportFormatSettings();
  if (settings) window.QNA.applyExportFormatSettings(settings);
};

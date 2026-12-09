window.QNA = window.QNA || {};
window.QNA.toggleAutoReferenceFolder = function toggleAutoReferenceFolder(event) {
  const s = window.QNA.postPhotoAdvice, cfg = s?.autoReferences;
  if (!cfg) { console.warn('[QNA] Automatic reference settings missing'); return; }
  cfg.enabled = !!event.target.checked; cfg.serial++;
  if (cfg.enabled) { cfg.revision = ''; s.folderGeneration++; window.QNA.checkAutoReferenceFolder(); }
};

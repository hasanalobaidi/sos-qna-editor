// «قوالب الموقع» 1200x900 preview (Hasan, 2026-12-21: «the preview looks small for 100%, too much space around»): the
// editor's zoom fits a 1350 px tall post to the stage height, which leaves a 900 px tall website post small. While a
// website template is open (body.qnd-website-template), 100% = the biggest size that fits BOTH the free height and the
// stage width. Returns null for every other template, so their zoom stays as it was.
window.QNA = window.QNA || {};
window.QNA.getWebsitePreviewFitScale = function getWebsitePreviewFitScale(stage, availableHeight) {
  if (!stage || !document.body || !document.body.classList.contains('qnd-website-template')) return null;
  const availableWidth = Math.max(320, stage.clientWidth - 48);
  return Math.min(availableHeight / 900, availableWidth / 1200);
};

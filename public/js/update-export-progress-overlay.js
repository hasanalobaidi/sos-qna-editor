window.QNA = window.QNA || {};

// Green processing overlay shown over the post preview while تصدير / حفظ renders and saves.
// Call with { visible: true, current, total, isSecondary } once per export item, and
// { visible: false } when the export finishes (or fails). The bar fills to current/total,
// so with a main post + secondary image posts the user sees which post is being processed.
window.QNA.updateExportProgressOverlay = function updateExportProgressOverlay(options = {}) {
  const overlay = document.getElementById('exportProgressOverlay');
  if (!overlay) return;

  if (!options.visible) {
    overlay.hidden = true;
    const doneBar = document.getElementById('exportProgressBar');
    if (doneBar) doneBar.style.width = '0%';
    return;
  }

  const total = Math.max(1, parseInt(options.total, 10) || 1);
  const current = Math.min(total, Math.max(1, parseInt(options.current, 10) || 1));

  const activeTpl = String(options.template || (typeof window !== 'undefined' && window.state && window.state.template) || '');
  const isInfographic = Boolean(options.isInfographic)
    || (typeof window.QNA?.isInfographicTemplate === 'function'
      ? window.QNA.isInfographicTemplate(activeTpl)
      : activeTpl.startsWith('infographic-'));

  const postLabel = document.getElementById('exportProgressPost');
  if (postLabel) {
    // Infographics never have secondary posts (Rule B2); separate label from Post main/secondary slides.
    const base = isInfographic
      ? 'الإنفوجرافيك'
      : (options.isSecondary ? 'المنشور الثانوي' : 'المنشور الرئيسي');
    postLabel.textContent = total > 1 ? `${base} · ${current} من ${total}` : base;
  }

  const bar = document.getElementById('exportProgressBar');
  if (bar) {
    bar.style.width = `${Math.round((current / total) * 100)}%`;
  }

  const warning = document.getElementById('exportProgressWarning');
  if (warning) {
    const text = typeof window.QNA.getLargeImageWarning === 'function'
      ? window.QNA.getLargeImageWarning(options.sizeBytes)
      : '';
    warning.textContent = text;
    warning.hidden = !text;
  }

  overlay.hidden = false;
};

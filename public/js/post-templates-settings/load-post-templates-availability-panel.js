window.QNA = window.QNA || {};

// v3.13.46 — «Post Templates Settings»: draws the existing box «⚙️ إدارة تفعيل القوالب حسب اللغة» (moved here from
// /admin) with the same helpers and the same save path as before (fetch / save-admin-template-availability.js,
// render-admin-template-availability-panel.js). Templates hidden or deleted in «🗂️ إدارة قوالب المنشورات» stay off
// in every language whatever this box says — hide / delete sits on top of these per-language switches.
window.QNA.loadPostTemplatesAvailabilityPanel = async function loadPostTemplatesAvailabilityPanel(container) {
  if (!container || typeof window.QNA.fetchAdminTemplateAvailability !== 'function'
    || typeof window.QNA.renderAdminTemplateAvailabilityPanel !== 'function') {
    console.warn('[QNA] template availability helpers missing');
    return;
  }
  const matrix = await window.QNA.fetchAdminTemplateAvailability();
  try {
    const listed = await (await fetch('/api/templates', { credentials: 'same-origin' })).json();
    window.QNA.generatedTemplates = (listed.templates || []).filter((t) => t && t.source === 'generated');
  } catch (_) { /* labels fall back to the id */ }
  window.QNA.renderAdminTemplateAvailabilityPanel(container, matrix, async (tplIdOrPayload, langCode, enabled) => {
    if (typeof window.QNA.saveAdminTemplateAvailability === 'function') {
      return window.QNA.saveAdminTemplateAvailability(tplIdOrPayload, langCode, enabled);
    }
    return false;
  });
};

// «إزالة شعار قنا» — one activity line for the activity log and @QNAhtmlEditorBOT (v3.14.219, Hasan). The server writes the wording
// (server/telegram/format-logo-remover-activity-line.js). item: photo or null; more: { file, detail, count, total }. Never throws.
// A photo cleared meanwhile (new post) is not logged, so its line cannot land on the next post.
function logLogoRemoverActivity(event, item, more) {
  try {
    if (item && item.removed) return;
    const template = typeof state === 'object' && state ? state.template : ''; // the editor's state: posts bot, right section
    window.QNA.logActivity('logo_remover', Object.assign({ event, file: item && item.name ? item.name : '', template }, more || {}));
  } catch (error) { console.warn('[QNA] logo-remover activity not logged', error); }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.logLogoRemoverActivity = logLogoRemoverActivity;
}
if (typeof module !== 'undefined' && module.exports) module.exports = logLogoRemoverActivity;

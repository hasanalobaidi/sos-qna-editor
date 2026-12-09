window.QNA = window.QNA || {};

/**
 * isArchiveNavAdminViewer
 * Same rule the video archive uses for its «محرر الفيديو» button
 * (public/js/video/init-video-archive.js): Hasan's admin profile, never «Admin TEST»,
 * and the server must accept /api/admin/video/status. Any error → false (button stays hidden).
 *
 * @returns {Promise<boolean>}
 */
async function isArchiveNavAdminViewer() {
  try {
    let stored = null;
    try { stored = JSON.parse(localStorage.getItem('qnaEditorProfile') || 'null'); } catch (_) {}
    const [edRes, admRes] = await Promise.all([
      fetch('/api/editor', { cache: 'no-store' }),
      fetch('/api/admin/video/status', { cache: 'no-store' })
    ]);
    if (!admRes.ok) return false;
    const ed = edRes.ok ? await edRes.json() : null;
    const active = (stored && (stored.name || stored.email)) ? stored : ed;
    const name = String((active && active.name) || '').replace(/\s+/g, ' ').trim();
    const email = String((active && active.email) || '').replace(/\s+/g, '').trim().toLowerCase();
    if (name.toLowerCase() === 'admin test') return false;
    return email === 'h.hussein@qna.org.qa' || ['admin', 'ADMIN حسن العبيدي', 'حسن العبيدي', 'حسن قاسم العبيدي'].includes(name);
  } catch (err) {
    console.warn('[QNA] archive nav admin check failed', err);
    return false;
  }
}

window.QNA.isArchiveNavAdminViewer = isArchiveNavAdminViewer;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = isArchiveNavAdminViewer;
}

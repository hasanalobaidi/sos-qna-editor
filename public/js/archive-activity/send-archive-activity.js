// v3.11.37 — Hasan (19 Oct 2026): who opened the posts / infographics archive, which item they viewed and
// what they downloaded → POST /api/archive-activity (activity log + @QNAhtmlEditorBOT for posts,
// @QNAeGRAPHICSbot for infographics). action: 'open' | 'view' | 'download'. Fire and forget.
// One function per file (QNA rule).
function sendArchiveActivity(section, action, details) {
  try {
    const QNA = window.QNA || {};
    const identity = typeof QNA.getActivityIdentity === 'function' ? (QNA.getActivityIdentity() || {}) : {};
    const d = details || {};
    const payload = JSON.stringify({
      data: {
        section, action,
        title: d.title || '', template: d.template || '', date: d.date || '', file: d.file || '',
        page: window.location.pathname,
        name: identity.editorName || identity.name || '', email: identity.editorEmail || identity.email || ''
      }
    });
    fetch('/api/archive-activity', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      keepalive: true
    }).catch(() => {
      if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function' && typeof Blob === 'function') {
        try { navigator.sendBeacon('/api/archive-activity', new Blob([payload], { type: 'application/json' })); } catch (_) {}
      }
    });
  } catch (error) {
    console.warn('[QNA] archive activity not sent:', error && error.message);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.sendArchiveActivity = sendArchiveActivity;
}
if (typeof module !== 'undefined' && module.exports) module.exports = sendArchiveActivity;

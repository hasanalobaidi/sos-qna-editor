// v3.12.88 — Hasan (2026-10-31): Video Editor / Video Archive activity → @QNAeGRAPHICSbot, like the
// infographics archive. Sends one action to POST /api/video/activity. Fire and forget: a failed log must
// never disturb the video pages.
function sendVideoActivity(item) {
  try {
    let profile = null;
    try { profile = JSON.parse(localStorage.getItem('qnaEditorProfile') || 'null'); } catch (_) {}
    const QNA = window.QNA || {};
    const identity = typeof QNA.getActivityIdentity === 'function' ? (QNA.getActivityIdentity() || {}) : (profile || {});
    const payload = JSON.stringify({ data: item, identity: { name: identity.name || '', email: identity.email || '' } });
    fetch('/api/video/activity', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      keepalive: true
    }).catch(() => {
      if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function' && typeof Blob === 'function') {
        try { navigator.sendBeacon('/api/video/activity', new Blob([payload], { type: 'application/json' })); } catch (_) {}
      }
    });
  } catch (error) {
    console.warn('[QNA video] activity not sent:', error && error.message);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.sendVideoActivity = sendVideoActivity;
}

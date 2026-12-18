// v3.11.16 — Sends one infographic edit to the server (POST /api/infographics/activity → activity log +
// @QNAeGRAPHICSbot). Fire and forget: a failed log must never disturb the editor.
function sendInfographicActivity(item) {
  try {
    const QNA = window.QNA || {};
    const identity = typeof QNA.getActivityIdentity === 'function' ? (QNA.getActivityIdentity() || {}) : {};
    const body = JSON.stringify({ data: item, identity: { name: identity.name || '', email: identity.email || '' } });
    // v3.14.83 — keepalive refuses bodies over 64 KB, which silently dropped a very long pasted text.
    fetch('/api/infographics/activity', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: body.length < 60000
    }).catch(() => {});
  } catch (error) {
    console.warn('[QNA] infographic activity not sent:', error && error.message);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.sendInfographicActivity = sendInfographicActivity;
}

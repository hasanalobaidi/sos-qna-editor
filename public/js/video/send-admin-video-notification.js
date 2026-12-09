// Admin-only: sends POST /api/admin/video/notify-any with the chosen archived clip,
// custom message, and audience ('all' | 'admin' | 'users' + emails).
// One function per file (QNA rule).
async function sendAdminVideoNotification(idOrFile, message, audience, emails) {
  const ref = (idOrFile && typeof idOrFile === 'object')
    ? { id: String(idOrFile.id || '').trim(), file: String(idOrFile.file || '').trim() }
    : { id: String(idOrFile || '').trim(), file: String(idOrFile || '').trim() };
  try {
    const res = await fetch('/api/admin/video/notify-any', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: ref.id,
        file: ref.file,
        message: String(message || ''),
        audience: audience === 'admin' ? 'admin' : audience === 'users' ? 'users' : 'all',
        emails: Array.isArray(emails) ? emails : []
      })
    });
    const body = await res.json().catch(() => null);
    return { status: res.status, body };
  } catch (err) {
    return { status: 0, body: { ok: false, error: err && err.message ? err.message : 'network error' } };
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.sendAdminVideoNotification = sendAdminVideoNotification;
}
if (typeof module !== 'undefined' && module.exports) module.exports = sendAdminVideoNotification;

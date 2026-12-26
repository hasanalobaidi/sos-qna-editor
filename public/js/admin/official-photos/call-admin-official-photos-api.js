window.QNA = window.QNA || {};

// v3.11.86 — one call to POST /api/admin/official-photos (Admin panel «🖼️ الصور الرسمية»).
// Always resolves: { ok: true, photos, hidden, … } or { ok: false, error } — the panel shows the
// error text instead of throwing, so one failed call never leaves the box half drawn.
window.QNA.callAdminOfficialPhotosApi = async function callAdminOfficialPhotosApi(action, payload) {
  try {
    const res = await fetch('/api/admin/official-photos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify(Object.assign({}, payload || {}, { action }))
    });
    let data = null;
    try { data = await res.json(); } catch (_) { data = null; }
    if (!res.ok || !data || data.ok === false) {
      const error = (data && data.error) || (res.status === 403 ? 'هذه الأداة للمدير فقط.' : `HTTP ${res.status}`);
      console.warn('[QNA] official photos admin:', action, error);
      return { ok: false, error };
    }
    return data;
  } catch (err) {
    console.warn('[QNA] official photos admin request failed:', err);
    return { ok: false, error: 'تعذّر الاتصال بالخادم.' };
  }
};

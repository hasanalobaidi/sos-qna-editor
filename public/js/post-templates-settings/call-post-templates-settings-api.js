window.QNA = window.QNA || {};

// v3.13.46 — one call to POST /api/admin/post-templates-settings («Post Templates Settings» hide / delete).
// Always resolves: { ok: true, hidden, deleted } or { ok: false, error }.
window.QNA.callPostTemplatesSettingsApi = async function callPostTemplatesSettingsApi(action, payload) {
  try {
    const res = await fetch('/api/admin/post-templates-settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify(Object.assign({}, payload || {}, { action }))
    });
    let data = null;
    try { data = await res.json(); } catch (_) { data = null; }
    if (!res.ok || !data || data.ok === false) {
      const error = (data && data.error) || (res.status === 403 ? 'هذه الأداة للمدير فقط.' : `HTTP ${res.status}`);
      console.warn('[QNA] post templates settings:', action, error);
      return { ok: false, error };
    }
    return data;
  } catch (err) {
    console.warn('[QNA] post templates settings request failed:', err);
    return { ok: false, error: 'تعذّر الاتصال بالخادم.' };
  }
};

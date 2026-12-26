window.QNA = window.QNA || {};

// v3.12.49 — GET (no change) or POST ({ template, enabled?, mode? }) /api/admin/auto-infographics/templates.
// Always resolves { ok: true, today, templates:[…] } or { ok: false, error }.
window.QNA.callAdminAutoTemplatesApi = async function callAdminAutoTemplatesApi(change) {
  try {
    const save = change && typeof change === 'object';
    const res = await fetch('/api/admin/auto-infographics/templates', save
      ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify(change) }
      : { credentials: 'same-origin', cache: 'no-store' });
    let data = null;
    try { data = await res.json(); } catch (_) { data = null; }
    if (!res.ok || !data || data.ok === false) {
      return { ok: false, error: (data && data.error) || (res.status === 403 ? 'هذه الأداة للمدير فقط.' : `HTTP ${res.status}`) };
    }
    return data;
  } catch (err) {
    return { ok: false, error: 'تعذّر الاتصال بالخادم.' };
  }
};

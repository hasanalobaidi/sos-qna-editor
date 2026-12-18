window.QNA = window.QNA || {};

// v3.13.14 — POST { state: 'approved' | 'training' | 'off' } /api/admin/auto-infographics/templates/all (every automatic
// template at once). Always resolves { ok: true, today, templates:[…] } or { ok: false, error }.
window.QNA.callAdminAutoTemplatesAllApi = async function callAdminAutoTemplatesAllApi(state) {
  try {
    const res = await fetch('/api/admin/auto-infographics/templates/all', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify({ state })
    });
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

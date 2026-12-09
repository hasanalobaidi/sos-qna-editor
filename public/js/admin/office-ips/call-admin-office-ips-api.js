window.QNA = window.QNA || {};

// v3.11.88 — GET (no ips) or POST ({ ips }) /api/admin/office-ips. Always resolves:
// { ok: true, ips, isDefault, yourIp, yourKind, yourProvider, … } or { ok: false, error }.
window.QNA.callAdminOfficeIpsApi = async function callAdminOfficeIpsApi(ips) {
  try {
    const save = Array.isArray(ips);
    const res = await fetch('/api/admin/office-ips', save
      ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify({ ips }) }
      : { credentials: 'same-origin' });
    let data = null;
    try { data = await res.json(); } catch (_) { data = null; }
    if (!res.ok || !data || data.ok === false) {
      const error = (data && data.error) || (res.status === 403 ? 'هذه الأداة للمدير فقط.' : `HTTP ${res.status}`);
      console.warn('[QNA] office ips admin:', error);
      return { ok: false, error };
    }
    return data;
  } catch (err) {
    console.warn('[QNA] office ips request failed:', err);
    return { ok: false, error: 'تعذّر الاتصال بالخادم.' };
  }
};

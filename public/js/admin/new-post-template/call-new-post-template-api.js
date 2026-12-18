window.QNA = window.QNA || {};

// v3.13.45 — one call to POST /api/admin/new-post-template (Admin panel «🆕 New Post Template»).
// Always resolves: { ok: true, templates, trash, … } or { ok: false, error } — the box shows the error text
// instead of throwing, so one failed call never leaves it half drawn.
window.QNA.callNewPostTemplateApi = async function callNewPostTemplateApi(action, payload) {
  try {
    const res = await fetch('/api/admin/new-post-template', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify(Object.assign({}, payload || {}, { action }))
    });
    let data = null;
    try { data = await res.json(); } catch (_) { data = null; }
    if (!res.ok || !data || data.ok === false) {
      const error = (data && data.error) || (res.status === 403 ? 'هذه الأداة للمدير فقط.' : `HTTP ${res.status}`);
      console.warn('[QNA] new post template:', action, error);
      return { ok: false, error };
    }
    return data;
  } catch (err) {
    console.warn('[QNA] new post template request failed:', err);
    return { ok: false, error: 'تعذّر الاتصال بالخادم.' };
  }
};

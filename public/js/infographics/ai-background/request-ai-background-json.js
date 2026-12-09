// v3.10.70 — Small fetch helper for the AI background routes. Always resolves to
// { ok, status, data } (data = parsed JSON or { error: text }) so callers never throw on HTTP errors.
async function requestAiBackgroundJson(url, body) {
  const init = body === undefined
    ? { credentials: 'same-origin' }
    : { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) };
  try {
    const response = await fetch(url, init);
    const text = await response.text();
    let data;
    try { data = JSON.parse(text); } catch (error) { data = { error: text.slice(0, 300) }; }
    return { ok: response.ok, status: response.status, data: data || {} };
  } catch (error) {
    console.warn('[QNA] ai-background request failed', url, error);
    return { ok: false, status: 0, data: { error: 'تعذر الاتصال بالخادم.' } };
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.requestAiBackgroundJson = requestAiBackgroundJson;
}
if (typeof module !== 'undefined' && module.exports) module.exports = requestAiBackgroundJson;

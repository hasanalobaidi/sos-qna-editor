// v3.12.44 — «الطقس» browser relay: this browser (in Qatar) downloads one Met Department forecast PDF and sends it to
// the editor server, which cannot reach qmet.com.qa from the cloud. Only when the server gives this browser the turn
// (one browser per edition); the server checks the file before keeping it.
// Resolves { ok, saved|already|notYet|busy, error }. Never throws. One function per file (Rule A1).

async function relayMetForecastOnce(dateIso, period, url, manual) {
  try {
    if (!/^https:\/\/www\.qmet\.com\.qa\//.test(String(url || ''))) return { ok: false, error: 'عنوان غير صالح' };
    // Hasan 28 Oct: only ONE open editor downloads — ask the server for the turn first.
    const turnRes = await fetch('/api/infographics/weather-daily/met-relay/turn', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ date: dateIso, period, manual: !!manual }) });
    const turn = await turnRes.json().catch(() => null);
    if (!turn || !turn.ok) return { ok: false, error: (turn && turn.error) || 'الخادم لم يمنح الدور' };
    if (!turn.go) return turn.reason === 'have' ? { ok: true, already: true } : { ok: false, busy: true, reason: turn.reason };
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 20000) : null;
    let buffer;
    try {
      const res = await fetch(url, { cache: 'no-store', credentials: 'omit', signal: ctrl ? ctrl.signal : undefined });
      if (res.status === 404) return { ok: false, notYet: true };
      if (!res.ok) return { ok: false, error: 'موقع الأرصاد ردّ بالرمز ' + res.status };
      buffer = await res.arrayBuffer();
    } finally {
      if (timer) clearTimeout(timer);
    }
    const head = String.fromCharCode.apply(null, new Uint8Array(buffer.slice(0, 5)));
    if (head !== '%PDF-') return { ok: false, notYet: true };
    const up = await fetch('/api/infographics/weather-daily/met-relay', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ date: dateIso, period, pdf: window.QNA.arrayBufferToBase64(buffer) })
    });
    const data = await up.json().catch(() => null);
    if (!up.ok || !data || !data.ok) return { ok: false, error: (data && data.error) || ('الخادم ردّ بالرمز ' + up.status) };
    return { ok: true, saved: !!data.saved, already: !!data.already };
  } catch (err) {
    return { ok: false, error: 'تعذر تنزيل تقرير الأرصاد من هذا المتصفح (' + (err && err.name === 'AbortError' ? 'انتهت المهلة' : (err && err.message) || 'خطأ') + ')' };
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.relayMetForecastOnce = relayMetForecastOnce;
}
if (typeof module !== 'undefined' && module.exports) module.exports = relayMetForecastOnce;

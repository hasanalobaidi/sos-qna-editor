// v3.14.36 — 1-tap emergency relay from Telegram bot button (?met_relay=now):
// pulls today's Morning & Evening Meteorology PDFs immediately from this Qatar browser,
// uploads to Cloud (which triggers all 6 weather clips in 1.2 s), and shows a clear status banner.
// One top-level function per file (Rule A1).

async function runEmergencyMetRelayParam() {
  if (typeof window === 'undefined' || !window.location || typeof URLSearchParams !== 'function') return false;
  const params = new URLSearchParams(window.location.search || '');
  const mode = String(params.get('met_relay') || '').trim().toLowerCase();
  if (!mode || (mode !== 'now' && mode !== '1' && mode !== 'morning' && mode !== 'evening')) return false;

  try {
    params.delete('met_relay');
    const qs = params.toString();
    const cleanUrl = window.location.pathname + (qs ? '?' + qs : '') + (window.location.hash || '');
    if (window.history && typeof window.history.replaceState === 'function') {
      window.history.replaceState(null, '', cleanUrl);
    }
  } catch (_) {}

  const Q = (window.QNA = window.QNA || {});
  if (typeof Q.runMetRelayCheck !== 'function') {
    console.warn('[QNA][met-relay] runMetRelayCheck missing on emergency param');
    return false;
  }

  let banner = null;
  if (typeof document !== 'undefined' && document.body) {
    banner = document.createElement('div');
    banner.id = 'qnaEmergencyMetRelayBanner';
    banner.setAttribute('dir', 'rtl');
    banner.style.cssText =
      'position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:99999;max-width:92vw;padding:12px 18px;border-radius:10px;background:#8A1538;color:#fff;font-family:sans-serif;font-size:14px;font-weight:700;box-shadow:0 8px 24px rgba(0,0,0,0.32);text-align:center;';
    banner.textContent = '⏳ جاري سحب ملف الأرصاد الجوية (طوارئ) وإرساله للسحابة...';
    document.body.appendChild(banner);
  }

  const periods = mode === 'morning' ? ['morning'] : mode === 'evening' ? ['evening'] : ['morning', 'evening'];
  let savedAny = false;
  let alreadyAny = false;
  for (let i = 0; i < periods.length; i++) {
    const p = periods[i];
    const r = await Q.runMetRelayCheck('', p).catch(() => ({}));
    const pr = r && r[p] ? r[p] : null;
    if (pr && pr.saved) savedAny = true;
    else if (pr && pr.already) alreadyAny = true;
  }

  if (banner) {
    if (savedAny) {
      banner.style.background = '#157347';
      banner.textContent = '✅ تم سحب ملف الأرصاد الجوية وحفظه على السحابة — سيبدأ تجهيز مقاطع الطقس الـ 6 تلقائياً خلال ثوانٍ.';
    } else if (alreadyAny) {
      banner.style.background = '#0d6efd';
      banner.textContent = 'ℹ️ ملف الأرصاد الجوية متوفر مسبقاً على السحابة.';
    } else {
      banner.style.background = '#b02a37';
      banner.textContent = '⚠️ لم يُعثر على ملف جديد بعد (أو هذا الجهاز خارج قطر) — يمكنك تحميل الـ PDF من زر البوت وإرساله للبوت مباشرة.';
    }
    setTimeout(() => {
      try {
        if (banner && banner.parentNode) banner.parentNode.removeChild(banner);
      } catch (_) {}
    }, 9000);
  }
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.runEmergencyMetRelayParam = runEmergencyMetRelayParam;
}
if (typeof module !== 'undefined' && module.exports) module.exports = runEmergencyMetRelayParam;

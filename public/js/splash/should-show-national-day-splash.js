if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
}

// National Day opening splash (Hasan, 2026-12-01): decides whether the 5-second splash plays.
// Shows only inside the date window, 10–20 Dec 2026 Qatar time, once per browser tab, never inside an iframe
// (hidden render frames) or an automated browser (tests). `?splash=1` forces it, `?splash=0` hides it.
// env = { nowMs, search, inIframe, webdriver, alreadySeen }
((typeof window !== 'undefined' && window.QNA) || (typeof module !== 'undefined' ? module : {})).shouldShowNationalDaySplash = function shouldShowNationalDaySplash(env) {
  const e = env || {};
  const params = new URLSearchParams(e.search || '');
  if (params.get('splash') === '0') return false;
  if (e.inIframe) return false;
  if (params.get('splash') === '1') return true;
  if (e.webdriver) return false;
  if (e.alreadySeen) return false;
  const START_MS = Date.parse('2026-12-10T00:00:00+03:00'); // Hasan 2026-12-01: start on 10 Dec
  const END_MS = Date.parse('2026-12-21T00:00:00+03:00'); // last day shown: 20 Dec
  const now = Number(e.nowMs);
  return Number.isFinite(now) && now >= START_MS && now < END_MS;
};

if (typeof module !== 'undefined' && module.exports && module.shouldShowNationalDaySplash) {
  module.exports = module.shouldShowNationalDaySplash;
}

// v3.12.02 — Called by the editor right after a successful sign-in (the sign-in window — NOT the 7 am «continue» window,
// which stays exactly as it was). Only when the sign-in lock is ON and something on this page was really refused before
// sign-in (templates / data loaded while signed out) does the page reload once — or go to the page the visitor asked for
// (/?next=/infographics-archive …, same site only). Lock off / local / nothing refused: does nothing.
async function afterCloudSignIn() {
  const next = new URLSearchParams(window.location.search).get('next') || '';
  if (!(window.QNA && window.QNA.signInLockRefused) && !next) return false;
  try {
    const res = await fetch(`/api/editor?t=${Date.now()}`, { cache: 'no-store' });
    if (res.headers.get('X-QNA-Sign-In-Lock') !== 'on') return false;
    const data = await res.json().catch(() => null);
    if (!data || !data.known) return false;
    if (/^\/(?!\/)[^\s]*$/.test(next)) window.location.href = next;
    else window.location.reload();
    return true;
  } catch (error) {
    console.warn('[QNA] after sign-in check failed:', error);
    return false;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.afterCloudSignIn = afterCloudSignIn;
}
if (typeof module !== 'undefined' && module.exports) module.exports = afterCloudSignIn;

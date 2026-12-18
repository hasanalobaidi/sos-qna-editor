// v3.14.165 (Hasan, 2026-12-11: «the QND screen saver … shows when starting the app … if I just opened the app it shows,
// which is normal, and I switch to any archive it shows again — this is not normal, to show more than one time in short
// time»). The archives open in new tabs (rel="noopener"), and their «back to the editor» button loads the editor fresh in
// that tab — a new tab, so the per-tab «seen» flag was empty and the opening splash played again. This shared,
// browser-wide time (localStorage, every tab of the editor) answers: did any tab show the splash in the last `withinMs`?
// No storage (private mode / blocked) → false, as before. One function per file (QNA rule).
function wasNationalDaySplashShownRecently(withinMs, nowMs) {
  try {
    const at = Number(localStorage.getItem('qnaNationalDaySplashShownAt'));
    const now = Number.isFinite(Number(nowMs)) ? Number(nowMs) : Date.now();
    // Math.abs: a time a little ahead (another tab, clock adjusted) also counts as recent.
    return Number.isFinite(at) && at > 0 && Math.abs(now - at) < Number(withinMs);
  } catch (_) {
    return false;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.wasNationalDaySplashShownRecently = wasNationalDaySplashShownRecently;
}
if (typeof module !== 'undefined' && module.exports) module.exports = wasNationalDaySplashShownRecently;

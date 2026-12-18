// v3.12.09 — Heading «القوالب الحالية» at the top of the current الثوابت card (Hasan, 2026-10-26), matching the
// «القوالب الجديدة بدءًا من ١ نوفمبر» heading of the new card. renderFixedInfographicsMenu() is not edited: it empties the
// card on every draw, so this adds the heading again after it (only for a الثوابت template; «عام» / «الرياضة» clear
// the card themselves, which removes the heading with it). One function per file (Rule A1).

function addCurrentFixedTemplatesTitle() {
  const host = document.getElementById('generalInfographicsSection');
  if (!host) {
    console.warn('[QNA] «القوالب الحالية»: #generalInfographicsSection missing');
    return;
  }
  if (host.querySelector('#fixedCurrentTemplatesTitle')) return;
  const title = document.createElement('div');
  title.id = 'fixedCurrentTemplatesTitle';
  title.textContent = 'القوالب القديمة'; // v3.13.02 (Hasan, 2026-11-01): was «القوالب الحالية»
  title.style.cssText = 'font-weight:700;color:#8A1538;margin-bottom:10px';
  host.prepend(title);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.addCurrentFixedTemplatesTitle = addCurrentFixedTemplatesTitle;
}
if (typeof module !== 'undefined' && module.exports) module.exports = addCurrentFixedTemplatesTitle;

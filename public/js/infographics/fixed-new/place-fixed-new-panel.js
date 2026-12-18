// v3.12.09 — «القوالب الجديدة بدءًا من ١ نوفمبر» sits next to the current-templates card (#generalInfographicsSection).
// v3.13.00 (Hasan, 2026-10-31): it is the main الثوابت card now, so it sits directly ABOVE the current card (was below);
// the date card stays right after the current card.
// applyInfographicsControlsAvailability() moves the date card to right after the current card every time it runs
// (also from editor.js), so this is called again by the watch whenever the column's children change.
// Moves the card only when it is not already in place, so it never loops. One function per file (Rule A1).

function placeFixedNewPanel() {
  const panel = document.getElementById('fixedNewTemplatesPanel');
  const host = document.getElementById('generalInfographicsSection');
  if (!panel || !host || !host.parentNode) return;
  if (host.previousElementSibling !== panel) host.before(panel);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.placeFixedNewPanel = placeFixedNewPanel;
}
if (typeof module !== 'undefined' && module.exports) module.exports = placeFixedNewPanel;

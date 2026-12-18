// v3.10.70 — After a plate is saved: adds it to the AI list, puts it in the dropdown (if shown)
// and applies it to the current infographic through the existing applyInfographicBackground().
function applyGeneratedBackgroundChoice(entry) {
  if (!entry || !entry.id) { console.warn('[QNA] ai-background: nothing to apply'); return null; }
  window.QNA = window.QNA || {};
  const item = {
    id: entry.id,
    nameAr: `✨ ${entry.nameAr}`,
    nameEn: 'AI background',
    filename: entry.file,
    url: entry.url,
    type: 'landmark',
    generated: true
  };
  const list = window.QNA.generatedInfographicBackgrounds || [];
  window.QNA.generatedInfographicBackgrounds = [item].concat(list.filter((old) => old.id !== item.id));
  const select = document.getElementById('infographicBackgroundSelect');
  if (select && typeof window.QNA.groupGeneratedBackgroundOptions === 'function') {
    window.QNA.groupGeneratedBackgroundOptions(select);
  }
  if (typeof window.applyInfographicBackground === 'function') window.applyInfographicBackground(item.id);
  else console.warn('[QNA] ai-background: applyInfographicBackground missing');
  return item;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyGeneratedBackgroundChoice = applyGeneratedBackgroundChoice;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyGeneratedBackgroundChoice;

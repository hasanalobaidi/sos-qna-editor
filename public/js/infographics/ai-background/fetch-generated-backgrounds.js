// v3.10.70 — Loads the saved AI plates from the server into window.QNA.generatedInfographicBackgrounds
// in the same shape as get-infographic-backgrounds.js entries (type 'landmark', generated: true).
async function fetchGeneratedBackgrounds() {
  const QNA = window.QNA || {};
  const result = await QNA.requestAiBackgroundJson('/api/infographics/ai-background/list');
  const list = result.ok && Array.isArray(result.data.backgrounds) ? result.data.backgrounds : [];
  window.QNA.generatedInfographicBackgrounds = list.map((item) => ({
    id: item.id,
    nameAr: `✨ ${item.nameAr}`,
    nameEn: 'AI background',
    filename: item.file,
    url: item.url,
    type: 'landmark',
    generated: true
  }));
  return window.QNA.generatedInfographicBackgrounds;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.fetchGeneratedBackgrounds = fetchGeneratedBackgrounds;
}
if (typeof module !== 'undefined' && module.exports) module.exports = fetchGeneratedBackgrounds;

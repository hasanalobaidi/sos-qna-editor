// v3.10.45 — The Arabic value(s) a linked English text field is translated from, as one string.
// Used to tell whether the editor's English text still belongs to the current Arabic data:
// if the Arabic source changed since the English was edited, the old English text is dropped.
// One function per file (Rule A1).

function getFixedEnglishTextSource(enTemplateId, key, arabic) {
  var a = arabic || {};
  if (enTemplateId === 'infographic-stock-closing-en' && /^(gainer|loser)_name_\d$/.test(key)) return String(a[key] || '').trim();
  if (enTemplateId === 'infographic-stock-opening-story-en' && key === 'direction') return String(a.direction || '').trim() + '|' + String(a.change || '').trim();
  if (enTemplateId === 'infographic-fuel-prices-en' && key === 'monthEn') return String(a.month || '').trim();
  if (enTemplateId === 'infographic-fuel-prices-en' && key === 'summaryEn') return String(a.summary || '').trim();
  if (key === 'date') return String(a.date || '').trim();
  return null;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getFixedEnglishTextSource = getFixedEnglishTextSource;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getFixedEnglishTextSource;

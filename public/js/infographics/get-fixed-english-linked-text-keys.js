// v3.10.51 — The linked TEXT fields of each English الثوابت template (translated from the Arabic post).
// resolveEditedEnglishFixedFields() walks these keys explicitly: the fuel fields «monthEn» / «summaryEn»
// exist only on the English template, so walking the Arabic / stored keys alone never filled them and the
// English fuel view showed an empty month and summary.
// One function per file (Rule A1).

function getFixedEnglishLinkedTextKeys(enTemplateId) {
  var map = {
    'infographic-stock-closing-en': ['gainer_name_0', 'gainer_name_1', 'gainer_name_2', 'gainer_name_3', 'gainer_name_4',
      'loser_name_0', 'loser_name_1', 'loser_name_2', 'loser_name_3', 'loser_name_4'],
    'infographic-stock-opening-story-en': ['direction'],
    'infographic-fuel-prices-en': ['monthEn', 'summaryEn'],
    'infographic-metal-prices-en': []
  };
  return (map[enTemplateId] || []).slice();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getFixedEnglishLinkedTextKeys = getFixedEnglishLinkedTextKeys;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getFixedEnglishLinkedTextKeys;

// v3.10.45 — The number fields of each English الثوابت template. These are ALWAYS taken from the
// Arabic post (linked); the English copy never keeps its own older numbers.
// One function per file (Rule A1).

function getFixedEnglishNumberKeys(enTemplateId) {
  var map = {
    'infographic-metal-prices-en': ['buy0', 'sell0', 'buy1', 'sell1', 'buy2', 'sell2'],
    'infographic-stock-opening-story-en': ['change', 'index', 'sector0', 'sector1', 'sector2', 'sector3', 'sector4', 'sector5', 'sector6'],
    'infographic-stock-closing-en': ['index', 'change_points', 'change_percent', 'volume', 'value', 'trades', 'gainers_count', 'losers_count', 'unchanged_count',
      'gainer_pct_0', 'gainer_pct_1', 'gainer_pct_2', 'gainer_pct_3', 'gainer_pct_4',
      'loser_pct_0', 'loser_pct_1', 'loser_pct_2', 'loser_pct_3', 'loser_pct_4'],
    'infographic-fuel-prices-en': ['price95', 'price91', 'priceDiesel']
  };
  return (map[enTemplateId] || []).slice();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getFixedEnglishNumberKeys = getFixedEnglishNumberKeys;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getFixedEnglishNumberKeys;

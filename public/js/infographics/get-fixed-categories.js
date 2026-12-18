window.QNA = window.QNA || {};

function getFixedCategories() {
  return (window.QNA && window.QNA.fixedInfographicsCategories) ? window.QNA.fixedInfographicsCategories : [];
}

window.QNA.getFixedCategories = getFixedCategories;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { getFixedCategories };
}

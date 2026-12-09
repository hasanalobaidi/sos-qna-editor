function findInfographicBackground(idOrUrl) {
  const getter = (typeof window !== 'undefined' && window.getInfographicBackgrounds)
    ? window.getInfographicBackgrounds
    : require('./get-infographic-backgrounds');
  const list = getter ? getter() : [];
  if (!idOrUrl) return list[0] || null;
  const match = list.find(item => item.id === idOrUrl || item.url === idOrUrl || item.filename === idOrUrl);
  return match || list[0] || null;
}

if (typeof window !== 'undefined') {
  window.findInfographicBackground = findInfographicBackground;
  if (!window.QNA) window.QNA = {};
  window.QNA.findInfographicBackground = findInfographicBackground;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = findInfographicBackground;
}

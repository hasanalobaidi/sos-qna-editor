window.QNA = window.QNA || {};

// Returns a deep copy of `value` with every string that exactly matches a key of `urlMap`
// replaced by its new link (nested fields such as infographicFields included).
// One function per file (QNA rule).
window.QNA.replaceEditableCopyUrls = function replaceEditableCopyUrls(value, urlMap) {
  const map = urlMap || {};
  return JSON.parse(JSON.stringify(value === undefined ? null : value), (_key, v) => (
    typeof v === 'string' && Object.prototype.hasOwnProperty.call(map, v) ? map[v] : v
  ));
};

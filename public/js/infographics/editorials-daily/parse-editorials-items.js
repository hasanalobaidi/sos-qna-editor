// Safely parses itemsJson for «افتتاحيات الصحف».
// Never invents data on empty or malformed JSON (Rule C6); only '__DEFAULT__' loads the 5 reference items.
// One function per file (Rule A1).

function parseEditorialsItems(rawJson) {
  var getDefaults = (typeof window !== 'undefined' && window.QNA && window.QNA.getDefaultEditorialsItems)
    || (typeof require === 'function' ? require('./get-default-editorials-items.js') : null);

  if (rawJson === '__DEFAULT__') {
    return typeof getDefaults === 'function' ? getDefaults() : [];
  }
  if (rawJson === undefined || rawJson === null || String(rawJson).trim() === '') {
    return [];
  }

  var parsed = null;
  if (Array.isArray(rawJson)) {
    parsed = rawJson;
  } else {
    try {
      parsed = JSON.parse(String(rawJson));
    } catch (err) {
      console.warn('[QNA] parseEditorialsItems: invalid itemsJson', err && err.message ? err.message : err);
      return [];
    }
  }
  if (!Array.isArray(parsed)) return [];

  var validPapers = ['sharq', 'watan', 'arab', 'raya', 'peninsula', 'custom', 'none']; // v3.14.85: 'none' = «بدون شعار (مؤقتاً)»
  return parsed.slice(0, 6).map(function (entry) {
    var obj = (entry && typeof entry === 'object') ? entry : {};
    var pid = String(obj.paperId || 'sharq');
    if (validPapers.indexOf(pid) === -1) pid = 'sharq';
    var cx = (obj.customX !== null && obj.customX !== undefined && obj.customX !== '' && Number.isFinite(Number(obj.customX)))
      ? Number(obj.customX)
      : null;
    var cy = (obj.customY !== null && obj.customY !== undefined && obj.customY !== '' && Number.isFinite(Number(obj.customY)))
      ? Number(obj.customY)
      : null;
    var side = (obj.colSide === 'left' || obj.colSide === 'center' || obj.colSide === 'right') ? obj.colSide : null;
    return {
      paperId: pid,
      customLogoUrl: obj.customLogoUrl ? String(obj.customLogoUrl) : '',
      prefix: obj.prefix !== undefined && obj.prefix !== null ? String(obj.prefix) : 'قالت الصحيفة',
      text: obj.text !== undefined && obj.text !== null ? String(obj.text) : '',
      customX: cx,
      customY: cy,
      colSide: side
    };
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.parseEditorialsItems = parseEditorialsItems;
}
if (typeof module !== 'undefined' && module.exports) module.exports = parseEditorialsItems;

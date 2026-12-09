// Safely parses itemsJson for «موجز الأخبار».
// Preserves optional manual coordinates (customX, customY) per box alongside { city, text, fullRow }.
// - '__DEFAULT__' -> initial artwork layout sample (8 cards).
// - '' or '[]' -> [] (empty; never invents data).
// - unrecognisable input -> logs warning and returns [] (Rule B1 & C6).
// One function per file (Rule A1).

function parseMojazItems(rawItemsJson) {
  if (rawItemsJson === '__DEFAULT__') {
    var getDefaults = (typeof window !== 'undefined' && window.QNA && window.QNA.getDefaultMojazItems)
      || (typeof require === 'function' ? require('./get-default-mojaz-items.js') : null);
    return typeof getDefaults === 'function' ? getDefaults() : [];
  }
  if (rawItemsJson === undefined || rawItemsJson === null || String(rawItemsJson).trim() === '') {
    return [];
  }
  try {
    var parsed = typeof rawItemsJson === 'string' ? JSON.parse(rawItemsJson) : rawItemsJson;
    if (!Array.isArray(parsed)) {
      console.warn('[QNA] parseMojazItems: expected array in itemsJson');
      return [];
    }
    return parsed.slice(0, 16).map(function (entry) {
      var obj = (entry && typeof entry === 'object') ? entry : {};
      var cx = (obj.customX !== undefined && obj.customX !== null && obj.customX !== '' && Number.isFinite(Number(obj.customX)))
        ? Math.round(Number(obj.customX) * 100) / 100
        : null;
      var cy = (obj.customY !== undefined && obj.customY !== null && obj.customY !== '' && Number.isFinite(Number(obj.customY)))
        ? Math.round(Number(obj.customY) * 100) / 100
        : null;
      return {
        city: obj.city !== undefined && obj.city !== null ? String(obj.city) : '',
        text: obj.text !== undefined && obj.text !== null ? String(obj.text) : '',
        fullRow: Boolean(obj.fullRow),
        customX: cx,
        customY: cy
      };
    });
  } catch (err) {
    console.warn('[QNA] parseMojazItems: invalid itemsJson', err && err.message ? err.message : err);
    return [];
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.parseMojazItems = parseMojazItems;
}
if (typeof module !== 'undefined' && module.exports) module.exports = parseMojazItems;

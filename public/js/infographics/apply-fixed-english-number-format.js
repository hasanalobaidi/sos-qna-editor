// v3.10.51 — Returns a copy of an English الثوابت template's fields with every linked number written in
// English (LTR) order (see format-fixed-english-number.js). Text fields are not touched.
// One function per file (Rule A1).

function applyFixedEnglishNumberFormat(enTemplateId, fields) {
  var out = Object.assign({}, fields || {});
  var Q = (typeof window !== 'undefined' && window.QNA) || {};
  var keysOf = Q.getFixedEnglishNumberKeys || (typeof require === 'function' ? require('./get-fixed-english-number-keys.js') : null);
  var format = Q.formatFixedEnglishNumber || (typeof require === 'function' ? require('./format-fixed-english-number.js') : null);
  if (typeof keysOf !== 'function' || typeof format !== 'function') {
    console.warn('[QNA] English number format helpers missing — numbers left as they are');
    return out;
  }
  keysOf(enTemplateId).forEach(function (k) {
    if (out[k] !== undefined && out[k] !== null) out[k] = format(enTemplateId, k, out[k]);
  });
  return out;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyFixedEnglishNumberFormat = applyFixedEnglishNumberFormat;
}
if (typeof module !== 'undefined' && module.exports) module.exports = applyFixedEnglishNumberFormat;

// v3.12.10 — «اغلاق البورصة» takes the same data as «ختام البورصة». Every closing source (QNA article,
// QSE live, QSE rankings, Al Majmoua paste) refuses to fill when the open template is not
// 'infographic-stock-closing' (isCurrentAutoFillTarget — the «template changed while fetching» guard).
// This wraps that guard once: a list that accepts «ختام البورصة» also accepts «اغلاق البورصة».
// Exact ids only (Rule C6); every other list goes to the original unchanged. Add-don't-edit rule.
// Load order: after is-current-auto-fill-target.js. One function per file (Rule A1).

function installQseClosingAutoFillTarget() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.isCurrentAutoFillTarget;
  if (typeof original !== 'function') {
    console.warn('[QNA] isCurrentAutoFillTarget missing; «اغلاق البورصة» auto-fill guard not installed');
    return false;
  }
  if (original.qnaQseClosingWrapped) return true;
  const wrapped = function (templates, requestedDate) {
    const list = Array.isArray(templates) && templates.includes('infographic-stock-closing') && !templates.includes('infographic-qse-closing')
      ? templates.concat('infographic-qse-closing')
      : templates;
    return original(list, requestedDate);
  };
  wrapped.qnaQseClosingWrapped = true;
  window.QNA.isCurrentAutoFillTarget = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installQseClosingAutoFillTarget = installQseClosingAutoFillTarget;
  installQseClosingAutoFillTarget();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installQseClosingAutoFillTarget;

// t3 wraps to two lines in the PSD sample, so newlines are preserved by the
// white-space: pre-wrap rule on .t3 — never collapse them here.
// v3.14.153: the raw text is kept in data-raw-text; in English the 35-character cap and the
// word-count split are skipped — keepExcellencyCallerTitleFullSize lays the title out by width.
window.QNA.setT3 = function(text) {
  const el = document.getElementById('t3');
  const isLtr = typeof window.QNA.isLtrContent === 'function' && window.QNA.isLtrContent(window.QNA.contentLang);
  if (el) el.dataset.rawText = String(text || '');
  if (isLtr) {
    if (el) el.textContent = String(text || '');
    if (window.QNA.updateExcellencyCallerPositions) window.QNA.updateExcellencyCallerPositions();
    if (window.QNA.fitCallerLines) window.QNA.fitCallerLines();
    return;
  }
  const formattedText = (window.QNA.wrapExcellencyCallerLineAtLimit)
    ? window.QNA.wrapExcellencyCallerLineAtLimit(text, 35)
    : (text || '');

  if (el) {
    el.textContent = window.QNA.formatExcellencyCallerTitleTwoLines ? window.QNA.formatExcellencyCallerTitleTwoLines(formattedText) : formattedText; // v3.13.89 hook
  }
  if (window.QNA.updateExcellencyCallerPositions) {
    window.QNA.updateExcellencyCallerPositions();
  }
  // A longer title may need to shrink to stay inside the portrait column
  if (window.QNA.fitCallerLines) window.QNA.fitCallerLines();
  if (window.QNA.wrapWideExcellencyCallerTitle) window.QNA.wrapWideExcellencyCallerTitle(el); // v3.13.89 hook
};

// v3.13.73 feature, own file since v3.13.89 — اتصال معاليه: «الصفة الرسمية» (t3) on two lines, at most 7 words on line 1.
// Moved out of setT3 (which is back to its stable job, plus a one-line hook). Pure text → text, no DOM.
window.QNA = window.QNA || {};
window.QNA.formatExcellencyCallerTitleTwoLines = function(text) {
  let formattedText = String(text || '');
  const raw = formattedText.trim();
  if (!raw) return formattedText;
  const existingLines = raw.split(/\r?\n/).map(function(l) { return l.replace(/\s+/g, ' ').trim(); }).filter(Boolean);
  const allWords = existingLines.join(' ').split(/\s+/).filter(Boolean);
  if (existingLines.length === 1 && allWords.length > 7) {
    formattedText = allWords.slice(0, 7).join(' ') + '\n' + allWords.slice(7).join(' ');
  } else if (existingLines.length >= 2) {
    const firstWords = existingLines[0].split(/\s+/).filter(Boolean);
    if (firstWords.length > 7) {
      formattedText = allWords.slice(0, 7).join(' ') + '\n' + allWords.slice(7).join(' ');
    } else {
      formattedText = existingLines[0] + '\n' + existingLines.slice(1).join(' ');
    }
  } else if (existingLines.length === 1 && allWords.length >= 5 && raw.length > 44) {
    const splitAt = Math.min(7, Math.ceil(allWords.length / 2) + 1);
    formattedText = allWords.slice(0, splitAt).join(' ') + '\n' + allWords.slice(splitAt).join(' ');
  }
  return formattedText;
};

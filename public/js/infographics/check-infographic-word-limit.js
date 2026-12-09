// v3.10.63 — shows or hides one word-limit note (see render-infographic-word-limit-warnings.js).
// Counts lines exactly as the template lays them out (splitTextIntoWordLines), so the note
// appears precisely when the preview shows more lines than allowed. Returns true when over.
function checkInfographicWordLimit(text, limit, note, isLtr) {
  if (!note || !limit) return false;
  const split = window.QNA && window.QNA.splitTextIntoWordLines;
  if (typeof split !== 'function') {
    console.warn('[QNA] checkInfographicWordLimit: splitTextIntoWordLines missing');
    return false;
  }
  const maxLines = Number(limit.maxLines);
  const perLine = Number(limit.maxWordsPerLine);
  const lines = split(text, perLine);
  const words = lines.join(' ').split(/\s+/).filter(Boolean).length;
  const over = maxLines >= 1 && lines.length > maxLines;
  if (over) {
    note.textContent = isLtr
      ? `⚠️ Max ${maxLines} lines, ${perLine} words each (${maxLines * perLine} words). Now: ${words} words → ${lines.length} lines. Shorten the text.`
      : `⚠️ الحد الأقصى ${maxLines === 2 ? 'سطران' : maxLines + ' أسطر'}، ${perLine} كلمات في كل سطر (${maxLines * perLine} كلمات). الحالي: ${words} كلمة ← ${lines.length} أسطر. اختصر النص.`;
    note.style.display = 'block';
  } else {
    note.textContent = '';
    note.style.display = 'none';
  }
  return over;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.checkInfographicWordLimit = checkInfographicWordLimit;
}

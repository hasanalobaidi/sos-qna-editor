// Formats a caller line (t1, t2, or t3) for English mode in Excellency call
// by enforcing a max limit of 35 characters per line, wrapping onto a second
// line at natural word boundaries.
window.QNA = window.QNA || {};
window.QNA.wrapExcellencyCallerLineAtLimit = function(text, maxChars) {
  if (!text || typeof text !== 'string') return text || '';
  const limit = typeof maxChars === 'number' ? maxChars : 35;

  // English / LTR mode check
  const isLtr = document.documentElement.dir === 'ltr' ||
                document.documentElement.lang === 'en' ||
                (document.body && document.body.classList.contains('content-ltr')) ||
                (window.QNA.isLtrContent && window.QNA.isLtrContent(document.documentElement.lang || ''));
  if (!isLtr) return text;

  const rawLines = text.split('\n');
  const resultLines = [];

  rawLines.forEach(function(rawLine) {
    const trimmed = rawLine.trim();
    if (trimmed.length <= limit) {
      resultLines.push(trimmed);
      return;
    }

    const words = trimmed.split(/\s+/);
    let currentLine = '';

    words.forEach(function(word) {
      if (!currentLine) {
        currentLine = word;
      } else if ((currentLine + ' ' + word).length <= limit) {
        currentLine += ' ' + word;
      } else {
        resultLines.push(currentLine);
        currentLine = word;
      }
    });

    if (currentLine) {
      resultLines.push(currentLine);
    }
  });

  return resultLines.join('\n');
};

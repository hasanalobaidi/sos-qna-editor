// v3.10.42 — True when the text contains any Arabic letter.
// Used to stop Arabic text leaking into the English companion copies.
// One function per file (Rule A1).

function hasArabicLetters(text) {
  return /[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿]/.test(String(text == null ? '' : text));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.hasArabicLetters = hasArabicLetters;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = hasArabicLetters;
}

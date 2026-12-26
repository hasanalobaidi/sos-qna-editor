// v3.14.152 — «أسعار المعادن في الأسبوع»: a change typed on the English view («- 0.25», «-0.25», «0.25», «0.25- %») written
// back the Arabic artwork's way — the number first, the minus AFTER it («0.25-»), no «%» (it is on the plate). A zero has no
// sign. A value with no number is returned unchanged (the Arabic box shows it as typed, never a guessed number).
// One function per file (Rule A1).

function toMetalsWeeklyArabicPct(raw) {
  const text = String(raw == null ? '' : raw).replace(/[‎‏؜​-‍﻿‪-‮⁦-⁩]/g, '')
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660)).replace(/٫/g, '.').replace(/−/g, '-').trim();
  const m = text.match(/\d+(?:\.\d+)?/);
  if (!m) return String(raw == null ? '' : raw);
  return m[0] + (/-/.test(text) && Number(m[0]) !== 0 ? '-' : '');
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.toMetalsWeeklyArabicPct = toMetalsWeeklyArabicPct;
}
if (typeof module !== 'undefined' && module.exports) module.exports = toMetalsWeeklyArabicPct;

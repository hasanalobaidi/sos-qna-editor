// v3.12.96 — «أسعار المعادن اليوم» English Instagram: a change written the English way, as Hasan's English artwork
// («- 0.56»): the sign FIRST with a space, then the number; the «%» is on the plate. Accepts the Arabic copy's value
// in any order («0.56-», «-0.56», «0.56- %», «−0.56»). A zero has no sign; a value with no digits is returned
// without its «%», unchanged (the box shows it as typed). One function per file (Rule A1).

export default function normalizeMetalsDailyChangeEn(raw) {
  const text = String(raw ?? '').replace(/[⁦-⁩‎‏]/g, '').trim();
  const match = text.match(/\d[\d.,]*/);
  if (!match) return text.replace(/%/g, '').trim();
  const digits = match[0].replace(/,/g, '');
  const negative = /[-−]/.test(text);
  return (negative && Number(digits) !== 0 ? '- ' : '') + digits;
}

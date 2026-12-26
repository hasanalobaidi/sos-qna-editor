// Where a tatweel (U+0640) may go in an Arabic word: after a letter that joins FORWARD, before a
// letter that joins BACKWARD, and never inside the lam–alef ligature. Returns the character
// indices a tatweel may follow.
//
// The lam–alef ligature is mandatory in Arabic: لا / لأ / لإ / لآ are one glyph and a tatweel
// cannot be pushed between them without breaking the word. «الإمارات» is the name that catches
// this - without the rule it sets as «الــــإمارات».
const JOINS_FORWARD = new Set([...'بتثجحخسشصضطظعغفقكلمنهيئ']);
const NEVER_JOINS_BACKWARD = new Set([...'  ء']);
const ALEF_FORMS = new Set([...'اأإآ']);

export function findKashidaSlots(text) {
  const slots = [];
  for (let i = 0; i < text.length - 1; i++) {
    if (!JOINS_FORWARD.has(text[i])) continue;
    if (NEVER_JOINS_BACKWARD.has(text[i + 1])) continue;
    if (text[i] === 'ل' && ALEF_FORMS.has(text[i + 1])) continue;
    slots.push(i);
  }
  return slots;
}

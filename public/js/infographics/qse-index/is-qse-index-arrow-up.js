// v3.12.08 — «افتتاح البورصة»: is today's arrow the green «up» one or the red «down» one?
// Same reading as «افتتاحية البورصة» (apply-stock-arrow-direction.js), kept in its own pure function:
// «أعلى» / «أسفل» in the arrow field force it; «تلقائي» (or empty) reads the حركة field —
// خسر / خسارة / هبوط / تراجع / انخفاض → down, anything else → up.
// One function per file (Rule A1).

export default function isQseIndexArrowUp(values) {
  const choice = String((values && values.arrow) || '').trim();
  if (/أسفل|هبوط|down|تراجع|نزول/.test(choice)) return false;
  if (/أعلى|صعود|up|ارتفاع|ربح/.test(choice)) return true;
  const move = String((values && values.direction) || '');
  return !/خسر|خسار|هبوط|تراجع|انخفاض/.test(move);
}

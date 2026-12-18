// Counts a thing in Arabic instead of pasting a number in front of a plural.
//
// Arabic counts in four shapes, and «2 صناديق» or «5 عنصر» reads to a native speaker the way
// "2 boxes were" and "5 item" read in English: understandable, and visibly written by a machine.
// These strings are shown to designers in the newsroom, so they are worth getting right.
//
//   1      → the singular alone, with no numeral: صندوق
//   2      → the dual, with no numeral: صندوقان
//   3–10   → the numeral with the plural: 5 صناديق
//   11+    → the numeral with the singular in the accusative: 12 صندوقاً
//
// The caller supplies all four forms because they are irregular and cannot be derived: only the
// person writing the sentence knows that the dual of صندوق is صندوقان and its plural صناديق.
export function formatArabicCount(count, forms) {
  const n = Math.abs(Number(count) || 0);
  if (n === 1) return forms.one;
  if (n === 2) return forms.two;
  if (n >= 3 && n <= 10) return `${n} ${forms.few}`;
  return `${n} ${forms.many}`;
}

// The PSD writes a negative goal difference minus-LAST: «4-», «2-», «8-». That is how the printed
// graphic reads in RTL, and relying on the browser's bidi to produce it is not dependable across
// the desktop and headless-Chromium render paths, so the string is built explicitly.
//
// Empty input must stay empty. Number('') is 0, so a blank cell would otherwise print a stray «0»
// on an unused row - the rows a competition with fewer than 12 teams leaves empty.
export function formatGoalDiff(value) {
  if (value === null || value === undefined) return '';
  if (typeof value === 'string' && value.trim() === '') return '';
  const n = Number(value);
  if (!Number.isFinite(n)) return '';
  return n < 0 ? Math.abs(n) + '-' : String(n);
}

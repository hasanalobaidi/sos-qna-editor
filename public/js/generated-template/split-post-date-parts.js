// Splits the post's date into its weekday and the rest, for a design that prints them in two
// separate boxes.
//
// The «في حوار/تصريح لـ قنا» design puts the weekday and the date either side of a "|" that is
// painted into the background artwork, so they cannot be one string. Given only `values.date`,
// both boxes rendered the same text.
//
// format-post-date.js builds every language the same way — `${day} ${D} ${month} ${year}` — so
// the weekday is always the first token and the split is the first space. That holds for Arabic,
// English, French, German, Spanish and Russian alike, which is why this splits on position
// rather than matching a list of day names it would have to keep up to date.
//
// A date with no space (or an empty one) returns the whole string as the date and an empty day,
// so a template that asks for a weekday it was never given prints nothing rather than a repeat.
export function splitPostDateParts(dateText) {
  const text = String(dateText == null ? '' : dateText).trim();
  if (!text) return { day: '', date: '' };
  const space = text.indexOf(' ');
  if (space === -1) return { day: '', date: text };
  return { day: text.slice(0, space), date: text.slice(space + 1).trim() };
}

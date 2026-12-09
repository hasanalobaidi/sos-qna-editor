// Rewrites Arabic-Indic and Persian digits as the Western ones QNA publishes with.
//
//   ٠١٢٣٤٥٦٧٨٩  U+0660-0669  Arabic-Indic — what most Arabic news systems and Word produce
//   ۰۱۲۳۴۵۶۷۸۹  U+06F0-06F9  Extended Arabic-Indic (Persian/Urdu), which looks similar and is not
//
// The agency's posts use 0123456789 in Arabic and in every other language, so a pasted headline
// carrying ٢٠٢٦ has to become 2026. Typing digits was never the problem — the keyboard produces
// U+0030-0039 and the brand fonts render those Western — it is PASTED text that brings the other
// characters in, from a wire story or a document.
//
// The Persian range is included because it is a different set of code points that renders almost
// identically: leaving it out would fix the common case and leave a rarer one that looks fixed.
//
// Every replacement is ONE character for ONE character, which is what makes this safe to run on
// text someone is in the middle of typing: the string length never changes, so a caret sitting at
// offset 14 is still in the right place afterwards.
export function toWesternDigits(value) {
  return String(value == null ? '' : value)
    .replace(/[٠-٩]/g, d => String.fromCharCode(d.charCodeAt(0) - 0x0660 + 48))
    .replace(/[۰-۹]/g, d => String.fromCharCode(d.charCodeAt(0) - 0x06F0 + 48));
}

// Live-typing version of filterUnText for the UN templates' T2 (التمهيدي) box.
//
// filterUnText trims the text, which is right for the post but wrong while typing: the
// T2 input handler wrote the trimmed value back into the box, so a space typed at the end
// was deleted instantly and words could never be separated. This keeps the same rules
// (# removed, _ becomes a space, repeated spaces collapsed, no leading spaces) but leaves
// the trailing space in the box. The post itself still uses the fully trimmed text.
function filterUnTypingText(text) {
  if (text == null) return '';
  return String(text)
    .replace(/#/g, '')
    .replace(/_/g, ' ')
    .replace(/[^\S\r\n]+/g, ' ')
    .replace(/^[ \t]+/gm, '');
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.filterUnTypingText = filterUnTypingText;
}

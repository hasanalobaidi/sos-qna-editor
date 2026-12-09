window.QNA = window.QNA || {};

// True when a text message is nothing but emoji (plus whitespace) — used to
// render such messages at a larger size, WhatsApp-style. Strips whitespace,
// ZWJ, variation selectors, skin-tone and regional-indicator modifiers, and all
// pictographic characters; if nothing remains and at least one emoji was
// present, it's emoji-only.
window.QNA.isEmojiOnlyText = function isEmojiOnlyText(text) {
  const t = String(text || '').trim();
  if (!t) return false;
  if (!/\p{Extended_Pictographic}/u.test(t)) return false;
  const stripped = t
    .replace(/[\s‍️\u{1F3FB}-\u{1F3FF}\u{1F1E6}-\u{1F1FF}]/gu, '')
    .replace(/\p{Extended_Pictographic}/gu, '');
  return stripped.length === 0;
};

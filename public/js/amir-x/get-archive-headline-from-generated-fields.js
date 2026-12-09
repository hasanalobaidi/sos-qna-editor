// v3.10.96 — a generated template (e.g. منشور الأمير على X) has no headline field, so the archive
// card title comes from its text. Whitespace is collapsed and the title is cut to 120 characters:
// the full post can be 3000 characters, far too long for archive cards, logs and Telegram notes.
window.QNA = window.QNA || {};
window.QNA.getArchiveHeadlineFromGeneratedFields = function getArchiveHeadlineFromGeneratedFields(generatedFields, maxLength = 120) {
  if (!generatedFields) return '';
  const raw = generatedFields.postText || generatedFields.statement || generatedFields.headline || '';
  const text = String(raw).replace(/\s+/g, ' ').trim();
  return text.length > maxLength ? text.slice(0, maxLength - 1).trimEnd() + '…' : text;
};

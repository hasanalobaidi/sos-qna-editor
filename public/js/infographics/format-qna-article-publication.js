// One function per file (QNA rule). Display QNA's reported publication clock.
function formatQnaArticlePublication(publication) {
  if (!publication) return 'وقت نشر الخبر غير متاح';
  const raw = String(publication).trim();
  const noOffset = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?$/.test(raw);
  const date = new Date(noOffset ? raw + 'Z' : raw);
  if (Number.isNaN(date.getTime())) return 'وقت نشر الخبر غير متاح';
  return 'تاريخ ووقت نشر الخبر بحسب قنا: ' + new Intl.DateTimeFormat('ar-QA', {
    timeZone: 'UTC', dateStyle: 'full', timeStyle: 'short'
  }).format(date);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.formatQnaArticlePublication = formatQnaArticlePublication;
}
if (typeof module !== 'undefined' && module.exports) module.exports = formatQnaArticlePublication;

window.QNA = window.QNA || {};

// File name for «حفظ نسخة على جهازك»: headline-based (same cleaning as exports), then the
// Qatar date-time, then .qnap for a post or .qnai for an infographic.
// One function per file (QNA rule).
window.QNA.getEditableCopyFilename = function getEditableCopyFilename(kind, metadata) {
  const m = metadata || {};
  let base = '';
  if (m.headline && typeof window.filenameFromHeadline === 'function') {
    base = window.filenameFromHeadline(m.headline) || '';
  }
  if (!base) base = String(m.template || 'qna').replace(/[^\w؀-ۿ-]+/g, '_');
  base = base.replace(/\.(png|jpe?g|webp)$/i, '').slice(0, 60);
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Qatar', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hour12: false
  }).formatToParts(new Date()).reduce((acc, p) => { acc[p.type] = p.value; return acc; }, {});
  const stamp = `${parts.year}-${parts.month}-${parts.day}_${parts.hour}${parts.minute}`;
  return `${base}_${stamp}.${kind === 'infographic' ? 'qnai' : 'qnap'}`;
};

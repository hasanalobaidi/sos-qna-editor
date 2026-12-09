// v3.13.62 — «أسعار المعادن في الأسبوع»: show, under the data card, how the week compares with QNA's official weekly gold
// article (the route's `article`): ✓ match (green), ✗ mismatch with every differing number (red — do not export before
// checking), ⏳ not out yet (it appears on the Thursday ~09:00–14:00; checked again automatically), or unreadable.
// box = the card's check line. Returns the status shown. One function per file (Rule A1).

function showMetalsWeeklyArticleCheck(box, article) {
  if (!box) { console.warn('[QNA] «أسعار المعادن في الأسبوع»: article check box missing'); return ''; }
  const a = article || { status: 'not-yet' };
  const paint = (bg, color, text) => { box.style.display = 'block'; box.style.background = bg; box.style.color = color; box.textContent = text; };
  const when = a.publishDateTime ? ' (' + String(a.publishDateTime).slice(11, 16) + ')' : '';
  if (a.status === 'match') paint('#e6f7ec', '#0e703c', '✓ مطابق لخبر قنا الأسبوعي الرسمي «' + (a.title || '') + '»' + when + ': الأسعار التسعة ونسب التغير.');
  else if (a.status === 'mismatch') paint('#fde8e8', '#c5192d', '✗ يختلف عن خبر قنا الأسبوعي «' + (a.title || '') + '»' + when + ' — راجع قبل التصدير:\n' + (a.diffs || []).join('\n'));
  else if (a.status === 'unreadable') paint('#fff3cd', '#856404', '⚠ صدر خبر قنا الأسبوعي' + when + ' لكن تعذّرت قراءة أرقامه؛ راجع الأرقام يدوياً مع الخبر.');
  else paint('#e8f4fd', '#004085', '⏳ لم يصدر خبر قنا الأسبوعي لأسعار الذهب بعد (يصدر الخميس عادة بين 9 صباحاً و2 ظهراً). الأرقام من نشرتي الأحد والخميس، وسيُتحقق منها تلقائياً عند صدوره.');
  box.style.whiteSpace = 'pre-line';
  return a.status || 'not-yet';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.showMetalsWeeklyArticleCheck = showMetalsWeeklyArticleCheck;
}
if (typeof module !== 'undefined' && module.exports) module.exports = showMetalsWeeklyArticleCheck;

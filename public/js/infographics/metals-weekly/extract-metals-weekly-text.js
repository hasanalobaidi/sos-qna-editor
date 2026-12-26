// «أسعار المعادن في الأسبوع»: the card's paste box — read a pasted QNA metals bulletin with the editor's own parser
// (parse-metal-prices-article.js) and fill the six prices + the chosen week's Thursday date line. All six prices must be
// there (nothing partial). When the text carries its own day («الدوحة في 29 أكتوبر /قنا/») and that is not the chosen
// Thursday, it is refused — a bulletin of another day never goes out under this week. Returns true when filled.
// One function per file (Rule A1).

function extractMetalsWeeklyText(text, status, weekSelect) {
  if (!status || !weekSelect) { console.warn('[QNA] «أسعار المعادن في الأسبوع»: paste controls missing'); return false; }
  const Q = window.QNA || {};
  const show = (kind, message) => {
    status.style.display = 'block';
    status.style.background = kind === 'ok' ? '#e6f7ec' : kind === 'warn' ? '#fff3cd' : '#fde8e8';
    status.style.color = kind === 'ok' ? '#0e703c' : kind === 'warn' ? '#856404' : '#c5192d';
    status.textContent = message;
  };
  const raw = String(text || '').trim();
  if (!raw) { show('warn', 'يرجى لصق نشرة قنا لأسعار المعادن (يوم الخميس) أولاً.'); return false; }
  if ((window.state && window.state.template) !== 'infographic-metals-weekly') { show('error', '⚠ القالب المفتوح ليس «أسعار المعادن في الأسبوع».'); return false; }
  const thursday = weekSelect.value;
  const dateLine = typeof Q.formatMetalsWeeklyDate === 'function' ? Q.formatMetalsWeeklyDate(thursday) : '';
  if (!dateLine) { show('error', '⚠ الأسبوع المختار لا ينتهي بيوم خميس صالح.'); return false; }
  const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  const latin = raw.replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660));
  const own = /الدوحة\s+في\s+(\d{1,2})\s+(\S+)/.exec(latin);
  if (own) {
    const day = Number(thursday.slice(8, 10));
    const month = months[Number(thursday.slice(5, 7)) - 1];
    if (Number(own[1]) !== day || own[2].replace(/^ا/, 'أ') !== month.replace(/^ا/, 'أ')) {
      show('error', '⚠ النص المنسوخ نشرة يوم ' + own[1] + ' ' + own[2] + '، وليس خميس الأسبوع المختار (' + dateLine + ')؛ لم يُعبَّأ شيء.');
      return false;
    }
  }
  const parsed = typeof Q.parseMetalPricesArticle === 'function' ? Q.parseMetalPricesArticle(raw) : null;
  const metals = (parsed && parsed.metals) || {};
  const fields = { week_date: dateLine };
  const missing = [];
  for (const key of ['buy1', 'sell1', 'buy2', 'sell2', 'buy0', 'sell0']) {
    const value = String(metals[key] || '').trim();
    if (!/^\d+(?:\.\d+)?$/.test(value)) missing.push(key); else fields[key] = value;
  }
  if (missing.length) { show('error', '⚠ لم أجد في النص أسعار الشراء والبيع الستة (الذهب والفضة والبلاتين)؛ لم يُعبَّأ شيء.'); return false; }
  const applied = typeof Q.applyMetalsWeeklyFields === 'function' ? Q.applyMetalsWeeklyFields(fields) : null;
  if (!applied || !applied.ok) { show('error', '⚠ تعذّرت تعبئة الحقول؛ أعد فتح القالب وحاول مجدداً.'); return false; }
  show('ok', '✓ تمت تعبئة الأسعار الستة من النص الملصق — ' + dateLine + (own ? '' : ' (النص لا يذكر تاريخه؛ تأكّد أنه نشرة يوم الخميس)') + '.');
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.extractMetalsWeeklyText = extractMetalsWeeklyText;
}
if (typeof module !== 'undefined' && module.exports) module.exports = extractMetalsWeeklyText;

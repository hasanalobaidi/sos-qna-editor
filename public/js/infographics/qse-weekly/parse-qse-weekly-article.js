// «بورصة قطر في أسبوع»: read QNA's WEEKLY Qatar Stock Exchange article (نشرة قنا or pasted). Example, 29 Oct 2026:
//   «أنهى مؤشر بورصة قطر تعاملات الأسبوع الحالي على ارتفاع بنسبة 6.27 بالمئة واضعا حدا لسلسلة التراجعات …،
//    ليضيف إلى رصيده 540.08 نقطة ليصعد إلى مستوى 9151 نقطة …»
// Gives only what such an article really holds:
//   change_percent «%6.27» / fall «%6.27-», change_points «540.08» / «540.08-» (the daily template's forms, the article's
//   own digits — never padded), and index only when the article writes it to 2 decimals («9,151.18»); a rounded level
//   («9151») is NOT used (the exchange's figure has decimals) and the reason is returned in notes.
// The direction is the word right before «بنسبة» in the weekly sentence («على ارتفاع بنسبة» → rise) — not the first
// rise / fall word in the text («سلسلة التراجعات» above is the past, not this week).
// Refused (ok:false + Arabic reason, nothing filled): a text that does not speak of the WEEK — e.g. the Thursday DAILY
// closing article («أغلق مؤشر بورصة قطر تداولاته اليوم …»), whose figures are the day's — or no readable change.
// Returns { ok, fields, notes } / { ok:false, error }. One function per file (Rule A1).

function parseQseWeeklyArticle(rawText) {
  const text = String(rawText == null ? '' : rawText)
    .replace(/[‎‏‪-‮⁦-⁩]/g, '')
    .replace(/ـ/g, '')
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x06f0))
    .replace(/٫/g, '.').replace(/٬/g, ',')
    .replace(/\s+/g, ' ')
    .trim();
  if (!text) return { ok: false, error: 'يرجى لصق نص خبر قنا الأسبوعي لبورصة قطر أولاً.' };
  const weekly = /(?:تعاملات|تداولات) الأسبوع|خلال الأسبوع|الأسبوع (?:الحالي|الجاري|المنتهي)/;
  if (!weekly.test(text) || !/بورصة قطر|المؤشر العام/.test(text)) {
    return { ok: false, error: 'هذا النص ليس خبراً أسبوعياً لبورصة قطر (لا يذكر تعاملات الأسبوع)؛ أرقام الخبر اليومي لا تصلح لـ«بورصة قطر في أسبوع».' };
  }
  const sentences = text.split(/(?<=[.؛!؟])\s+(?=\D)|\n+/);
  const sentence = sentences.find(s => weekly.test(s) && /بنسبة\s*\d/.test(s));
  if (!sentence) return { ok: false, error: 'لم أجد في الخبر نسبة تغيّر المؤشر خلال الأسبوع.' };

  const percentMatch = /بنسبة\s*(\d+(?:\.\d+)?)\s*(?:بالمئة|بالمائة|في المئة|في المائة|%)/.exec(sentence);
  if (!percentMatch) return { ok: false, error: 'لم أجد في الخبر نسبة تغيّر المؤشر خلال الأسبوع.' };
  const before = sentence.slice(Math.max(0, percentMatch.index - 40), percentMatch.index);
  const up = /(?:ارتفاع|مرتفع|صعود|مكاسب|ارتفع|صعد|ربح)\S*\s*$/.test(before.trim());
  const down = /(?:انخفاض|منخفض|تراجع|هبوط|خسار|انخفض|خسر|فقد)\S*\s*$/.test(before.trim());
  if (up === down) return { ok: false, error: 'تعذّر تحديد اتجاه المؤشر (ارتفاع أو انخفاض) في الخبر؛ لم يُعبَّأ شيء.' };
  const sign = down ? '-' : '';
  const percent = percentMatch[1];
  if (!(Number(percent) < 50)) return { ok: false, error: 'نسبة التغيّر في الخبر غير معقولة (' + percent + ')؛ لم يُعبَّأ شيء.' };

  const fields = { change_percent: '%' + percent + sign };
  const notes = [];
  // QNA writes «ليضيف / لتضيف / ليخسر / ليفقد (من) رصيده X نقطة», «مضيفا / فاقدا X نقاط»… (checked on 8 weeks, Sep–Oct 2026).
  const pointsMatch = /(?:[لو]?[يت](?:ضيف|فقد|خسر|ربح)|مضيفا|رابحا|فاقدا|خاسرا|بمقدار|قدرها)[^.،؛\d]{0,25}(\d+(?:\.\d+)?)\s*(?:نقطة|نقاط)/.exec(sentence);
  if (pointsMatch && !/مستوى\s*$/.test(sentence.slice(0, pointsMatch.index + pointsMatch[0].indexOf(pointsMatch[1])).trim())) {
    fields.change_points = pointsMatch[1] + sign;
  } else notes.push('التغيّر بالنقاط غير مذكور في الخبر');
  const levelMatch = /(?:مستوى|عند)\s*(\d[\d,]*(?:\.\d+)?)\s*(?:نقطة|نقاط)/.exec(sentence);
  if (levelMatch && /^\d{1,2},?\d{3}\.\d{2}$/.test(levelMatch[1])) {
    const digits = levelMatch[1].replace(/,/g, '');
    fields.index = digits.slice(0, -6) + ',' + digits.slice(-6);
  } else if (levelMatch) {
    notes.push('المؤشر في الخبر مقرّب (' + levelMatch[1] + ')؛ لم يُعبَّأ — رقمه الدقيق في تقرير بورصة قطر');
  } else notes.push('مستوى المؤشر غير مذكور في الخبر');
  return { ok: true, fields, notes };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.parseQseWeeklyArticle = parseQseWeeklyArticle;
}
if (typeof module !== 'undefined' && module.exports) module.exports = parseQseWeeklyArticle;

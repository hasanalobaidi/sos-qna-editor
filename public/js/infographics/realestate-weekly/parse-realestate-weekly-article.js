// «التداولات العقارية الأسبوعية» (infographic-realestate-weekly): parse QNA's weekly Real Estate bulletin text
// («بلغ حجم تداول العقارات في عقود البيع المسجلة لدى إدارة التسجيل العقاري بوزارة العدل خلال الفترة من 9 إلى 13 أغسطس
// الجاري … ليصل إجمالي حجم التداول خلال الأسبوع إلى نحو 330.375 مليون ريال»). Extracts what the text bulletin carries:
// total_value (integer millions, e.g. '330') and week_range (e.g. '(9 – 13 أغسطس 2026)'). Deal counts and municipality
// breakdowns are only in the Ministry of Justice CSVs and are noted in `notes`. One function per file (Rule A1).

function parseRealestateWeeklyArticle(rawText, defaultYear) {
  const text = String(rawText == null ? '' : rawText)
    .replace(/[‎‏‪-‮⁦-⁩]/g, '')
    .replace(/ـ/g, '')
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x06f0))
    .replace(/٫/g, '.').replace(/٬/g, ',')
    .replace(/\s+/g, ' ')
    .trim();
  if (!text) return { ok: false, error: 'يرجى لصق نص خبر قنا الأسبوعي للتداولات العقارية أولاً.' };
  if (!/تداول(?:ات)? العقارات|التسجيل العقاري/.test(text) || !/خلال الفترة من|خلال الأسبوع|النشرة الأسبوعية/.test(text)) {
    return { ok: false, error: 'هذا النص ليس خبراً أسبوعياً للتداولات العقارية (لا يذكر إدارة التسجيل العقاري وفترة الأسبوع).' };
  }

  let totalMillions = null;
  const totalMatch = /إجمالي حجم التداول خلال الأسبوع[^.\d]{0,45}?(\d+(?:\.\d+)?)\s*(مليار|مليون|ملايين)/.exec(text) ||
    /تتجاوز\s*(\d+(?:\.\d+)?)\s*(مليار|مليون|ملايين)\s*ريال خلال أسبوع/.exec(text);
  if (totalMatch) {
    const val = Number(totalMatch[1]);
    const unit = totalMatch[2];
    if (Number.isFinite(val) && val > 0) {
      totalMillions = unit === 'مليار' ? Math.floor(val * 1000) : Math.floor(val);
    }
  }
  if (!totalMillions || totalMillions <= 0) {
    return { ok: false, error: 'لم أجد إجمالي حجم التداول الأسبوعي بالمليون ريال في نص الخبر.' };
  }

  const fields = { total_value: String(totalMillions) };
  const canonMonth = m => {
    if (!m) return '';
    if (m === 'ابريل') return 'أبريل';
    if (m === 'اغسطس') return 'أغسطس';
    if (m === 'اكتوبر') return 'أكتوبر';
    return m;
  };
  const yearMatch = /\b(20\d{2})\b/.exec(text);
  const year = (yearMatch && Number(yearMatch[1])) || Number(defaultYear) || new Date().getFullYear();
  const periodMatch = /خلال الفترة من\s*(\d{1,2})\s*(?:(يناير|فبراير|مارس|أبريل|ابريل|مايو|يونيو|يوليو|أغسطس|اغسطس|سبتمبر|أكتوبر|اكتوبر|نوفمبر|ديسمبر)\s*)?(?:و)?إلى\s*(\d{1,2})\s*(يناير|فبراير|مارس|أبريل|ابريل|مايو|يونيو|يوليو|أغسطس|اغسطس|سبتمبر|أكتوبر|اكتوبر|نوفمبر|ديسمبر)/.exec(text);
  if (periodMatch) {
    const d1 = Number(periodMatch[1]);
    const m1 = canonMonth(periodMatch[2]);
    const d2 = Number(periodMatch[3]);
    const m2 = canonMonth(periodMatch[4]);
    if (m1 && m1 !== m2) {
      fields.week_range = '(' + d1 + ' ' + m1 + ' – ' + d2 + ' ' + m2 + ' ' + year + ')';
    } else if (m2) {
      fields.week_range = '(' + d1 + ' – ' + d2 + ' ' + m2 + ' ' + year + ')';
    }
  }

  return {
    ok: true,
    fields,
    notes: ['خبر قنا النصي يذكر إجمالي قيمة التداول وفترة الأسبوع فقط؛ لتعبئة أعداد الصفقات والبلديات وأنواع العقارات اضغط «جلب من النشرة الأسبوعية لوزارة العدل».']
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.parseRealestateWeeklyArticle = parseRealestateWeeklyArticle;
}
if (typeof module !== 'undefined' && module.exports) module.exports = parseRealestateWeeklyArticle;

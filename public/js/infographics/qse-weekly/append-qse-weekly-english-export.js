// «بورصة قطر في أسبوع»: exporting the Arabic Instagram / X copy (infographic-qse-weekly) also exports the English
// Instagram 1080×1350 (infographic-qse-weekly-en, Hasan 4 Nov 2026) with the SAME data — the Arabic copy's export
// snapshot (typed edits included): the week line read back from the Arabic text (parseQseWeeklyWeekRange) and written
// the English artwork's way («October (25-29) 2026»), every number in Latin digits, the ten companies by their OFFICIAL
// Qatar Stock Exchange English names (translateStockClosingCompanyToEnglish → get-qse-listed-companies.js — the weekly
// report's Arabic short names are that list's own `ar` names). The English page (the daily English page code) sorts the
// rows and writes «+X» / «-X», «0.250%». Same checks as the daily «اغلاق البورصة» English copy: when the week cannot be
// read, a figure is empty / not a number, or a company has no official English name, the English copy is SKIPPED and
// the editor is warned (warnCompanionEnglishSkipped); the Arabic copies still export (Rule C6: never guessed).
// Exact ids only; an English copy already in the list is not added twice. One function per file (Rule A1).

function appendQseWeeklyEnglishExport(items) {
  if (!Array.isArray(items)) return items;
  const main = items.find(item => item && item.template === 'infographic-qse-weekly');
  if (!main || items.some(item => item && item.template === 'infographic-qse-weekly-en')) return items;
  const Q = (typeof window !== 'undefined' && window.QNA) || {};
  const fields = main.infographicFields || {};
  const latin = value => String(value == null ? '' : value).replace(/[‎‏‪-‮⁦-⁩]/g, '')
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x06f0))
    .replace(/٫/g, '.').replace(/٬/g, ',').replace(/−/g, '-').trim();
  const week = typeof Q.parseQseWeeklyWeekRange === 'function' ? Q.parseQseWeeklyWeekRange(fields.week_range) : null;
  const weekEn = week && typeof Q.formatQseWeeklyWeekRangeEn === 'function' ? Q.formatQseWeeklyWeekRangeEn(week.startIso, week.endIso) : '';
  const english = { ...fields, week_range: weekEn };
  const bad = [];
  for (const key of ['index', 'trades', 'volume', 'value']) {
    const value = latin(fields[key]);
    if (!/^\d[\d,]*(?:\.\d+)?$/.test(value) || /^[0.,]+$/.test(value)) bad.push(key);
    else english[key] = value;
  }
  for (const key of ['change_points', 'change_percent']) {
    const value = latin(fields[key]);
    if (!/^[-+%\s]*\d[\d,]*(?:\.\d+)?[-+%\s]*$/.test(value) || (value.match(/[-+]/g) || []).length > 1) bad.push(key);
    else english[key] = value;
  }
  for (const key of ['gainers_count', 'losers_count', 'unchanged_count']) {
    const value = latin(fields[key]);
    if (!/^\d{1,3}$/.test(value)) bad.push(key);
    else english[key] = value;
  }
  const translate = Q.translateStockClosingCompanyToEnglish;
  const hasArabic = Q.hasArabicLetters;
  const untranslated = [];
  for (let i = 0; i < 5; i++) {
    for (const side of ['gainer', 'loser']) {
      const nameKey = side + '_name_' + i;
      const pctKey = side + '_pct_' + i;
      const name = String(fields[nameKey] || '').trim();
      const nameEn = name && typeof translate === 'function' ? String(translate(name) || '').trim() : name;
      if (name && (!nameEn || typeof hasArabic !== 'function' || hasArabic(nameEn))) untranslated.push(name);
      english[nameKey] = nameEn;
      english[pctKey] = latin(fields[pctKey]);
    }
  }
  if (!weekEn || bad.length || untranslated.length) {
    if (typeof Q.warnCompanionEnglishSkipped === 'function') {
      Q.warnCompanionEnglishSkipped('بورصة قطر في أسبوع', [
        !weekEn ? 'تعذّرت قراءة الأسبوع' : '',
        bad.length ? 'قيم فارغة أو غير مكتملة: ' + bad.join('، ') : '',
        untranslated.length ? 'لا يوجد اسم إنجليزي معتمد لـ: ' + untranslated.join('، ') : ''
      ]);
    } else console.warn('[QNA] «بورصة قطر في أسبوع» English copy skipped');
    return items;
  }
  items.push({ ...main, template: 'infographic-qse-weekly-en',
    filename: String(main.filename || 'qna_qse_weekly').replace(/_(story|en)$/, '') + '_en',
    orientation: 'ltr', isStory: false, infographicFields: english });
  return items;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.appendQseWeeklyEnglishExport = appendQseWeeklyEnglishExport;
}
if (typeof module !== 'undefined' && module.exports) module.exports = appendQseWeeklyEnglishExport;

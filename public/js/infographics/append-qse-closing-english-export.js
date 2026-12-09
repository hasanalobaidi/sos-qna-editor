// v3.13.16 — «اغلاق البورصة»: exporting the Arabic Instagram copy (infographic-qse-closing) also exports the English
// Instagram 1080×1350 (infographic-qse-closing-en, Hasan 1 Nov 2026) with the SAME data — the Arabic copy's export
// snapshot (manual company edits included): date translated from the Arabic date (resolveCompanionEnglishDate: the day
// name must match the date), every number in Latin digits, the ten companies by their OFFICIAL Qatar Stock Exchange
// English names (translateStockClosingCompanyToEnglish → get-qse-listed-companies.js). The English page sorts the rows
// and writes «+X» / «-X», «0.250%» like its artwork. No guessing (Rule C6): when the date cannot be read, a figure is
// empty / the 00… placeholder / not a number, or a company has no official English name, the English copy is SKIPPED
// and the editor is warned (warnCompanionEnglishSkipped); the Arabic copies still export.
// Exact ids only; an English copy already in the list is not added twice. One function per file (Rule A1).

function appendQseClosingEnglishExport(items) {
  if (!Array.isArray(items)) return items;
  const main = items.find(item => item && item.template === 'infographic-qse-closing');
  if (!main || items.some(item => item && item.template === 'infographic-qse-closing-en')) return items;
  const Q = (typeof window !== 'undefined' && window.QNA) || {};
  const fields = main.infographicFields || {};
  const latin = value => String(value == null ? '' : value).replace(/[‎‏‪-‮⁦-⁩]/g, '')
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x06f0))
    .replace(/٫/g, '.').replace(/٬/g, ',').replace(/−/g, '-').trim();
  const dateEn = typeof Q.resolveCompanionEnglishDate === 'function'
    ? Q.resolveCompanionEnglishDate(fields.date, 'infographic-qse-closing-en') : '';
  const english = { ...fields, date: dateEn };
  const bad = [];
  for (const key of ['index', 'trades', 'volume', 'value']) {
    const value = latin(fields[key]);
    if (!/^\d[\d,]*(?:\.\d+)?$/.test(value) || /^[0.,]+$/.test(value)) bad.push(key);
    else english[key] = value;
  }
  for (const key of ['change_points', 'change_percent']) {
    const value = latin(fields[key]);
    const digits = (value.match(/\d[\d,]*(?:\.\d+)?/) || [''])[0];
    // The template placeholders «00.000-» / «%0.000-» are zeros WITH a minus; a real flat day is «0.000» (no sign).
    const placeholder = /^[0.,]+$/.test(digits) && value.includes('-');
    if (!/^[-+%\s]*\d[\d,]*(?:\.\d+)?[-+%\s]*$/.test(value) || (value.match(/[-+]/g) || []).length > 1 || placeholder) bad.push(key);
    else english[key] = value;
  }
  for (const key of ['gainers_count', 'losers_count', 'unchanged_count']) {
    const value = latin(fields[key]);
    if (!/^\d{1,3}$/.test(value) || value === '00') bad.push(key);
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
  if (!dateEn || bad.length || untranslated.length) {
    if (typeof Q.warnCompanionEnglishSkipped === 'function') {
      Q.warnCompanionEnglishSkipped('اغلاق البورصة', [
        !dateEn ? 'تعذّرت قراءة التاريخ' : '',
        bad.length ? 'قيم فارغة أو غير مكتملة: ' + bad.join('، ') : '',
        untranslated.length ? 'لا يوجد اسم إنجليزي معتمد لـ: ' + untranslated.join('، ') : ''
      ]);
    } else console.warn('[QNA] «اغلاق البورصة» English copy skipped');
    return items;
  }
  items.push({ ...main, template: 'infographic-qse-closing-en',
    filename: String(main.filename || 'qna_qse_closing').replace(/_(story|en)$/, '') + '_en',
    orientation: 'ltr', isStory: false, infographicFields: english });
  return items;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.appendQseClosingEnglishExport = appendQseClosingEnglishExport;
}
if (typeof module !== 'undefined' && module.exports) module.exports = appendQseClosingEnglishExport;

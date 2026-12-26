// v3.12.97 — «افتتاح البورصة»: exporting the Arabic Instagram copy (infographic-qse-index) also exports the English
// Instagram 1080×1350 (infographic-qse-index-en) with the SAME data — date translated from the Arabic date
// (resolveCompanionEnglishDate: the day name must match the date), index / points / seven sectors in Latin digits,
// direction / arrow passed as they are (the English page shows the same green / red arrow). The English page writes
// the sectors the English way («-0.43 %»). No guessing (Rule C6): when the date cannot be read, the index or the
// points are empty / the 00000 placeholder / not a number, or a sector is not one plain number, the English copy is
// SKIPPED and the editor is warned (warnCompanionEnglishSkipped); the Arabic copies still export.
// Exact ids only; an English copy already in the list is not added twice. One function per file (Rule A1).

function appendQseIndexEnglishExport(items) {
  if (!Array.isArray(items)) return items;
  const main = items.find(item => item && item.template === 'infographic-qse-index');
  if (!main || items.some(item => item && item.template === 'infographic-qse-index-en')) return items;
  const Q = (typeof window !== 'undefined' && window.QNA) || {};
  const fields = main.infographicFields || {};
  const latin = value => String(value == null ? '' : value).replace(/[‎‏‪-‮⁦-⁩]/g, '')
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x06f0))
    .replace(/٫/g, '.').replace(/٬/g, ',').replace(/−/g, '-').trim();
  const dateEn = typeof Q.resolveCompanionEnglishDate === 'function'
    ? Q.resolveCompanionEnglishDate(fields.date, 'infographic-qse-index-en') : '';
  const english = { ...fields, date: dateEn };
  const bad = [];
  for (const key of ['index', 'change']) {
    const value = latin(fields[key]);
    if (!/^\d[\d,]*(?:\.\d+)?$/.test(value) || /^[0.,]+$/.test(value)) bad.push(key);
    else english[key] = value;
  }
  for (let i = 0; i < 7; i++) {
    const key = 'sector' + i;
    const value = latin(fields[key]);
    if (!/^[-+%\s]*\d+(?:\.\d+)?[-+%\s]*$/.test(value) || (value.match(/[-+]/g) || []).length > 1) bad.push(key);
    else english[key] = value;
  }
  if (!dateEn || bad.length) {
    if (typeof Q.warnCompanionEnglishSkipped === 'function') {
      Q.warnCompanionEnglishSkipped('افتتاح البورصة', [
        !dateEn ? 'تعذّرت قراءة التاريخ' : '',
        bad.length ? 'قيم فارغة أو غير مكتملة: ' + bad.join('، ') : ''
      ]);
    }
    return items;
  }
  items.push({ ...main, template: 'infographic-qse-index-en',
    filename: String(main.filename || 'qna_qse_index').replace(/_(story|en)$/, '') + '_en',
    orientation: 'ltr', isStory: false, infographicFields: english });
  return items;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.appendQseIndexEnglishExport = appendQseIndexEnglishExport;
}
if (typeof module !== 'undefined' && module.exports) module.exports = appendQseIndexEnglishExport;

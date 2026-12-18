// v3.14.188 — «التداولات العقارية الأسبوعية» → English «Weekly Real Estate Transactions» (infographic-realestate-weekly-en,
// Hasan 15 Dec 2026): the 11 fields of the Arabic copy for the English page. Numbers in Latin digits as they are (a leading
// «0» of a count dropped: «07» → «7»; thousands commas kept); week line in English (format-realestate-week-line-en.js);
// municipalities in English (translate-realestate-municipality-en.js, the name only — the page adds «: highest trading
// value» / «: most deals»). Week line, total value and total deals must be there; a municipality that is given but not
// known, or an unreadable number, is a problem too. Returns { ok, fields, problems } — never invents a value.
// One function per file (Rule A1).

function buildRealestateWeeklyEnFields(arFields) {
  const node = typeof module !== 'undefined' && module.exports && typeof require === 'function';
  const Q = (typeof window !== 'undefined' && window.QNA) || {};
  const weekLine = typeof Q.formatRealestateWeekLineEn === 'function' ? Q.formatRealestateWeekLineEn : (node ? require('./format-realestate-week-line-en.js') : null);
  const muni = typeof Q.translateRealestateMunicipalityEn === 'function' ? Q.translateRealestateMunicipalityEn : (node ? require('./translate-realestate-municipality-en.js') : null);
  if (!weekLine || !muni) return { ok: false, fields: {}, problems: ['ملفات الترجمة غير محمّلة'] };
  const ar = arFields || {};
  const problems = [];
  const fields = {};
  const latin = v => String(v == null ? '' : v).replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x06F0)).replace(/٬/g, ',').replace(/٫/g, '.').replace(/[؜‎‏\s]/g, '');
  const labels = { total_value: 'قيمة التداولات', total_deals: 'عدد الصفقات', top_value_amount: 'قيمة أعلى بلدية', top_deals_count: 'صفقات أعلى بلدية',
    vacant_land: 'أرض فضاء', residence: 'مسكن', mixed_building: 'عمارات متنوعة', residential_units: 'وحدات سكنية' };
  for (const key of Object.keys(labels)) {
    const value = latin(ar[key]);
    if (!value) { fields[key] = ''; continue; }
    if (!/^\d{1,3}(,\d{3})*(\.\d+)?$|^\d+(\.\d+)?$/.test(value)) { problems.push(labels[key] + ': رقم غير مقروء «' + ar[key] + '»'); continue; }
    fields[key] = /^0\d/.test(value) && !value.includes('.') ? value.replace(/^0+(?=\d)/, '') : value;
  }
  if (!fields.total_value) problems.push('قيمة التداولات فارغة');
  if (!fields.total_deals) problems.push('عدد الصفقات فارغ');
  const week = String(ar.week_range == null ? '' : ar.week_range).trim();
  fields.week_range = week ? weekLine(week) : '';
  if (!fields.week_range) problems.push('الأسبوع غير مقروء «' + week + '»');
  for (const key of ['top_value_municipality', 'top_deals_municipality']) {
    const name = String(ar[key] == null ? '' : ar[key]).trim();
    fields[key] = name ? muni(name) : '';
    if (name && !fields[key]) problems.push('بلدية غير معروفة بالإنجليزية «' + name + '»');
  }
  // v3.14.192: the Arabic building type in English; an unknown typed type skips the English copy (never guessed, C6).
  const typeEn = typeof Q.translateRealestateBuildingTypeEn === 'function' ? Q.translateRealestateBuildingTypeEn : (node ? require('./translate-realestate-building-type-en.js') : null);
  const typeAr = String(ar.mixed_building_type == null ? '' : ar.mixed_building_type).trim();
  fields.mixed_building_type = typeEn ? typeEn(typeAr) : (typeAr ? '' : 'mixed');
  if (!fields.mixed_building_type) problems.push('نوع العمارات غير معروف بالإنجليزية «' + typeAr + '» — اختر نوعاً من القائمة');
  return { ok: problems.length === 0, fields, problems };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.buildRealestateWeeklyEnFields = buildRealestateWeeklyEnFields;
}
if (typeof module !== 'undefined' && module.exports) module.exports = buildRealestateWeeklyEnFields;

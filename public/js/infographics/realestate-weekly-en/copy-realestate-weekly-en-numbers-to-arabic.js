// v3.14.188 (v3.14.193: + building type) — «التداولات العقارية الأسبوعية»: the 8 numbers of the English view copied into the Arabic copy's values (as
// they are — the Arabic page uses Latin digits too). Week line and municipalities stay the Arabic ones. An empty English
// box keeps the Arabic value. Returns a NEW object. One function per file (Rule A1).

function copyRealestateWeeklyEnNumbersToArabic(enValues, arValues) {
  const en = enValues || {};
  const out = Object.assign({}, arValues || {});
  for (const key of ['total_value', 'total_deals', 'top_value_amount', 'top_deals_count', 'vacant_land', 'residence', 'mixed_building', 'residential_units']) {
    const value = String(en[key] == null ? '' : en[key]).trim();
    if (value) out[key] = value;
  }
  // v3.14.193 (Carbon review): a building type chosen on the English view goes back to the Arabic copy;
  // an English type with no Arabic match keeps the Arabic one.
  const typeAr = { mixed: 'متنوعة', residential: 'سكنية', commercial: 'تجارية', 'mixed-use': 'سكنية تجارية' }[String(en.mixed_building_type == null ? '' : en.mixed_building_type).trim().toLowerCase()];
  if (typeAr) out.mixed_building_type = typeAr;
  return out;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.copyRealestateWeeklyEnNumbersToArabic = copyRealestateWeeklyEnNumbersToArabic;
}
if (typeof module !== 'undefined' && module.exports) module.exports = copyRealestateWeeklyEnNumbersToArabic;

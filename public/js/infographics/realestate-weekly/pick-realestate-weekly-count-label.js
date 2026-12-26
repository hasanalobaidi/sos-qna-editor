// «التداولات العقارية الأسبوعية» (infographic-realestate-weekly, v3.14.16): the word written next to a count, following
// Arabic number agreement (قواعد العدد والمعدود — Hasan, 11 Nov 2026):
//   1 → singular («عمارة متنوعة») · 2 → dual («عمارتان متنوعتان») · 3–10 → plural («عمارات متنوعة»)
//   11–99 → singular accusative («أرضًا فضاء», «مسكنًا») · 100, 200 … → singular («مئة أرض»)
//   above 100 the last two digits decide (103 → plural, 125 → accusative, 101/102 → singular).
// 0 uses the plural. An empty or non-numeric count gives the designer's label from the artwork (shown on the empty template).
// Arabic-Indic digits are accepted. Unknown key → ''. One function per file (Rule A1).

// v3.14.192: optional overrideForms (same 6 keys) — the «عمارات» row's forms for the chosen building type
// (make-realestate-weekly-building-forms.js); without it the forms below are used as before.
function pickRealestateWeeklyCountLabel(key, rawCount, overrideForms) {
  const forms = {
    total_deals: { one: 'صفقة عقارية', two: 'صفقتان عقاريتان', few: 'صفقات عقارية', many: 'صفقة عقارية', hundred: 'صفقة عقارية', empty: 'صفقة عقارية' },
    top_deals_count: { one: 'صفقة', two: 'صفقتان', few: 'صفقات', many: 'صفقة', hundred: 'صفقة', empty: 'صفقة' },
    vacant_land: { one: 'أرض فضاء', two: 'أرضان فضاء', few: 'أراضٍ فضاء', many: 'أرضًا فضاء', hundred: 'أرض فضاء', empty: 'أرضًا فضاء' },
    residence: { one: 'مسكن', two: 'مسكنان', few: 'مساكن', many: 'مسكنًا', hundred: 'مسكن', empty: 'مسكنًا' },
    mixed_building: { one: 'عمارة متنوعة', two: 'عمارتان متنوعتان', few: 'عمارات متنوعة', many: 'عمارة متنوعة', hundred: 'عمارة متنوعة', empty: 'عمارات متنوعة' },
    residential_units: { one: 'وحدة سكنية', two: 'وحدتان سكنيتان', few: 'وحدات سكنية', many: 'وحدة سكنية', hundred: 'وحدة سكنية', empty: 'وحدة سكنية' }
  };
  const set = overrideForms && typeof overrideForms === 'object' ? overrideForms : forms[key];
  if (!set) return '';
  const digits = String(rawCount ?? '').trim()
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660))
    .replace(/[,٬\s]/g, '');
  if (!/^\d+$/.test(digits)) return set.empty;
  const n = Number(digits);
  const lastTwo = n % 100;
  if (n === 0) return set.few;
  if (n === 1) return set.one;
  if (n === 2) return set.two;
  if (lastTwo >= 3 && lastTwo <= 10) return set.few;
  if (lastTwo >= 11) return set.many;
  return set.hundred;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.pickRealestateWeeklyCountLabel = pickRealestateWeeklyCountLabel;
}
if (typeof module !== 'undefined' && module.exports) module.exports = pickRealestateWeeklyCountLabel;

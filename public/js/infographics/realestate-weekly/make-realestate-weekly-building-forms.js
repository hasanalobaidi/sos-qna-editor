// v3.14.192 — «التداولات العقارية الأسبوعية» (infographic-realestate-weekly): the row word of the «عمارات» row for the
// chosen building type (Hasan, 17 Dec 2026: «عمارات سكنية … عمارات متنوعة … تجارية … editable»). Field
// `mixed_building_type` holds the adjective («متنوعة», «سكنية», «تجارية», «سكنية تجارية» or any adjective the editor
// types); empty → «متنوعة» (the designer's word). The forms follow the same Arabic number agreement as every count word
// (QNA.pickRealestateWeeklyCountLabel): one «عمارة تجارية» · two «عمارتان تجاريتان» · 3–10 «عمارات تجارية» ·
// 11+ «عمارة تجارية». Typed text that already names the building («عمارة», «عمارات», «مبنى», «مبانٍ»…) is a full
// label written exactly as typed → { manual }. One function per file (Rule A1).

function makeRealestateWeeklyBuildingForms(rawType) {
  const type = String(rawType == null ? '' : rawType).replace(/\s+/g, ' ').trim();
  if (/عمار|مبن|مبا/.test(type)) return { manual: type };
  const words = (type || 'متنوعة').split(' ');
  const adjective = words.join(' ');
  const dual = words.map(w => (/ة$/.test(w) ? w.slice(0, -1) + 'تان' : w)).join(' ');
  return {
    forms: {
      one: 'عمارة ' + adjective,
      two: 'عمارتان ' + dual,
      few: 'عمارات ' + adjective,
      many: 'عمارة ' + adjective,
      hundred: 'عمارة ' + adjective,
      empty: 'عمارات ' + adjective
    }
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.makeRealestateWeeklyBuildingForms = makeRealestateWeeklyBuildingForms;
}
if (typeof module !== 'undefined' && module.exports) module.exports = makeRealestateWeeklyBuildingForms;

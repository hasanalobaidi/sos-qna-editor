// v3.14.192 — «التداولات العقارية الأسبوعية» → English: the Arabic building type (field mixed_building_type) in English for
// the «… buildings» row. Empty / «متنوعة» → 'mixed'; «سكنية» → 'residential'; «تجارية» → 'commercial';
// «سكنية تجارية» / «تجارية سكنية» → 'mixed-use' (the English term; fits the 224 px row). A typed full label («عمارات سكنية», «عمارتان تجاريتان»…)
// is read by its adjective. Anything else → '' (unknown: the English copy is skipped with a message, never guessed — C6).
// One function per file (Rule A1).

function translateRealestateBuildingTypeEn(rawType) {
  const words = String(rawType == null ? '' : rawType).replace(/[ًٌٍ]/g, '').replace(/\s+/g, ' ').trim().split(' ')
    .filter(w => w && !/^(عمار|مبن|مبا)/.test(w))
    .map(w => w.replace(/تان$/, 'ة'));
  const key = words.join(' ');
  const map = { '': 'mixed', 'متنوعة': 'mixed', 'سكنية': 'residential', 'تجارية': 'commercial',
    'سكنية تجارية': 'mixed-use', 'تجارية سكنية': 'mixed-use' };
  return Object.prototype.hasOwnProperty.call(map, key) ? map[key] : '';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.translateRealestateBuildingTypeEn = translateRealestateBuildingTypeEn;
}
if (typeof module !== 'undefined' && module.exports) module.exports = translateRealestateBuildingTypeEn;

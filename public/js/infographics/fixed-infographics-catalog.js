window.QNA = window.QNA || {};

window.QNA.fixedInfographicsCategories = [
  {
    id: 'daily',
    titleAr: 'الثوابت اليومية',
    emoji: '🗓️',
    templates: [
      { id: 'infographic-prayer-times', titleAr: 'مواقيت الصلاة', ready: true },
      { id: 'infographic-morning-weather', titleAr: 'الطقس الصباحي', ready: true },
      { id: 'infographic-evening-weather', titleAr: 'الطقس المسائي', ready: true },
      { id: 'infographic-stock-opening', titleAr: 'افتتاحية البورصة', ready: true },
      { id: 'infographic-stock-closing', titleAr: 'ختام البورصة', ready: true },
      { id: 'infographic-daily-currency', titleAr: 'أسعار العملات', ready: true },
      { id: 'infographic-metal-prices', titleAr: 'أسعار المعادن', ready: true },
      { id: 'infographic-news-digest', titleAr: 'موجز لأهم الأخبار', ready: true },
      { id: 'infographic-currency-rates', titleAr: 'أسعار العملات / قديم', ready: true }
    ]
  },
  {
    id: 'weekly',
    titleAr: 'الثوابت الأسبوعية',
    emoji: '📅',
    templates: [
      { id: 'infographic-metal-prices-weekly', titleAr: 'أسعار المعادن في أسبوع', ready: false },
      { id: 'infographic-weekly-realestate', titleAr: 'النشرة العقارية', ready: false },
      { id: 'infographic-stock-weekly', titleAr: 'بورصة قطر في أسبوع', ready: true }
    ]
  },
  {
    id: 'monthly',
    titleAr: 'الثوابت الشهرية',
    emoji: '📆',
    templates: [
      { id: 'infographic-monthly-realestate', titleAr: 'التداولات العقارية الشهرية', ready: true },
      { id: 'infographic-fuel-prices', titleAr: 'أسعار الوقود', ready: true },
      { id: 'infographic-foreign-reserves', titleAr: 'احتياطي النقد الأجنبي', ready: false }
    ]
  }
];

// Flat catalog preserved for backward compatibility
window.fixedInfographicsCatalog = [
  ['infographic-prayer-times', 'مواقيت الصلاة'],
  ['infographic-morning-weather', 'الطقس الصباحي'],
  ['infographic-evening-weather', 'الطقس المسائي'],
  ['infographic-stock-opening', 'افتتاحية البورصة'],
  ['infographic-stock-closing', 'ختام البورصة'],
  ['infographic-daily-currency', 'أسعار العملات'],
  ['infographic-metal-prices', 'أسعار المعادن'],
  ['infographic-news-digest', 'موجز لأهم الأخبار'],
  ['infographic-currency-rates', 'أسعار العملات / قديم'],
  ['infographic-metal-prices-weekly', 'أسعار المعادن في أسبوع'],
  ['infographic-weekly-realestate', 'النشرة العقارية'],
  ['infographic-stock-weekly', 'بورصة قطر في أسبوع'],
  ['infographic-monthly-realestate', 'التداولات العقارية الشهرية'],
  ['infographic-fuel-prices', 'أسعار الوقود'],
  ['infographic-foreign-reserves', 'احتياطي النقد الأجنبي']
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    fixedInfographicsCategories: window.QNA.fixedInfographicsCategories,
    fixedInfographicsCatalog: window.fixedInfographicsCatalog
  };
}

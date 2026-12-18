// v3.12.08 — «القوالب الجديدة» in الثوابت: the new fixed templates (from 1 Nov 2026), grouped as
// اليومي / الأسبوعي / الشهري. Templates are added here one by one as Hasan sends each design.
// Data only (no function). The old «تصنيف الثوابت» catalog (fixed-infographics-catalog.js) is untouched.

(function () {
  if (typeof window === 'undefined') return;
  window.QNA = window.QNA || {};
  window.QNA.fixedNewTemplatesCategories = [
    {
      id: 'daily',
      titleAr: 'اليومي',
      emoji: '🗓️',
      templates: [
        { id: 'infographic-qse-index', titleAr: 'افتتاح البورصة', ready: true },
        { id: 'infographic-qse-closing', titleAr: 'اغلاق البورصة', ready: true }, // v3.12.10
        { id: 'infographic-metals-daily', titleAr: 'أسعار المعادن اليوم', ready: true }, // v3.12.11
        { id: 'infographic-currencies-daily', titleAr: 'أسعار أهم العملات', ready: true }, // v3.12.16
        { id: 'infographic-weather-morning', titleAr: 'الطقس الصباحي', ready: true }, // v3.12.18
        { id: 'infographic-weather-evening', titleAr: 'الطقس المسائي', ready: true }, // v3.12.18
        { id: 'infographic-mojaz-daily', titleAr: 'موجز الأخبار', ready: true }, // v3.14.62 — manual Arabic-only (X/Insta + Story)
        { id: 'infographic-editorials-daily', titleAr: 'افتتاحيات الصحف', ready: true } // v3.14.66 — manual Arabic-only (X/Insta + Story)
      ]
    },
    {
      id: 'weekly',
      titleAr: 'الأسبوعي',
      emoji: '📅',
      templates: [
        { id: 'infographic-qse-weekly', titleAr: 'بورصة قطر في أسبوع', ready: true }, // first weekly (Hasan, 4 Nov 2026)
        { id: 'infographic-metals-weekly', titleAr: 'أسعار المعادن في الأسبوع', ready: true }, // automatic every Thursday (Hasan, 4 Nov 2026)
        { id: 'infographic-realestate-weekly', titleAr: 'التداولات العقارية الأسبوعية', ready: true } // 3rd weekly — MOJ weekly CSVs + QNA bulletin (Hasan, 4 Nov 2026)
      ]
    },
    {
      id: 'monthly',
      titleAr: 'الشهري',
      emoji: '📆',
      templates: [
        { id: 'infographic-fuel-monthly', titleAr: 'أسعار الوقود', ready: true } // v3.14.87 — first monthly: Arabic + English Instagram (Hasan, 30 Nov 2026)
      ]
    }
  ];
})();

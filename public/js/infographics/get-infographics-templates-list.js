// The infographic templates offered per section of the الانفوجرافيك dropdown.
//
// v3.09.34: the three statement/report templates live under «عام» ONLY. «المحليات»
// and «الاقتصاد» are deliberately empty until their own templates exist - they used
// to inherit these three, which made the same template appear under three sections.
//
// «عام» order matters: the two original templates keep their places at the top, and
// the three newer ones come last because they carry the extra background options
// (مع / بدون صورة أسفل) and a heavier settings panel.
function getInfographicsTemplatesList(sectionName) {
  const isGeneral = sectionName === 'general' || sectionName === 'عام';
  if (!isGeneral) return [];

  return [
    {
      id: 'infographic-weekly-briefing',
      nameAr: 'الإحاطة الأسبوعية',
      descAr: 'تقرير ملخص الأحداث والقرارات الأسبوعية',
      icon: '📰'
    },
    {
      id: 'infographic-special-interview',
      nameAr: 'حوار خاص',
      descAr: 'حوار صحفي موسع',
      icon: '🎙️'
    },
    {
      id: 'infographic-single-statement',
      nameAr: 'تصريح مسؤول واحد',
      descAr: 'تصريح وصورة مسؤول مع نقاط وبطاقات',
      icon: '👤'
    },
    {
      id: 'infographic-double-statement',
      nameAr: 'تصريح مسؤولين اثنين',
      descAr: 'حوار أو تصريح مسؤولين مع عمودين متوازيين',
      icon: '👥'
    },
    {
      id: 'infographic-lower-image-report',
      nameAr: 'نموذج ١ (محاور مع صورة سفلية)',
      descAr: 'تقرير محاور وتصريح تمهيدي مع مساحة لمعلم',
      icon: '📑'
    }
  ];
}

if (typeof window !== 'undefined') {
  window.getInfographicsTemplatesList = getInfographicsTemplatesList;
  if (!window.QNA) window.QNA = {};
  window.QNA.getInfographicsTemplatesList = getInfographicsTemplatesList;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = getInfographicsTemplatesList;
}

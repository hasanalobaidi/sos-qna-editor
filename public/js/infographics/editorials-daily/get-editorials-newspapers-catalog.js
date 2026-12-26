// Official Qatari daily newspaper masthead catalog for «افتتاحيات الصحف»
// (calibrated from Hasan's InDesign files in Infographics/الثوابت/Nov 2026/يومي/افتتاحيات الصحف).
// Pure data lookup — no DOM access (Rule B1). One function per file (Rule A1).

function getEditorialsNewspapersCatalog() {
  return [
    {
      id: 'sharq',
      labelAr: 'الشرق',
      logoUrl: '/sos-qna-editor/templates/infographic-editorials-daily/assets/logo-sharq.png',
      logoWidth: 137,
      logoHeight: 54
    },
    {
      id: 'watan',
      labelAr: 'الوطن',
      logoUrl: '/sos-qna-editor/templates/infographic-editorials-daily/assets/logo-watan.png',
      logoWidth: 137,
      logoHeight: 58
    },
    {
      id: 'arab',
      labelAr: 'العرب',
      logoUrl: '/sos-qna-editor/templates/infographic-editorials-daily/assets/logo-arab.png',
      logoWidth: 137,
      logoHeight: 46
    },
    {
      id: 'raya',
      labelAr: 'الراية',
      logoUrl: '/sos-qna-editor/templates/infographic-editorials-daily/assets/logo-raya.png',
      logoWidth: 133,
      logoHeight: 50
    },
    {
      id: 'peninsula',
      labelAr: 'البننسولا (The Peninsula)',
      logoUrl: '/sos-qna-editor/templates/infographic-editorials-daily/assets/logo-peninsula.png',
      logoWidth: 150,
      logoHeight: 26
    }
  ];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getEditorialsNewspapersCatalog = getEditorialsNewspapersCatalog;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getEditorialsNewspapersCatalog;

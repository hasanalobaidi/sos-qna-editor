// v3.09.73 — «ختام البورصة»: verified list of all Qatar Stock Exchange listed companies extracted from published samples.
// One function per file (QNA rule).

function getStockClosingCompanies() {
  return [
    'Ooredoo',
    'QFC بنك لشا',
    'QNB',
    'أعمال',
    'إزدان القابضة',
    'إنماء',
    'استثمار القابضة',
    'الاجارة',
    'الاسلامية',
    'الاسمنت',
    'الاهلي',
    'التجاري',
    'التحويلية',
    'الخليج التكافلي',
    'الخليج الدولية',
    'الدولي',
    'الرعاية',
    'الريان',
    'السلام',
    'السينما',
    'الكهرباء والماء',
    'الطبية',
    'العامة',
    'الفالح',
    'المتحدة للتنمية',
    'المحار',
    'المستثمرين',
    'المصرف',
    'الملاحة',
    'الميرة',
    'بروة',
    'بلدنا',
    'بنك الدوحة',
    'بنك دخان',
    'بيمه',
    'داندي',
    'دلالة',
    'زاد',
    'صناعات قطر',
    'فودافون قطر',
    'قامكو',
    'قطر',
    'قطر للوقود',
    'قطر وعمان',
    'كيو إل إم',
    'مجمع المناعي',
    'مجموعة الدوحة للتامين',
    'مخازن',
    'مزايا',
    'مسيعيد',
    'مقدام',
    'ميزة',
    'ناقلات',
    'نبراس للطاقة',
    'ودام'
  ];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getStockClosingCompanies = getStockClosingCompanies;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = getStockClosingCompanies;
}

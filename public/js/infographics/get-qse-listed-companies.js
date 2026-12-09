// v3.10.51 — The 54 companies listed on the Qatar Stock Exchange with their OFFICIAL English names.
// Source: Qatar Stock Exchange market watch (qe.com.qa/wp/mw/data/MarketWatch.txt, fields CompanyEN /
// CompanyAR, and the daily Top5 report SYMBOL_NAME / SYMBOL_NAME_2 / SYMBOL_NAME_3), read 2 Oct 2026.
// `en` is the exchange's own English short name — the exact name QNA uses on its English «ختام البورصة»
// infographics (checked against the September 2026 QNA English samples: 23 of 23 names identical).
// `ar` is the exchange's Arabic short name; `aliases` are other Arabic forms seen in QSE reports, QNA news
// and the editor's dropdown. Never add a name here that is not taken from an official source.
// v3.14.51 — 55 companies: + DNDY «داندي» / Dandy, listed 16 Nov 2026. Names from the exchange's own daily Top5 report of
// 16 Nov 2026 (SYMBOL_NAME «داندي», SYMBOL_NAME_2 «شركة داندي المحدودة», SYMBOL_NAME_3 «Dandy»). When the exchange lists a new
// company: add its row here + get-stock-closing-companies.js + match-stock-closing-company.js + fetch-stock-closing-live.js
// (docs/QSE-NEW-COMPANY.md).
// One function per file (Rule A1).

function getQseListedCompanies() {
  return [
    { symbol: 'QNBK', en: 'QNB', ar: 'QNB', aliases: ['بنك قطر الوطني', 'مجموعة QNB', 'كيو إن بي', 'كيو ان بي'] },
    { symbol: 'QIBK', en: 'Qatar Islamic Bank', ar: 'المصرف', aliases: ['مصرف قطر الإسلامي', 'مصرف قطر الاسلامي'] },
    { symbol: 'CBQK', en: 'Comm. Bank of Qatar', ar: 'التجاري', aliases: ['البنك التجاري', 'البنك التجاري القطري'] },
    { symbol: 'DHBK', en: 'Doha Bank', ar: 'بنك الدوحة', aliases: [] },
    { symbol: 'ABQK', en: 'Ahli Bank', ar: 'الاهلي', aliases: ['البنك الأهلي', 'البنك الاهلي', 'الأهلي'] },
    { symbol: 'QIIK', en: 'Intl. Islamic Bank', ar: 'الدولي', aliases: ['بنك قطر الدولي الإسلامي', 'بنك قطر الدولي الاسلامي', 'الدولي الإسلامي'] },
    { symbol: 'MARK', en: 'Rayan', ar: 'الريان', aliases: ['بنك الريان', 'مصرف الريان'] },
    { symbol: 'QFBQ', en: 'Lesha Bank (QFC)', ar: 'بنك لشا QFC', aliases: ['QFC بنك لشا', 'بنك لشا (QFC)', 'بنك لشا'] },
    { symbol: 'DUBK', en: 'Dukhan Bank', ar: 'بنك دخان', aliases: [] },
    { symbol: 'QATI', en: 'Qatar Insurance', ar: 'قطر', aliases: ['قطر للتأمين', 'قطر للتامين', 'شركة قطر للتأمين'] },
    { symbol: 'DOHI', en: 'Doha Insurance Group', ar: 'مجموعة الدوحة للتامين', aliases: ['مجموعة الدوحة للتأمين', 'الدوحة للتأمين', 'الدوحة للتامين'] },
    { symbol: 'QLMI', en: 'QLM', ar: 'كيو إل إم', aliases: ['كيو ال ام', 'كيو ال إم', 'كيو إل إم لتأمينات الحياة والتأمين الصحي'] },
    { symbol: 'QGRI', en: 'General Insurance', ar: 'العامة', aliases: ['الشركة القطرية العامة للتامين وإعادة التأمين', 'الشركة القطرية العامة للتأمين وإعادة التأمين', 'العامة للتأمين', 'الشركة العامة للتأمين'] },
    { symbol: 'AKHI', en: 'Alkhaleej Takaful', ar: 'الخليج التكافلي', aliases: ['مجموعة الخليج التكافلي', 'شركة الخليج التكافلي'] },
    { symbol: 'QISI', en: 'Islamic Insurance', ar: 'الاسلامية', aliases: ['الإسلامية', 'القطرية الإسلامية للتأمين', 'الإسلامية للتأمين', 'الاسلامية للتأمين'] },
    { symbol: 'BEMA', en: 'Beema', ar: 'بيمه', aliases: ['بيمة', 'الضمان للتأمين الإسلامي'] },
    { symbol: 'QAMC', en: 'QAMCO', ar: 'قامكو', aliases: ['قطر لصناعة الألمنيوم', 'قطر لصناعة الالمنيوم'] },
    { symbol: 'QIMD', en: 'Ind. Manf. Co.', ar: 'التحويلية', aliases: ['الشركة القطرية للصناعات التحويلية', 'القطرية للصناعات التحويلية'] },
    { symbol: 'QNCD', en: 'National Cement Co.', ar: 'الاسمنت', aliases: ['الإسمنت', 'قطر الوطنية لصناعة الاسمنت', 'قطر الوطنية لصناعة الإسمنت'] },
    { symbol: 'ZHCD', en: 'Zad Holding Company', ar: 'زاد', aliases: ['زاد القابضة'] },
    { symbol: 'IQCD', en: 'Industries Qatar', ar: 'صناعات قطر', aliases: ['صناعات'] },
    { symbol: 'UDCD', en: 'United Dev. Company', ar: 'المتحدة للتنمية', aliases: ['الشركة المتحدة للتنمية'] },
    { symbol: 'QGMD', en: 'Qatar German Co. Med', ar: 'الطبية', aliases: ['القطرية الألمانية للمستلزمات الطبية'] },
    { symbol: 'QIGD', en: 'The Investors', ar: 'المستثمرين', aliases: ['مجموعة المستثمرين القطريين', 'المستثمرين القطريين'] },
    { symbol: 'ORDS', en: 'Ooredoo', ar: 'Ooredoo', aliases: ['أوريدو', 'اوريدو', 'أريدُ', 'أريد'] },
    { symbol: 'QEWS', en: 'Nebras Energy', ar: 'نبراس للطاقة', aliases: ['نبراس', 'الكهرباء والماء', 'شركة الكهرباء والماء القطرية'] },
    { symbol: 'SIIS', en: 'Salam International', ar: 'السلام', aliases: ['السلام العالمية'] },
    { symbol: 'BLDN', en: 'Baladna', ar: 'بلدنا', aliases: ['شركة بلدنا'] },
    { symbol: 'NLCS', en: 'National Leasing', ar: 'الاجارة', aliases: ['الإجارة', 'الإجارة القابضة', 'الاجارة القابضة'] },
    { symbol: 'QNNS', en: 'Qatar Navigation', ar: 'الملاحة', aliases: ['الملاحة القطرية', 'ملاحة'] },
    { symbol: 'MCGS', en: 'Medicare', ar: 'الرعاية', aliases: ['المجموعة للرعاية الطبية', 'الرعاية الطبية'] },
    { symbol: 'QCFS', en: 'Cinema', ar: 'السينما', aliases: ['قطر للسينما', 'قطر للسينما وتوزيع الأفلام'] },
    { symbol: 'QFLS', en: 'Qatar Fuel', ar: 'قطر للوقود', aliases: ['شركة قطر للوقود', 'وقود'] },
    { symbol: 'WDAM', en: 'Widam', ar: 'ودام', aliases: ['ودام الغذائية', 'شركة ودام الغذائية'] },
    { symbol: 'GWCS', en: 'Gulf warehousing Co', ar: 'مخازن', aliases: ['شركة الخليج للمخازن', 'الخليج للمخازن'] },
    { symbol: 'QGTS', en: 'Nakilat', ar: 'ناقلات', aliases: ['قطر لنقل الغاز', 'شركة قطر لنقل الغاز'] },
    { symbol: 'DBIS', en: 'Dlala', ar: 'دلالة', aliases: ['شركة دلالة للوساطة والاستثمار القابضة', 'دلالة للوساطة'] },
    { symbol: 'BRES', en: 'Barwa', ar: 'بروة', aliases: ['بروة العقارية'] },
    { symbol: 'MCCS', en: 'Mannai Corp.', ar: 'مجمع المناعي', aliases: ['مجمع شركات المناعي', 'المناعي'] },
    { symbol: 'AHCS', en: 'Aamal', ar: 'أعمال', aliases: ['اعمال', 'شركة أعمال'] },
    { symbol: 'QOIS', en: 'Qatar Oman', ar: 'قطروعمان', aliases: ['قطر وعمان', 'قطر وعمان للاستثمار'] },
    { symbol: 'ERES', en: 'Ezdan Holding', ar: 'إزدان القابضة', aliases: ['مجموعة إزدان القابضة', 'إزدان', 'ازدان القابضة', 'ازدان'] },
    { symbol: 'IHGS', en: 'Inma', ar: 'إنماء', aliases: ['إنماء القابضة', 'انماء'] },
    { symbol: 'GISS', en: 'Gulf International', ar: 'الخليج الدولية', aliases: ['الخليج الدولية للخدمات'] },
    { symbol: 'MPHC', en: 'Mesaieed', ar: 'مسيعيد', aliases: ['شركة مسيعيد للبتروكيماويات القابضة', 'مسيعيد للبتروكيماويات'] },
    { symbol: 'IGRD', en: 'Estithmar Holding', ar: 'استثمار القابضة', aliases: ['مجموعة استثمار القابضة', 'استثمار'] },
    { symbol: 'VFQS', en: 'Vodafone Qatar', ar: 'فودافون قطر', aliases: ['فودافون'] },
    { symbol: 'MERS', en: 'Al Meera', ar: 'الميرة', aliases: ['الميرة للمواد الاستهلاكية'] },
    { symbol: 'MRDS', en: 'Mazaya', ar: 'مزايا', aliases: ['مزايا للتطوير العقاري', 'مزايا قطر'] },
    { symbol: 'MKDM', en: 'Mekdam', ar: 'مقدام', aliases: ['مجموعة مقدام', 'مقدام القابضة'] },
    { symbol: 'MEZA', en: 'MEEZA QSTP', ar: 'ميزة', aliases: ['شركة ميزة'] },
    { symbol: 'FALH', en: 'Faleh', ar: 'الفالح', aliases: ['الفالح التعليمية'] },
    { symbol: 'MHAR', en: 'Al Mahhar', ar: 'المحار', aliases: ['المحار القابضة'] },
    { symbol: 'MFMS', en: 'Mosanada', ar: 'مساندة', aliases: [] },
    { symbol: 'DNDY', en: 'Dandy', ar: 'داندي', aliases: ['شركة داندي المحدودة', 'داندي المحدودة', 'شركة داندي'] }
  ];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getQseListedCompanies = getQseListedCompanies;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getQseListedCompanies;

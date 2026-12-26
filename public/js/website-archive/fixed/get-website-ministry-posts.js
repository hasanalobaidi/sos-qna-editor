// v3.14.279 (Hasan, 2026-12-26: «inside the ministries section put all the logos of the ministries using the silver
// background») — the ready posts of «ثوابت الموقع › قطر › الوزارات وجهات حكومية أخرى», the same in both archive sections. The pictures are
// normal exports of «صورة عامة» in logo mode, made once by scripts/build-website-ministry-posts.js (1200x900 JPG in
// public/website-fixed/ministries/). A new ministry = one line here + run that script. Names as printed on the logos.
// logo = its file in logos/ (without the extension). One function per file (QNA rule).
function getWebsiteMinistryPosts() {
  return [
    { id: 'foreign-affairs', ar: 'وزارة الخارجية', en: 'Ministry of Foreign Affairs', logo: 'وزارة الخارجية' },
    { id: 'interior', ar: 'وزارة الداخلية', en: 'Ministry of Interior', logo: 'وزارة الداخلية' },
    { id: 'defence-wide', ar: 'وزارة الدفاع - عرضي', en: 'Ministry of Defence - wide', logo: 'وزارة الدفاع عرضي' },
    { id: 'defence-tall', ar: 'وزارة الدفاع - طولي', en: 'Ministry of Defence - tall', logo: 'وزارة الدفاع طولي' },
    { id: 'finance', ar: 'وزارة المالية', en: 'Ministry of Finance', logo: 'وزارة المالية' },
    { id: 'commerce-industry', ar: 'وزارة التجارة والصناعة', en: 'Ministry of Commerce and Industry', logo: 'وزارة التجارة' },
    { id: 'justice', ar: 'وزارة العدل', en: 'Ministry of Justice', logo: 'وزارة العدل' },
    { id: 'education', ar: 'وزارة التربية والتعليم والتعليم العالي', en: 'Ministry of Education and Higher Education', logo: 'وزارة التربية والتعليم والتعليم العالي' },
    { id: 'public-health', ar: 'وزارة الصحة العامة', en: 'Ministry of Public Health', logo: 'وزارة الصحة' },
    { id: 'labour', ar: 'وزارة العمل', en: 'Ministry of Labour', logo: 'وزارة العمل' },
    { id: 'social-development-family', ar: 'وزارة التنمية الاجتماعية والأسرة', en: 'Ministry of Social Development and Family', logo: 'وزارة التنمية الاجتماعية والأسرة' },
    { id: 'islamic-affairs', ar: 'وزارة الأوقاف والشؤون الإسلامية', en: 'Ministry of Endowments and Islamic Affairs', logo: 'وزارة الأوقاف والشؤون الإسلامية' },
    { id: 'municipality', ar: 'وزارة البلدية', en: 'Ministry of Municipality', logo: 'وزارة البلدية' },
    { id: 'environment-climate', ar: 'وزارة البيئة والتغير المناخي', en: 'Ministry of Environment and Climate Change', logo: 'وزارة البيئة والتغير المناخي' },
    { id: 'transport', ar: 'وزارة المواصلات', en: 'Ministry of Transport', logo: 'وزارة المواصلات' },
    { id: 'communications-it', ar: 'وزارة الاتصالات وتكنولوجيا المعلومات', en: 'Ministry of Communications and Information Technology', logo: 'وزارة الاتصالات وتكنولوجيا المعلومات' },
    { id: 'culture', ar: 'وزارة الثقافة', en: 'Ministry of Culture', logo: 'وزارة الثقافة' },
    { id: 'sports-youth', ar: 'وزارة الرياضة والشباب', en: 'Ministry of Sports and Youth', logo: 'وزارة الرياضة والشباب' },
    // v3.14.282 (Hasan): the other government bodies, after the ministries
    { id: 'state-of-qatar', ar: 'دولة قطر', en: 'State of Qatar', logo: 'دولة قطر' },
    { id: 'amiri-diwan', ar: 'الديوان الأميري', en: 'Amiri Diwan', logo: 'الديوان الأميري' },
    { id: 'council-of-ministers', ar: 'الأمانة العامة لمجلس الوزراء', en: 'Council of Ministers Secretariat General', logo: 'الأمانة العامة لمجلس الوزراء' }
  ];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getWebsiteMinistryPosts = getWebsiteMinistryPosts;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getWebsiteMinistryPosts;

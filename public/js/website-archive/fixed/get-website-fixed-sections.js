// v3.14.270 — «ثوابت الموقع / Fixed website posts» (Hasan, 2026-12-25: «general, Qatar and economy, as a beginning»): the
// submenu sections. The ONE list for the page and the server: a new section is one new line here (never rename an id: it
// is saved with the posts). One function per file (QNA rule).
function getWebsiteFixedSections() {
  return [
    { id: 'general', ar: 'عام', en: 'General' },
    { id: 'qatar', ar: 'قطر', en: 'Qatar' },
    { id: 'leaders', ar: 'الأمير ومعاليه ووزير الدفاع', en: 'The Amir, Prime Minister and Minister of Defense', parent: 'qatar' }, // v3.14.280
    { id: 'ministries', ar: 'الوزارات وجهات حكومية أخرى', en: 'Ministries and other government bodies', parent: 'qatar' }, // v3.14.279: opened inside «قطر»; name v3.14.282
    { id: 'economy', ar: 'اقتصاد', en: 'Economy' },
    { id: 'misc', ar: 'متفرقة', en: 'Miscellaneous' } // v3.14.271
  ];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getWebsiteFixedSections = getWebsiteFixedSections;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getWebsiteFixedSections;

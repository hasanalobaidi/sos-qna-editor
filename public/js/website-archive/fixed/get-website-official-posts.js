// v3.14.280 (Hasan, 2026-12-26: «inside the section Qatar add the Emir with his portrait photo with the Annabi background,
// the Prime Minister and the Minister of Defense with the silver background, in both Arabic and LTR») — the ready posts
// of «ثوابت الموقع › قطر › الأمير ومعاليه ووزير الدفاع». Each section has its own picture (the QNA logo changes side): public/website-fixed/officials/
// <id>-ar.jpg and <id>-other.jpg, made once by scripts/build-website-official-posts.js from the official photos.
// photo = its file in «logos/صور رسمية» (without the extension). One function per file (QNA rule).
function getWebsiteOfficialPosts() {
  return [
    { id: 'amir', template: 'website-amir', photo: 'الامير رسمية',
      ar: 'حضرة صاحب السمو الشيخ تميم بن حمد آل ثاني أمير البلاد المفدى', en: 'HH the Amir Sheikh Tamim bin Hamad Al-Thani' },
    { id: 'prime-minister', template: 'website-general', photo: 'معالي الشيخ محمد بن عبد الرحمن بن جاسم آل ثاني',
      ar: 'معالي الشيخ محمد بن عبدالرحمن بن جاسم آل ثاني رئيس مجلس الوزراء وزير الخارجية', en: 'HE the Prime Minister and Minister of Foreign Affairs Sheikh Mohammed bin Abdulrahman bin Jassim Al-Thani' },
    { id: 'defence-minister', template: 'website-general', photo: 'الشيخ سعود بن عبدالرحمن بن حسن آل ثاني نائب رئيس مجلس الوزراء ووزير الدولة لش',
      ar: 'سعادة الشيخ سعود بن عبدالرحمن بن حسن آل ثاني نائب رئيس مجلس الوزراء وزير الدولة لشؤون الدفاع', en: 'HE the Deputy Prime Minister and Minister of State for Defense Affairs Sheikh Saoud bin Abdulrahman bin Hassan Al-Thani' }
  ];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getWebsiteOfficialPosts = getWebsiteOfficialPosts;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getWebsiteOfficialPosts;

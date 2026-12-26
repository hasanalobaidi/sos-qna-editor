// v3.14.283 (Hasan, 2026-12-26: «in the اقتصاد section add, using the silver website template, an image for the central bank
// and one for QNB, both the same size») — the ready posts of «ثوابت الموقع › اقتصاد». One picture per language section (the
// QNA logo changes side): public/website-fixed/economy/<id>-ar.jpg and <id>-other.jpg, made once by
// scripts/build-website-economy-posts.js from the photos in public/website-fixed/economy/photos/ (1200x729, the shape of the
// photo frame). Photos: the official one of logos/صور رسمية, and QNA's own published photo of QNB. One function per file.
function getWebsiteEconomyPosts() {
  return [
    { id: 'qatar-central-bank', ar: 'مصرف قطر المركزي', en: 'Qatar Central Bank' },
    { id: 'qnb', ar: 'بنك قطر الوطني (QNB)', en: 'Qatar National Bank (QNB)' }
  ];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getWebsiteEconomyPosts = getWebsiteEconomyPosts;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getWebsiteEconomyPosts;

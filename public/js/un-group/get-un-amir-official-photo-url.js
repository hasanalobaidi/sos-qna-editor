// Returns the canonical static URL for His Highness the Amir official photo
// from the government logos archive (صور رسمية / الامير رسمية.jpeg).
function getUnAmirOfficialPhotoUrl() {
  return '/sos-qna-editor/gov-logos-static/%D8%B5%D9%88%D8%B1%20%D8%B1%D8%B3%D9%85%D9%8A%D8%A9/%D8%A7%D9%84%D8%A7%D9%85%D9%8A%D8%B1%20%D8%B1%D8%B3%D9%85%D9%8A%D8%A9.jpeg';
}

if (typeof window !== 'undefined') {
  window.getUnAmirOfficialPhotoUrl = getUnAmirOfficialPhotoUrl;
  window.QNA = window.QNA || {};
  window.QNA.getUnAmirOfficialPhotoUrl = getUnAmirOfficialPhotoUrl;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = getUnAmirOfficialPhotoUrl;
}

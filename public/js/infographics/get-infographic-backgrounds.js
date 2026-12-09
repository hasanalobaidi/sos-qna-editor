function getInfographicBackgrounds() {
  return [
    {
      id: 'clean',
      nameAr: 'خلفية موحدة (بدون صورة سفلية)',
      nameEn: 'Clean Background (No Lower Image)',
      filename: 'infographics BG.png',
      url: '/sos-qna-editor/images/infographics-backgrounds/infographics%20BG.png',
      type: 'clean'
    },
    {
      id: 'old-doha-port',
      nameAr: 'ميناء الدوحة القديم',
      nameEn: 'Old Doha Port',
      filename: 'oldDohaPort.png',
      url: '/sos-qna-editor/images/infographics-backgrounds/oldDohaPort.png',
      type: 'landmark'
    },
    {
      id: 'national-museum',
      nameAr: 'متحف قطر الوطني',
      nameEn: 'National Museum of Qatar',
      filename: 'national museum.png',
      url: '/sos-qna-editor/images/infographics-backgrounds/national%20museum.png',
      type: 'landmark'
    },
    {
      id: 'hamad-port',
      nameAr: 'ميناء حمد',
      nameEn: 'Hamad Port',
      filename: 'Hamad port.png',
      url: '/sos-qna-editor/images/infographics-backgrounds/Hamad%20port.png',
      type: 'landmark'
    },
    {
      id: 'hamad-airport',
      nameAr: 'مطار حمد الدولي',
      nameEn: 'Hamad International Airport',
      filename: 'Hamad Airport.png',
      url: '/sos-qna-editor/images/infographics-backgrounds/Hamad%20Airport.png',
      type: 'landmark'
    },
    {
      id: 'doha-skyline',
      nameAr: 'أفق الدوحة',
      nameEn: 'Doha Skyline',
      filename: 'Dohabackground.png',
      url: '/sos-qna-editor/images/infographics-backgrounds/Dohabackground.png',
      type: 'landmark'
    },
    {
      id: 'cargo-qatar-airways',
      nameAr: 'القطرية للشحن الجوي',
      nameEn: 'Qatar Airways Cargo',
      filename: 'CargoQatariAirways.png',
      url: '/sos-qna-editor/images/infographics-backgrounds/CargoQatariAirways.png',
      type: 'landmark'
    }
  ];
}

if (typeof window !== 'undefined') {
  window.getInfographicBackgrounds = getInfographicBackgrounds;
  if (!window.QNA) window.QNA = {};
  window.QNA.getInfographicBackgrounds = getInfographicBackgrounds;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = getInfographicBackgrounds;
}

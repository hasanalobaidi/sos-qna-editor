function buildForeignInstaWeatherVideoSpecs(enCities) {
  if (!Array.isArray(enCities) || enCities.length === 0) {
    console.warn('[QNA video] buildForeignInstaWeatherVideoSpecs: enCities missing');
    return [];
  }
  const morningMainPositions = [[-256.565, 444], [43.31, 349], [296.718, 349], [548.718, 349], [43.31, 570], [296.718, 570], [548.718, 570]];
  const eveningMainPositions = [[-259.108, 509], [59.286, 367], [314.74, 367], [585.445, 367], [60.286, 600], [315.74, 600], [586.445, 600]];
  const langs = [
    {
      lang: 'fr',
      arName: 'فرنسي',
      shortCode: 'FR',
      titleText: 'Températures au Qatar',
      morningDateSample: 'Dimanche matin, 1 novembre 2026',
      eveningDateSample: 'Dimanche soir, 1 novembre 2026',
      morningDateSize: 36.5,
      eveningDateSize: 37.4
    },
    {
      lang: 'de',
      arName: 'ألماني',
      shortCode: 'DE',
      titleText: 'Temperaturen in Katar',
      morningDateSample: 'Sonntagmorgen, der 1. November 2026',
      eveningDateSample: 'Sonntagabend, der 1. November 2026',
      morningDateSize: 36.5,
      eveningDateSize: 37.4
    },
    {
      lang: 'es',
      arName: 'إسباني',
      shortCode: 'ES',
      titleText: 'Temperaturas en Qatar',
      morningDateSample: 'Domingo por la mañana, 1 de noviembre de 2026',
      eveningDateSample: 'Domingo por la noche, 1 de noviembre de 2026',
      morningDateSize: 34,
      eveningDateSize: 34.5
    }
  ];

  const out = [];
  for (let i = 0; i < langs.length; i += 1) {
    const entry = langs[i];
    out.push({
      id: 'morning-insta-' + entry.lang,
      slot: 'morning',
      format: 'insta',
      lang: entry.lang,
      label: 'الطقس الصباحي — إنستغرام / X (' + entry.arName + ' 1080×1350)',
      shortLabel: 'صباحي — Insta/X ' + entry.shortCode,
      defaultEnabled: true,
      width: 1080,
      height: 1350,
      fps: 25,
      duration: 12.36,
      bg: { file: 'morning-clean-nov2026.mp4', pos: [540, 675], scale: [126.563, 128.618], scaledW: 1086, scaledH: 1379, cropX: 3, cropY: 14 },
      logo: { src: '/sos-qna-editor/public/assets/video-weather/qna-logo-maroon.png', x: 543.175, y: 128.317, size: 241.54 },
      title: { text: entry.titleText, fontWeight: 700, size: 62.5, rawSize: 80, scale: 0.85, color: '#7A2E3E', x: 66.59, y: 196, width: 960, clipTop: 201, clipBottom: 299, slideDy: -104, start: 0, enter: 0.56 },
      date: { text: entry.morningDateSample, fontWeight: 500, size: entry.morningDateSize, rawSize: 41, scale: 0.90, color: '#454545', x: 62.86, y: 280, width: 960, start: 0.56, enter: 0.84, maxBlur: 18 },
      boxOpacity: { pill: 1, high: 0.50, low: 0.50 },
      mainPositions: morningMainPositions,
      baseCities: enCities
    });
    out.push({
      id: 'evening-insta-' + entry.lang,
      slot: 'evening',
      format: 'insta',
      lang: entry.lang,
      label: 'الطقس المسائي — إنستغرام / X (' + entry.arName + ' 1080×1350)',
      shortLabel: 'مسائي — Insta/X ' + entry.shortCode,
      defaultEnabled: true,
      width: 1080,
      height: 1350,
      fps: 25,
      duration: 12.36,
      bg: { file: 'evening-clean-nov2026.mp4', pos: [540, 675], scale: [125.874, 125.933], scaledW: 1080, scaledH: 1350, cropX: 0, cropY: 0 },
      logo: { src: '/sos-qna-editor/public/assets/video-weather/qna-logo-white.png', x: 543.175, y: 125.317, size: 241.54 },
      title: { text: entry.titleText, fontWeight: 700, size: 62.8, rawSize: 84, scale: 0.85, color: '#FCFCE0', x: 66.59, y: 199, width: 960, clipTop: 207, clipBottom: 305, slideDy: -104, start: 0, enter: 0.56 },
      date: { text: entry.eveningDateSample, fontWeight: 500, size: entry.eveningDateSize, rawSize: 45, scale: 0.90, color: '#FFFFFF', x: 62.86, y: 299, width: 960, start: 0.56, enter: 0.84, maxBlur: 18 },
      boxOpacity: { pill: 1, high: 0.80, low: 0.70 },
      mainPositions: eveningMainPositions,
      baseCities: enCities
    });
  }
  return out;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.buildForeignInstaWeatherVideoSpecs = buildForeignInstaWeatherVideoSpecs;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = buildForeignInstaWeatherVideoSpecs;
}

function getWeatherVideoClipSpecs() {
  const buildForeignInstaSpecs = (typeof window !== 'undefined' && window.QNA && window.QNA.buildForeignInstaWeatherVideoSpecs)
    || (typeof require === 'function' ? require('./build-foreign-insta-weather-video-specs') : (() => []));
  const pillOffsetX = 391.18;
  const pillOffsetY = 67.669;
  const arCities = [
    { key: 'doha', name: 'الدوحة', scale: 1.1, start: 1.56, enter: 0.4, fontSize: 52, degSize: 50, degShift: 14 },
    { key: 'ruwais', name: 'الرويس', scale: 0.9, start: 2.72, enter: 0.4, fontSize: 52, degSize: 35, degShift: 25 },
    { key: 'khor', name: 'الخور', scale: 0.9, start: 3.84, enter: 0.4, fontSize: 52, degSize: 35, degShift: 25 },
    { key: 'wakra', name: 'الوكرة', scale: 0.9, start: 4.76, enter: 0.4, fontSize: 52, degSize: 35, degShift: 25 },
    { key: 'mesaieed', name: 'مسيعيد', scale: 0.9, start: 5.72, enter: 0.4, fontSize: 52, degSize: 35, degShift: 25 },
    { key: 'dukhan', name: 'دخان', scale: 0.9, start: 6.72, enter: 0.4, fontSize: 52, degSize: 35, degShift: 25 },
    { key: 'abusamra', name: 'أبوسمرة', scale: 0.9, start: 7.76, enter: 0.4, fontSize: 52, degSize: 35, degShift: 25 }
  ];
  const enCities = [
    { key: 'doha', name: 'Doha', scale: 1.1, start: 1.56, enter: 0.4, fontSize: 53, degSize: 50, degShift: 14 },
    { key: 'ruwais', name: 'Al Ruwais', scale: 0.9, start: 2.72, enter: 0.4, fontSize: 38, degSize: 35, degShift: 25 },
    { key: 'khor', name: 'Al Khor', scale: 0.9, start: 3.84, enter: 0.4, fontSize: 38, degSize: 35, degShift: 25 },
    { key: 'wakra', name: 'Al Wakrah', scale: 0.9, start: 4.76, enter: 0.4, fontSize: 38, degSize: 35, degShift: 25 },
    { key: 'mesaieed', name: 'Mesaieed', scale: 0.9, start: 5.72, enter: 0.4, fontSize: 38, degSize: 35, degShift: 25 },
    { key: 'dukhan', name: 'Dukhan', scale: 0.9, start: 6.72, enter: 0.4, fontSize: 38, degSize: 35, degShift: 25 },
    { key: 'abusamra', name: 'Abu Samra', scale: 0.9, start: 7.76, enter: 0.4, fontSize: 38, degSize: 35, degShift: 25 }
  ];
  const rawSpecs = [
    {
      id: 'morning-insta-ar',
      slot: 'morning',
      format: 'insta',
      lang: 'ar',
      label: 'الطقس الصباحي — إنستغرام / X (عربي 1080×1350)',
      shortLabel: 'صباحي — Insta/X عربي',
      defaultEnabled: true,
      width: 1080,
      height: 1350,
      fps: 25,
      duration: 12.36,
      bg: { file: 'morning-clean-nov2026.mp4', pos: [525, 687], scale: [129.937, 130.376], scaledW: 1115, scaledH: 1398, cropX: 32, cropY: 12 },
      logo: { src: '/sos-qna-editor/public/assets/video-weather/qna-logo-maroon.png', x: 543.175, y: 119.317, size: 241.54 },
      title: { text: 'درجات الحرارة في دولة قطر', fontWeight: 700, size: 64.2, rawSize: 88, scale: 0.85, color: '#7A2E3E', x: 66.59, y: 196, width: 960, clipTop: 204, clipBottom: 302, slideDy: -104, start: 0, enter: 0.56 },
      date: { text: 'صباح الأحد 1 نوفمبر 2026', fontWeight: 500, size: 39.6, rawSize: 45, scale: 0.90, color: '#454545', x: 172.86, y: 301, width: 740, start: 0.56, enter: 0.84, maxBlur: 18 },
      boxOpacity: { pill: 1, high: 0.50, low: 0.50 },
      mainPositions: [[481.463, 486], [346, 376], [98, 376], [-154, 376], [346, 606], [98, 606], [-154, 606]],
      baseCities: arCities
    },
    {
      id: 'morning-insta-en',
      slot: 'morning',
      format: 'insta',
      lang: 'en',
      label: 'الطقس الصباحي — إنستغرام / X (إنجليزي 1080×1350)',
      shortLabel: 'صباحي — Insta/X EN',
      defaultEnabled: true,
      width: 1080,
      height: 1350,
      fps: 25,
      duration: 12.36,
      bg: { file: 'morning-clean-nov2026.mp4', pos: [540, 675], scale: [126.563, 128.618], scaledW: 1086, scaledH: 1379, cropX: 3, cropY: 14 },
      logo: { src: '/sos-qna-editor/public/assets/video-weather/qna-logo-maroon.png', x: 543.175, y: 128.317, size: 241.54 },
      title: { text: 'Temperatures Across Qatar', fontWeight: 700, size: 62.5, rawSize: 80, scale: 0.85, color: '#7A2E3E', x: 66.59, y: 196, width: 960, clipTop: 201, clipBottom: 299, slideDy: -104, start: 0, enter: 0.56 },
      date: { text: 'Sunday morning, November 01, 2026', fontWeight: 500, size: 36.5, rawSize: 41, scale: 0.90, color: '#454545', x: 172.86, y: 280, width: 740, start: 0.56, enter: 0.84, maxBlur: 18 },
      boxOpacity: { pill: 1, high: 0.50, low: 0.50 },
      mainPositions: [[-256.565, 444], [43.31, 349], [296.718, 349], [548.718, 349], [43.31, 570], [296.718, 570], [548.718, 570]],
      baseCities: enCities
    },
    {
      id: 'morning-story-ar',
      slot: 'morning',
      format: 'story',
      lang: 'ar',
      label: 'الطقس الصباحي — ستوري / ريلز (عربي 1080×1920)',
      shortLabel: 'صباحي — Story عربي',
      defaultEnabled: true,
      width: 1080,
      height: 1920,
      fps: 25,
      duration: 12.36,
      bg: { file: 'morning-clean-nov2026.mp4', pos: [540, 960], scale: [176.826, 179.696], scaledW: 1517, scaledH: 1926, cropX: 219, cropY: 3 },
      logo: { src: '/sos-qna-editor/public/assets/video-weather/qna-logo-maroon.png', x: 543.175, y: 212.317, size: 241.54 },
      title: { text: 'درجات الحرارة في دولة قطر', fontWeight: 800, size: 75.6, rawSize: 88, scale: 1.00, color: '#7A2E3E', x: 66.59, y: 293, width: 960, clipTop: 304, clipBottom: 420, slideDy: -122, start: 0, enter: 0.56 },
      date: { text: 'صباح الأحد 1 نوفمبر 2026', fontWeight: 500, size: 44, rawSize: 45, scale: 1.00, color: '#454545', x: 174.32, y: 431, width: 740, start: 0.56, enter: 0.84, maxBlur: 18 },
      boxOpacity: { pill: 1, high: 0.50, low: 0.50 },
      mainPositions: [[481.463, 714], [340, 580], [92, 580], [-160, 580], [340, 885], [92, 885], [-160, 885]],
      baseCities: arCities
    },
    ...buildForeignInstaSpecs(enCities).filter(s => s.slot === 'morning'),
    {
      id: 'evening-insta-ar',
      slot: 'evening',
      format: 'insta',
      lang: 'ar',
      label: 'الطقس المسائي — إنستغرام / X (عربي 1080×1350)',
      shortLabel: 'مسائي — Insta/X عربي',
      defaultEnabled: true,
      width: 1080,
      height: 1350,
      fps: 25,
      duration: 12.36,
      bg: { file: 'evening-clean-nov2026.mp4', pos: [540, 638.38], scale: [127.117, 133.388], scaledW: 1091, scaledH: 1430, cropX: 5, cropY: 77 },
      logo: { src: '/sos-qna-editor/public/assets/video-weather/qna-logo-white.png', x: 543.175, y: 128.317, size: 241.54 },
      title: { text: 'درجات الحرارة في دولة قطر', fontWeight: 700, size: 64.2, rawSize: 88, scale: 0.85, color: '#FCFCE0', x: 66.59, y: 202, width: 960, clipTop: 210, clipBottom: 308, slideDy: -104, start: 0, enter: 0.56 },
      date: { text: 'مساء الأحد 1 نوفمبر 2026', fontWeight: 500, size: 39.7, rawSize: 45, scale: 0.90, color: '#ECECEC', x: 172.86, y: 304, width: 740, start: 0.56, enter: 0.84, maxBlur: 18 },
      boxOpacity: { pill: 1, high: 0.80, low: 0.70 },
      mainPositions: [[481.463, 524], [298, 373], [50, 373], [-202, 373], [298, 609], [50, 609], [-202, 609]],
      baseCities: arCities
    },
    {
      id: 'evening-insta-en',
      slot: 'evening',
      format: 'insta',
      lang: 'en',
      label: 'الطقس المسائي — إنستغرام / X (إنجليزي 1080×1350)',
      shortLabel: 'مسائي — Insta/X EN',
      defaultEnabled: true,
      width: 1080,
      height: 1350,
      fps: 25,
      duration: 12.36,
      bg: { file: 'evening-clean-nov2026.mp4', pos: [540, 675], scale: [125.874, 125.933], scaledW: 1080, scaledH: 1350, cropX: 0, cropY: 0 },
      logo: { src: '/sos-qna-editor/public/assets/video-weather/qna-logo-white.png', x: 543.175, y: 125.317, size: 241.54 },
      title: { text: 'Temperatures Across Qatar', fontWeight: 700, size: 62.8, rawSize: 84, scale: 0.85, color: '#FCFCE0', x: 66.59, y: 199, width: 960, clipTop: 207, clipBottom: 305, slideDy: -104, start: 0, enter: 0.56 },
      date: { text: 'Sunday evening, November 01, 2026', fontWeight: 500, size: 37.4, rawSize: 45, scale: 0.90, color: '#FFFFFF', x: 172.86, y: 299, width: 740, start: 0.56, enter: 0.84, maxBlur: 18 },
      boxOpacity: { pill: 1, high: 0.80, low: 0.70 },
      mainPositions: [[-259.108, 509], [59.286, 367], [314.74, 367], [585.445, 367], [60.286, 600], [315.74, 600], [586.445, 600]],
      baseCities: enCities
    },
    {
      id: 'evening-story-ar',
      slot: 'evening',
      format: 'story',
      lang: 'ar',
      label: 'الطقس المسائي — ستوري / ريلز (عربي 1080×1920)',
      shortLabel: 'مسائي — Story عربي',
      defaultEnabled: true,
      width: 1080,
      height: 1920,
      fps: 25,
      duration: 12.36,
      bg: { file: 'evening-clean-nov2026.mp4', pos: [490, 960], scale: [170.55, 179.696], scaledW: 1463, scaledH: 1926, cropX: 242, cropY: 3 },
      logo: { src: '/sos-qna-editor/public/assets/video-weather/qna-logo-white.png', x: 543.175, y: 212.317, size: 241.54 },
      title: { text: 'درجات الحرارة في دولة قطر', fontWeight: 800, size: 75.6, rawSize: 88, scale: 1.00, color: '#FCFCE0', x: 66.59, y: 293, width: 960, clipTop: 304, clipBottom: 420, slideDy: -122, start: 0, enter: 0.56 },
      date: { text: 'مساء الأحد 1 نوفمبر 2026', fontWeight: 500, size: 44, rawSize: 45, scale: 1.00, color: '#A9A9A9', x: 172.86, y: 431, width: 740, start: 0.56, enter: 0.84, maxBlur: 18 },
      boxOpacity: { pill: 1, high: 0.80, low: 0.70 },
      mainPositions: [[481.463, 794], [340, 580], [92, 580], [-160, 580], [340, 885], [92, 885], [-160, 885]],
      baseCities: arCities
    },
    ...buildForeignInstaSpecs(enCities).filter(s => s.slot === 'evening')
  ];

  const r2 = n => Math.round(n * 100) / 100;
  const list = [];
  const byId = {};
  for (let i = 0; i < rawSpecs.length; i += 1) {
    const raw = rawSpecs[i];
    const cities = [];
    for (let j = 0; j < raw.baseCities.length; j += 1) {
      const bc = raw.baseCities[j];
      const mp = raw.mainPositions[j];
      const s = bc.scale;
      cities.push({
        key: bc.key,
        name: bc.name,
        high: '',
        low: '',
        start: bc.start,
        enter: bc.enter,
        scale: s,
        fontSize: bc.fontSize,
        nameSize: r2(bc.fontSize * s),
        tempSize: r2(54 * s),
        degSize: r2(bc.degSize * s),
        degShift: r2(bc.degShift * s),
        mainX: mp[0],
        mainY: mp[1],
        x: r2(mp[0] + pillOffsetX * s),
        y: r2(mp[1] + pillOffsetY * s),
        pillX: r2(mp[0] + 286.924 * s),
        pillY: r2(mp[1] + 34.045 * s),
        pillW: r2(207.215 * s),
        pillH: r2(61.43 * s),
        boxX: r2(mp[0] + 326.75 * s),
        highY: r2(mp[1] + 104.871 * s),
        lowY: r2(mp[1] + 176.431 * s),
        boxW: r2(130.8 * s),
        boxH: r2(64.453 * s),
        radius: r2(15 * s)
      });
    }
    const spec = {
      id: raw.id,
      slot: raw.slot,
      format: raw.format,
      lang: raw.lang,
      label: raw.label,
      shortLabel: raw.shortLabel,
      defaultEnabled: raw.defaultEnabled,
      width: raw.width,
      height: raw.height,
      fps: raw.fps,
      duration: raw.duration,
      bg: raw.bg,
      logo: raw.logo,
      title: raw.title,
      date: raw.date,
      boxOpacity: raw.boxOpacity,
      cities
    };
    list.push(spec);
    byId[spec.id] = spec;
  }
  byId.morning = byId['morning-insta-ar'];
  byId.evening = byId['evening-insta-ar'];
  return { list, byId, pillOffsetX, pillOffsetY };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getWeatherVideoClipSpecs = getWeatherVideoClipSpecs;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = getWeatherVideoClipSpecs;
}

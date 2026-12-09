function resolveWeatherVideoFormatMeta(item) {
  const rec = item && typeof item === 'object' ? item : {};
  const idStr = String(rec.id || '');
  const rawVariant = String(rec.clipVariant || '').trim().toLowerCase();

  const formatMap = {
    'insta-ar': {
      en: 'Arabic Insta and X Size',
      ar: 'مقاس إنستا و X عربي \u2066(1080×1350)\u2069',
      shortBadge: '📐 مقاس إنستا و X عربي \u2066(1080×1350)\u2069',
      dimensions: '1080x1350',
      lang: 'ar'
    },
    'insta-en': {
      en: 'English Insta and X Size',
      ar: 'مقاس إنستا و X إنجليزي \u2066(1080×1350)\u2069',
      shortBadge: '📐 مقاس إنستا و X إنجليزي \u2066(1080×1350)\u2069',
      dimensions: '1080x1350',
      lang: 'en'
    },
    'insta-fr': {
      en: 'French Insta and X Size',
      ar: 'مقاس إنستا و X فرنسي \u2066(1080×1350)\u2069',
      shortBadge: '📐 مقاس إنستا و X فرنسي \u2066(1080×1350)\u2069',
      dimensions: '1080x1350',
      lang: 'fr'
    },
    'insta-de': {
      en: 'German Insta and X Size',
      ar: 'مقاس إنستا و X ألماني \u2066(1080×1350)\u2069',
      shortBadge: '📐 مقاس إنستا و X ألماني \u2066(1080×1350)\u2069',
      dimensions: '1080x1350',
      lang: 'de'
    },
    'insta-es': {
      en: 'Spanish Insta and X Size',
      ar: 'مقاس إنستا و X إسباني \u2066(1080×1350)\u2069',
      shortBadge: '📐 مقاس إنستا و X إسباني \u2066(1080×1350)\u2069',
      dimensions: '1080x1350',
      lang: 'es'
    },
    'story-ar': {
      en: 'Arabic Story Size',
      ar: 'مقاس ستوري عربي \u2066(1080×1920)\u2069',
      shortBadge: '📱 مقاس ستوري عربي \u2066(1080×1920)\u2069',
      dimensions: '1080x1920',
      lang: 'ar'
    },
    'story-en': {
      en: 'English Story Size',
      ar: 'مقاس ستوري إنجليزي \u2066(1080×1920)\u2069',
      shortBadge: '📱 مقاس ستوري إنجليزي \u2066(1080×1920)\u2069',
      dimensions: '1080x1920',
      lang: 'en'
    }
  };

  let clipVariant = 'insta-ar';
  if (Object.prototype.hasOwnProperty.call(formatMap, rawVariant)) {
    clipVariant = rawVariant;
  } else {
    const idMatch = /-(insta-ar|insta-en|insta-fr|insta-de|insta-es|story-ar|story-en)\b/.exec(idStr);
    if (idMatch) clipVariant = idMatch[1];
  }

  const fmt = formatMap[clipVariant] || formatMap['insta-ar'];
  return {
    clipVariant,
    en: fmt.en,
    ar: fmt.ar,
    shortBadge: fmt.shortBadge,
    dimensions: fmt.dimensions,
    lang: fmt.lang
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.resolveWeatherVideoFormatMeta = resolveWeatherVideoFormatMeta;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = resolveWeatherVideoFormatMeta;
}

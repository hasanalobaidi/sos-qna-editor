'use strict';

// Maps a 24-hour Doha clock hour (0..23) and language code ('ar', 'en', 'fr', 'de', 'es')
// to clear AM/PM + human-readable day-period labels for archive card timestamps (v3.14.39).
// Returns null if hour24 is invalid (Rule C6: never invent data).
function resolveArchiveDayPeriod(hour24, lang) {
  if (typeof hour24 !== 'number' || !Number.isInteger(hour24) || hour24 < 0 || hour24 > 23) {
    return null;
  }

  const rawLang = String(lang || 'ar').trim().toLowerCase();
  const normLang = (rawLang === 'ar' || rawLang === 'en' || rawLang === 'fr' || rawLang === 'de' || rawLang === 'es')
    ? rawLang
    : (rawLang.startsWith('ar') ? 'ar'
      : rawLang.startsWith('fr') ? 'fr'
        : rawLang.startsWith('de') ? 'de'
          : rawLang.startsWith('es') ? 'es' : 'en');

  let bucket = 'evening';
  if (hour24 === 0) bucket = 'midnight';
  else if (hour24 < 3) bucket = 'night';
  else if (hour24 < 6) bucket = 'dawn';
  else if (hour24 < 12) bucket = 'morning';
  else if (hour24 < 15) bucket = 'noon';
  else if (hour24 < 18) bucket = 'afternoon';

  const labels = {
    midnight: { ar: 'منتصف الليل', en: 'Midnight', fr: 'Minuit', de: 'Mitternacht', es: 'Medianoche' },
    night: { ar: 'ليلاً', en: 'Night', fr: 'Nuit', de: 'Nachts', es: 'Madrugada' },
    dawn: { ar: 'فجراً', en: 'Dawn', fr: 'Aube', de: 'Frühmorgens', es: 'Madrugada' },
    morning: { ar: 'صباحاً', en: 'Morning', fr: 'Matin', de: 'Morgens', es: 'Mañana' },
    noon: { ar: 'ظهراً', en: 'Noon', fr: 'Midi', de: 'Mittags', es: 'Mediodía' },
    afternoon: { ar: 'عصراً', en: 'Afternoon', fr: 'Après-midi', de: 'Nachmittags', es: 'Tarde' },
    evening: { ar: 'مساءً', en: 'Evening', fr: 'Soir', de: 'Abends', es: 'Noche' }
  };

  const isPm = hour24 >= 12;
  const ampm = normLang === 'ar' ? (isPm ? 'م' : 'ص') : (isPm ? 'PM' : 'AM');
  const period = labels[bucket][normLang];

  return {
    lang: normLang,
    bucket,
    isPm,
    ampm,
    period
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.resolveArchiveDayPeriod = resolveArchiveDayPeriod;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = resolveArchiveDayPeriod;
}

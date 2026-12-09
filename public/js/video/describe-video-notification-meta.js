function describeVideoNotificationMeta(item) {
  if (!item || typeof item !== 'object') {
    console.warn('[QNA video] describeVideoNotificationMeta: item missing');
    item = {};
  }

  const variantInfoMap = {
    'insta-ar': { lang: 'ar', clipLanguageLabel: 'العربية (إنستا و X)', shortLanguageAr: 'العربية' },
    'story-ar': { lang: 'ar', clipLanguageLabel: 'العربية (ستوري)', shortLanguageAr: 'العربية' },
    'insta-en': { lang: 'en', clipLanguageLabel: 'الإنجليزية (English)', shortLanguageAr: 'الإنجليزية' },
    'story-en': { lang: 'en', clipLanguageLabel: 'الإنجليزية — ستوري (English Story)', shortLanguageAr: 'الإنجليزية' },
    'insta-fr': { lang: 'fr', clipLanguageLabel: 'الفرنسية (Français)', shortLanguageAr: 'الفرنسية' },
    'insta-de': { lang: 'de', clipLanguageLabel: 'الألمانية (Deutsch)', shortLanguageAr: 'الألمانية' },
    'insta-es': { lang: 'es', clipLanguageLabel: 'الإسبانية (Español)', shortLanguageAr: 'الإسبانية' }
  };

  const langFallbackMap = {
    ar: { clipLanguageLabel: 'العربية', shortLanguageAr: 'العربية' },
    en: { clipLanguageLabel: 'الإنجليزية (English)', shortLanguageAr: 'الإنجليزية' },
    fr: { clipLanguageLabel: 'الفرنسية (Français)', shortLanguageAr: 'الفرنسية' },
    de: { clipLanguageLabel: 'الألمانية (Deutsch)', shortLanguageAr: 'الألمانية' },
    es: { clipLanguageLabel: 'الإسبانية (Español)', shortLanguageAr: 'الإسبانية' }
  };

  const rawVariant = String(item.clipVariant || '').trim().toLowerCase();
  const idProbe = String(item.id || '').trim();
  const urlProbe = String(item.savedUrl || item.filename || '').split('/').pop() || '';
  const combinedProbe = idProbe + ' ' + urlProbe;

  let clipVariant = Object.prototype.hasOwnProperty.call(variantInfoMap, rawVariant) ? rawVariant : '';
  if (!clipVariant) {
    const m = /-(insta-ar|story-ar|insta-en|story-en|insta-fr|insta-de|insta-es)(?=-re-\d+|\.mp4|\b)/i.exec(combinedProbe);
    if (m) {
      clipVariant = m[1].toLowerCase();
    } else if (
      /^video-weather-(?:morning|evening)-\d{4}-\d{2}-\d{2}(?:-re-\d+|\.mp4|$)/i.test(idProbe) ||
      /^video-weather-(?:morning|evening)-\d{4}-\d{2}-\d{2}(?:\.mp4|$)/i.test(urlProbe)
    ) {
      clipVariant = 'insta-ar';
    }
  }

  const rawLang = String(item.lang || '').trim().toLowerCase();
  const vInfo = clipVariant ? variantInfoMap[clipVariant] : null;
  const lang = vInfo ? vInfo.lang : (Object.prototype.hasOwnProperty.call(langFallbackMap, rawLang) ? rawLang : '');
  const lFallback = lang ? langFallbackMap[lang] : null;
  const clipLanguageLabel = String(item.clipLanguageLabel || (vInfo && vInfo.clipLanguageLabel) || (lFallback && lFallback.clipLanguageLabel) || '').trim();
  const shortLanguageAr = (vInfo && vInfo.shortLanguageAr) || (lFallback && lFallback.shortLanguageAr) || '';

  const isLanguagesArchive =
    lang === 'fr' ||
    lang === 'de' ||
    lang === 'es' ||
    String(item.desk || '').includes('ارشيف فيديوهات اللغات') ||
    String(item.archivePageName || '').includes('ارشيف فيديوهات اللغات') ||
    String(item.archiveUrl || '').includes('page=languages');

  const desk = isLanguagesArchive ? 'ارشيف فيديوهات اللغات' : 'ارشيف الفيديو desk';
  const archivePageName = isLanguagesArchive ? 'ارشيف فيديوهات اللغات' : 'أرشيف الفيديو (العربي والإنجليزي)';
  const archiveUrl = isLanguagesArchive ? '/video-archive?page=languages' : '/video-archive';
  const missedHeader = isLanguagesArchive
    ? '🌐 فيديو جديد في ارشيف فيديوهات اللغات'
    : '🎬 فيديو جديد في أرشيف الفيديو (العربي والإنجليزي)';
  const missedOpenLabel = isLanguagesArchive
    ? '🌐 فتح ارشيف فيديوهات اللغات'
    : '🎬 فتح أرشيف الفيديو';
  const toastBadge = isLanguagesArchive
    ? '🌐 إشعار ارشيف فيديوهات اللغات'
    : '🎬 إشعار أرشيف الفيديو (العربي والإنجليزي)';

  let baseVideoName = '';
  if (item.period === 'evening' || /\bvideo-weather-evening\b/i.test(combinedProbe)) {
    baseVideoName = 'حالة الطقس مسائي';
  } else if (item.period === 'morning' || /\bvideo-weather-morning\b/i.test(combinedProbe)) {
    baseVideoName = 'حالة الطقس صباحي';
  } else {
    baseVideoName = String(item.videoName || item.headline || item.template || 'فيديو جديد').trim();
  }

  const rawHeadline = String(item.headline || '').trim();
  let displayTitle = rawHeadline || baseVideoName;
  if (clipLanguageLabel) {
    if (!rawHeadline || rawHeadline === baseVideoName) {
      displayTitle = baseVideoName + ' — ' + clipLanguageLabel;
    } else if (!rawHeadline.includes(shortLanguageAr || clipLanguageLabel)) {
      displayTitle = rawHeadline + ' — ' + clipLanguageLabel;
    }
  }

  return {
    clipVariant,
    lang,
    clipLanguageLabel,
    shortLanguageAr,
    isLanguagesArchive,
    desk,
    archivePageName,
    archiveUrl,
    missedHeader,
    missedOpenLabel,
    toastBadge,
    baseVideoName,
    displayTitle
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.describeVideoNotificationMeta = describeVideoNotificationMeta;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = describeVideoNotificationMeta;
}

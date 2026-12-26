function describeArchiveVideoSource(item) {
  const rec = item && typeof item === 'object' ? item : {};
  const idStr = String(rec.id || '');
  const rawEngine = String(rec.sourceEngine || '').trim().toLowerCase();
  const isAe = rawEngine === 'after-effects' || rawEngine === 'aftereffects' || rawEngine === 'ae' || /-ae-(insta-ar|insta-en|story-ar|story-en)\b/.test(idStr);
  const sourceEngine = isAe ? 'after-effects' : 'qna-editor';

  const resolveMeta = (typeof window !== 'undefined' && window.QNA && window.QNA.resolveWeatherVideoFormatMeta)
    || (typeof require === 'function' ? require('./resolve-weather-video-format-meta') : null);
  const fmt = resolveMeta
    ? resolveMeta(rec)
    : { clipVariant: 'insta-ar', en: 'Arabic Insta and X Size', ar: 'مقاس إنستا و X عربي \u2066(1080×1350)\u2069', shortBadge: '📐 مقاس إنستا و X عربي \u2066(1080×1350)\u2069' };
  const clipVariant = fmt.clipVariant;
  // v3.13.89 wiring — custom clips keep their own label (resolve-custom-clip-format.js)
  const resolveCustom = (typeof window !== 'undefined' && window.QNA && window.QNA.resolveCustomClipFormat)
    || (typeof require === 'function' ? require('./resolve-custom-clip-format') : null);
  const customFmt = resolveCustom ? resolveCustom(rec, fmt) : { label: fmt.en, badge: fmt.shortBadge };
  const sourceNoteEn = isAe ? 'Done with After Effects' : 'Done with QNA Video Editor';
  const sourceNoteArLine = isAe
    ? '🎬  تم الإنتاج بواسطة \u2066After Effects\u2069'
    : '🖥️  تم الإنتاج بواسطة محرر فيديو QNA';
  const sourceNoteAr = `${sourceNoteArLine}\n${sourceNoteEn}`;

  return {
    sourceEngine,
    isAfterEffects: isAe,
    clipVariant,
    clipFormatLabel: customFmt.label,
    clipFormatBadgeText: customFmt.badge,
    sourceNoteEn,
    sourceNoteArLine,
    sourceNoteEnLine: sourceNoteEn,
    sourceNoteText: sourceNoteAr,
    maxMbLabel: isAe ? '15 MB' : '25 MB'
  };
}
if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.describeArchiveVideoSource = describeArchiveVideoSource;
}
if (typeof module !== 'undefined' && module.exports) module.exports = describeArchiveVideoSource;

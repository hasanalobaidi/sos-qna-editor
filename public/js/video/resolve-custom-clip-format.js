// v3.13.69 feature, own file since v3.13.89 — Video Archive: a «custom» clip (General Video Studio, period 'custom')
// keeps the format label / badge it was saved with instead of the weather-clip size label.
// Moved out of describeArchiveVideoSource, which now only calls this (wiring). Browser + Node.
function resolveCustomClipFormat(rec, fmt) {
  const r = rec && typeof rec === 'object' ? rec : {};
  const f = fmt && typeof fmt === 'object' ? fmt : {};
  return {
    label: r.period === 'custom' && r.clipFormatLabel ? String(r.clipFormatLabel) : f.en,
    badge: r.period === 'custom' && r.clipFormatBadgeText ? String(r.clipFormatBadgeText) : f.shortBadge
  };
}
if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.resolveCustomClipFormat = resolveCustomClipFormat;
}
if (typeof module !== 'undefined' && module.exports) module.exports = resolveCustomClipFormat;

// v3.11.49 — Saves the extra header logos (3, 4, …) as values.extraLogos = JSON [{ src, source }] — like the second
// logo (ministryLogo / ministryLogoSource) — for the current template, then redraws the preview. [] = none.
function writeInfographicBuilderExtraLogos(list) {
  const clean = (Array.isArray(list) ? list : []).filter((l) => l && l.src).map((l) => ({ src: String(l.src), source: String(l.source || '') }));
  const json = clean.length ? JSON.stringify(clean) : '';
  window.infographicValues ||= {};
  window.infographicValues.extraLogos = json;
  const id = window.state && window.state.template;
  if (id) {
    window.infographicValuesByTemplate ||= {};
    window.infographicValuesByTemplate[id] ||= {};
    window.infographicValuesByTemplate[id].extraLogos = json;
  }
  window.QNA?.pushInfographicBuilderValuesToFrame?.();
  return clean;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.writeInfographicBuilderExtraLogos = writeInfographicBuilderExtraLogos;
}
if (typeof module !== 'undefined' && module.exports) module.exports = writeInfographicBuilderExtraLogos;

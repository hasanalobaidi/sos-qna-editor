// v3.10.97 — «عام» infographics (Hasan 2026-10-16): nothing is exported while a portrait is
// missing or a text box still shows its sample text / is empty. Pure: (meta, values) -> problems.
// Optional pictures (label says «اختيارية» / optional) and boxes hidden on purpose (<key>Hidden) pass.
function findInfographicExportProblems(meta, values) {
  const problems = { photos: [], texts: [] };
  if (!meta || !meta.fields) return problems;
  if (meta.chosenParts === 0) problems.noParts = true; // v3.11.06: blank builder
  else if (meta.blankAreas && meta.blankAreas.length) problems.blankAreas = meta.blankAreas.slice(); // v3.11.18
  const v = values || {};
  for (const [key, field] of Object.entries(meta.fields)) {
    if (!field || key === 'date' || field.type === 'auto-date' || field.type === 'time') continue;
    if (field.optional === true) continue;
    const label = field.label || key;
    if (field.type === 'image') {
      if (/اختياري|optional/i.test(label)) continue;
      if (!String(v[key] == null ? '' : v[key]).trim()) problems.photos.push({ key, label });
      continue;
    }
    if (field.type && field.type !== 'text') continue;
    if (v[key + 'Hidden'] === true || v[key + 'Hidden'] === '1') continue;
    // v3.11.01: a number's texts are hidden with their number
    if (field.hiddenWith && (v[field.hiddenWith + 'Hidden'] === true || v[field.hiddenWith + 'Hidden'] === '1')) continue;
    const text = String(v[key] == null ? '' : v[key]);
    const sample = String(field.default == null ? '' : field.default);
    // v3.11.34: an accepted final phrase («في حوار خاص مع وكالة الأنباء القطرية») counts as edited
    const accepted = (typeof window !== 'undefined' && window.QNA && window.QNA.isAcceptedInfographicSampleText)
      || (typeof require === 'function' ? require('./is-accepted-infographic-sample-text') : null);
    if (text.trim() && accepted && accepted(text)) continue;
    if (!text.trim() || (sample.trim() && text.trim() === sample.trim())) problems.texts.push({ key, label });
  }
  return problems;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.findInfographicExportProblems = findInfographicExportProblems;
}
if (typeof module !== 'undefined' && module.exports) module.exports = findInfographicExportProblems;

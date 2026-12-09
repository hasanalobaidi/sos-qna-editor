// v3.10.97 — Starting combination for each group.
// v3.11.06 — Hasan (2026-10-17): no part is chosen automatically in any group; each area shows
// «اختيار» until the editor picks it (empty id = nothing drawn). The group argument is kept.
function getInfographicBuilderDefaultChoices(group) {
  return { head: '', body: '', base: '', group: group === 'general' ? 'general' : 'statements' };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getInfographicBuilderDefaultChoices = getInfographicBuilderDefaultChoices;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getInfographicBuilderDefaultChoices;

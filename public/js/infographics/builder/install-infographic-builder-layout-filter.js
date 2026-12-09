// v3.10.97 — Wiring only: the chooser window shows only the layouts of the current group
// (a layout marked "all" shows in both). Wraps window.QNA.fetchInfographicBuilderLayouts.
function installInfographicBuilderLayoutFilter() {
  window.QNA = window.QNA || {};
  const original = window.QNA.fetchInfographicBuilderLayouts;
  if (typeof original !== 'function') { console.warn('[QNA] builder: layout fetcher missing'); return; }
  if (original.qnaGroupFiltered) return;
  const filtered = async function fetchInfographicBuilderLayoutsForGroup(partId) {
    const list = await original.apply(this, arguments);
    const group = window.QNA.getInfographicBuilderGroup();
    return list.filter((item) => !Array.isArray(item.groups) || item.groups.includes('all') || item.groups.includes(group));
  };
  filtered.qnaGroupFiltered = true;
  filtered.unfiltered = original;
  window.QNA.fetchInfographicBuilderLayouts = filtered;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicBuilderLayoutFilter = installInfographicBuilderLayoutFilter;
  installInfographicBuilderLayoutFilter();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicBuilderLayoutFilter;

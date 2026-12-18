// Loads the list of layouts available for one builder area from
// /public/infographic-parts/<area>/index.json. Each entry: { id, nameAr, thumb }.
// Missing or unreadable list → empty array plus a console warning (never a guessed layout).
async function fetchInfographicBuilderLayouts(partId) {
  if (!/^(head|body|base)$/.test(String(partId || ''))) {
    console.warn('[QNA] infographic builder: unknown area', partId);
    return [];
  }
  try {
    const res = await fetch(`/sos-qna-editor/public/infographic-parts/${partId}/index.json?v=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) {
      console.warn('[QNA] infographic builder: layout list not found for', partId, res.status);
      return [];
    }
    const data = await res.json();
    const list = Array.isArray(data) ? data : (Array.isArray(data && data.layouts) ? data.layouts : []);
    return list.filter((item) => item && typeof item.id === 'string' && item.id);
  } catch (error) {
    console.warn('[QNA] infographic builder: could not read layouts for', partId, error);
    return [];
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.fetchInfographicBuilderLayouts = fetchInfographicBuilderLayouts;
}
if (typeof module !== 'undefined' && module.exports) module.exports = fetchInfographicBuilderLayouts;

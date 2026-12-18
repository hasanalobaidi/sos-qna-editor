// v3.10.97 — Editor side: reads one part definition (fields, defaults, images) once per page.
async function loadInfographicBuilderPart(area, id) {
  window.QNA = window.QNA || {};
  window.QNA.infographicBuilderPartCache ||= {};
  const cache = window.QNA.infographicBuilderPartCache;
  if (!id) return null; // v3.11.06: area not chosen yet («اختيار»)
  const key = area + '/' + id;
  if (!/^(head|body|base)$/.test(String(area)) || !/^[a-z0-9-]+$/.test(String(id || ''))) {
    console.warn('[QNA] builder: bad part id', key);
    return null;
  }
  if (!cache[key]) {
    cache[key] = fetch(`/sos-qna-editor/public/infographic-parts/${area}/${id}/part.json`, { cache: 'no-cache' })
      .then((res) => { if (!res.ok) throw new Error(String(res.status)); return res.json(); })
      .catch((error) => { console.warn('[QNA] builder: part missing', key, error); delete cache[key]; return null; });
  }
  return cache[key];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.loadInfographicBuilderPart = loadInfographicBuilderPart;
}
if (typeof module !== 'undefined' && module.exports) module.exports = loadInfographicBuilderPart;

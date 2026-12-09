// Reads one part definition (geometry + defaults) once per page.
export async function loadBuilderPart(area, id) {
  if (!id) return null; // v3.11.06: area not chosen yet
  window.__builderPartCache ||= {};
  const key = area + '/' + id;
  if (!window.__builderPartCache[key]) {
    window.__builderPartCache[key] = fetch(`/sos-qna-editor/public/infographic-parts/${area}/${id}/part.json`, { cache: 'no-cache' }) /* v3.11.01: parts are regenerated */
      .then((res) => {
        if (!res.ok) throw new Error('part not found: ' + key);
        return res.json();
      })
      .catch((error) => {
        console.warn('[QNA] builder part missing', key, error);
        delete window.__builderPartCache[key];
        return null;
      });
  }
  return window.__builderPartCache[key];
}

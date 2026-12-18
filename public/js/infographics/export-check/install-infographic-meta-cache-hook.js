// v3.10.97 — Wiring only: keeps the meta.json of the infographic just opened in
// window.QNA.infographicMetaCache, so the export check can decide synchronously on click.
// (The builder stores its own meta, built from the chosen parts.)
function installInfographicMetaCacheHook() {
  const original = window.selectGeneralInfographic;
  if (typeof original !== 'function') { console.warn('[QNA] export check: selectGeneralInfographic missing'); return; }
  if (original.qnaMetaCached) return;
  const hooked = async function selectGeneralInfographicWithMetaCache(id) {
    const result = await original.apply(this, arguments);
    if (typeof id === 'string' && id.startsWith('infographic-') && id !== 'infographic-builder') {
      try {
        const res = await fetch('/sos-qna-editor/templates/' + id + '/meta.json');
        if (res.ok) {
          window.QNA.infographicMetaCache ||= {};
          window.QNA.infographicMetaCache[id] = await res.json();
        }
      } catch (error) { console.warn('[QNA] export check: meta not cached', id, error); }
    }
    return result;
  };
  hooked.qnaMetaCached = true;
  hooked.qnaBuilderHooked = original.qnaBuilderHooked;
  window.selectGeneralInfographic = hooked;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicMetaCacheHook = installInfographicMetaCacheHook;
  installInfographicMetaCacheHook();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicMetaCacheHook;

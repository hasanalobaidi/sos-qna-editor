// v3.14.227 — resolves true once nobody has typed, clicked, dragged or scrolled in the editor for quietMs and the browser is idle;
// false when that did not happen within maxMs. Used for background work that must never disturb the editor.
function waitForEditorPause(quietMs, maxMs) {
  return new Promise((resolve) => {
    const started = Date.now();
    let last = Date.now();
    const touch = (event) => { if (event.type !== 'pointermove' || event.buttons) last = Date.now(); };
    const events = ['keydown', 'input', 'pointerdown', 'pointerup', 'pointermove', 'wheel'];
    const places = [window];
    try { const frame = document.getElementById('previewFrame'); if (frame && frame.contentWindow.document) places.push(frame.contentWindow); } catch (error) { /* not readable */ }
    const each = (name) => places.forEach((place) => events.forEach((event) => { try { place[name](event, touch, { capture: true, passive: true }); } catch (error) { /* frame reloaded */ } }));
    each('addEventListener');
    const finish = (value) => { each('removeEventListener'); resolve(value); };
    const look = () => {
      if (Date.now() - started > maxMs) { finish(false); return; }
      if (Date.now() - last < quietMs) { setTimeout(look, 250); return; }
      const go = () => { if (Date.now() - last < quietMs) look(); else finish(true); };
      if (window.requestIdleCallback) window.requestIdleCallback(go, { timeout: 2000 }); else go();
    };
    setTimeout(look, quietMs);
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.waitForEditorPause = waitForEditorPause;
}
if (typeof module !== 'undefined' && module.exports) module.exports = waitForEditorPause;

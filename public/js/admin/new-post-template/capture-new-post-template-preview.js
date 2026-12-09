window.QNA = window.QNA || {};

// v3.13.45 — «🆕 New Post Template»: draws the real template once in a hidden /preview/<id> page (the same
// page the editor and the gallery use, with its sample photo and text) and returns a 432×540 PNG data URL
// for the posts-section tile. Resolves '' if the page does not draw within 25 s — the tile then stays the
// background picture the server saved at creation, so nothing breaks.
window.QNA.captureNewPostTemplatePreview = function captureNewPostTemplatePreview(templateId) {
  return new Promise((resolve) => {
    const frame = document.createElement('iframe');
    frame.setAttribute('aria-hidden', 'true');
    frame.tabIndex = -1;
    frame.style.cssText = 'position:fixed;left:-20000px;top:0;width:1080px;height:1350px;border:0;opacity:0;pointer-events:none;';
    let done = false;
    const started = Date.now();
    let lastSize = '';
    let stableSince = 0;
    const finish = (dataUrl) => {
      if (done) return;
      done = true;
      clearInterval(timer);
      frame.remove();
      resolve(dataUrl || '');
    };
    const timer = setInterval(() => {
      if (Date.now() - started > 25000) { console.warn('[QNA] new post template preview timed out'); finish(''); return; }
      let canvas = null;
      try { canvas = frame.contentDocument && frame.contentDocument.getElementById('generatedCanvas'); } catch (_) { canvas = null; }
      if (!canvas || !canvas.width || !canvas.height) return;
      const size = canvas.width + 'x' + canvas.height;
      if (size !== lastSize) { lastSize = size; stableSince = Date.now(); return; }
      if (Date.now() - stableSince < 1200) return; // let late fonts / the sample photo finish redrawing
      try {
        const out = document.createElement('canvas');
        out.width = 432;
        out.height = 540;
        out.getContext('2d').drawImage(canvas, 0, 0, out.width, out.height);
        finish(out.toDataURL('image/png'));
      } catch (err) {
        console.warn('[QNA] new post template preview capture failed:', err);
        finish('');
      }
    }, 300);
    frame.src = `/sos-qna-editor/preview/${encodeURIComponent(templateId)}?v=${Date.now()}`;
    document.body.appendChild(frame);
  });
};

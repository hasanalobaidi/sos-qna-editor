// v3.14.240 (Hasan: /work_area in the bot) — the editor's whole tab as the editor sees it now (sidebar, fields, preview, panels), as a
// JPEG data URL, or '' when it cannot be drawn. The page is drawn by the vendored modern-screenshot; the preview and other frames on the
// page are drawn from their own documents and laid in their places. Nothing is saved or exported, and nothing shows in the editor.
// options: { maxSide (default 1600), quality (default 0.72), timeoutMs (default 25000) }.
async function makeWorkAreaPicture(options) {
  const MAX_URL = 900000; // characters of the data URL, under the 1 MB socket message limit
  const { maxSide = 1600, quality = 0.72, timeoutMs = 25000 } = options || {};
  const shot = window.modernScreenshot;
  if (!shot || typeof shot.domToCanvas !== 'function') return '';
  const width = document.documentElement.clientWidth || window.innerWidth;
  const height = window.innerHeight || document.documentElement.clientHeight;
  // timeout: a picture or font that does not load is left out after 2.5 s (the library waits 30 s by default; one such file made it 31 s).
  // photos: as they are loaded on the page, not downloaded again (v3.14.242)
  const frames = [...document.querySelectorAll('iframe')].map((frame) => { try { return frame.contentDocument; } catch (error) { return null; } }).filter(Boolean);
  const fetchFn = typeof window.QNA.createLoadedPictureReader === 'function' ? window.QNA.createLoadedPictureReader([document].concat(frames)) : null;
  const settings = (w, h) => ({ fetchFn, style: { margin: '0' }, width: w, height: h, scale: 1, backgroundColor: '#ffffff', timeout: 2500, fetch: { requestInit: { cache: 'force-cache' } } });
  let timer = 0;
  let stopped = false; // set when the time is up: the drawing stops at its next step
  let boxes = [];
  const putBack = () => { boxes.forEach(([box, text]) => { const typed = box.value; box.textContent = text; if (box.value !== typed) box.value = typed; }); boxes = []; };
  try {
    const late = new Promise((resolve, reject) => { timer = setTimeout(() => { stopped = true; putBack(); reject(new Error('work area timeout')); }, timeoutMs); });
    const draw = async () => {
      const canvas = document.createElement('canvas');
      canvas.width = width; canvas.height = height;
      const pen = canvas.getContext('2d');
      pen.fillStyle = '#ffffff'; pen.fillRect(0, 0, width, height);
      // the library copies a text box without what was typed in it: its typed text goes into its default text for the copy (what
      // the editor shows does not change, the typed text stays), and the default text comes back right after
      boxes = [...document.querySelectorAll('textarea')].filter((box) => box.value !== box.textContent).map((box) => [box, box.textContent]);
      let page;
      try {
        boxes.forEach(([box]) => { box.textContent = box.value; });
        page = await shot.domToCanvas(document.body, settings(width + window.scrollX, height + window.scrollY)); // down to what is on screen
      } finally { putBack(); }
      if (stopped) return '';
      pen.drawImage(page, -window.scrollX, -window.scrollY);
      for (const frame of document.querySelectorAll('iframe')) { // the preview lives in a frame of its own
        const box = frame.getBoundingClientRect();
        if (box.width < 20 || box.height < 20 || box.bottom <= 0 || box.right <= 0 || box.top >= height || box.left >= width) continue;
        const spots = [[0.5, 0.5], [0.04, 0.04], [0.96, 0.04], [0.04, 0.96], [0.96, 0.96]].map(([x, y]) => [box.left + box.width * x, box.top + box.height * y]);
        const shown = spots.every(([x, y]) => x < 0 || y < 0 || x >= width || y >= height || document.elementFromPoint(x, y) === frame);
        if (!shown) continue; // a window, menu or panel is over part of it: the page already drew what shows there
        let inner = null;
        try { inner = frame.contentDocument && frame.contentDocument.documentElement; } catch (error) { inner = null; } // another site: left as it is
        if (!inner) continue;
        if (stopped) return '';
        try {
          // the preview frame is 1080 wide inside and made smaller on screen by a CSS scale: drawn at its own size, laid into its box
          const view = await shot.domToCanvas(inner, settings(frame.clientWidth || Math.round(box.width), frame.clientHeight || Math.round(box.height)));
          pen.drawImage(view, box.left, box.top, box.width, box.height);
        } catch (error) { /* this frame stays as the page drew it */ }
      }
      // the answer travels over the chat connection, whose messages stop at 1 MB: lower quality, then smaller, until it fits
      for (const [side, q] of [[maxSide, quality], [maxSide, 0.55], [Math.round(maxSide * 0.75), 0.55], [Math.round(maxSide * 0.5), 0.5]]) {
        if (stopped) return '';
        const scale = Math.min(1, side / Math.max(width, height));
        const small = document.createElement('canvas');
        small.width = Math.round(width * scale); small.height = Math.round(height * scale);
        small.getContext('2d').drawImage(canvas, 0, 0, small.width, small.height);
        const url = small.toDataURL('image/jpeg', q);
        if (url.length <= MAX_URL) return url;
      }
      return '';
    };
    return await Promise.race([draw(), late]);
  } catch (error) {
    console.warn('[QNA] work area picture not made', error);
    return '';
  } finally { clearTimeout(timer); }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.makeWorkAreaPicture = makeWorkAreaPicture;
}
if (typeof module !== 'undefined' && module.exports) module.exports = makeWorkAreaPicture;

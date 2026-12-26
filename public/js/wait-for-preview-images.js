// Waits until every layout-visible image inside the preview iframe has fully
// decoded (pixels ready), bounded by a deadline so an export can never hang.
// Fixes blank/misaligned exports on slow connections: the iframe document can
// report readyState "complete" while the user photo (injected by template JS
// after load) is still downloading.
window.QNA = window.QNA || {};

window.QNA.waitForPreviewImages = async function waitForPreviewImages(previewFrame, timeoutMs = 8000) {
  const win = previewFrame && previewFrame.contentWindow;
  const doc = win && win.document;
  if (!doc) return { ok: true, pending: 0 };

  const isLoaded = (img) => img.complete && img.naturalWidth > 0;
  const inLayout = (img) => img.getClientRects().length > 0;
  const images = Array.from(doc.images || []).filter(img => img.src && inLayout(img));
  const deadline = Date.now() + timeoutMs;
  const shortWait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  await Promise.all(images.map(async (img) => {
    while (!isLoaded(img) && Date.now() < deadline) {
      if (typeof img.decode === 'function') {
        try {
          await Promise.race([img.decode(), shortWait(250)]);
        } catch (_) {
          await shortWait(150); // decode() rejects while still loading or on broken src
        }
      } else {
        await shortWait(150);
      }
    }
  }));

  const pending = images.filter(img => !isLoaded(img)).length;
  return { ok: pending === 0, pending };
};

window.QNA = window.QNA || {};

window.QNA.waitForPreviewFrameReady = function waitForPreviewFrameReady(previewFrame, onReady, timeoutMs = 8000) {
  let settled = false;

  function isFrameReady() {
    try {
      const win = previewFrame && previewFrame.contentWindow;
      return !!(win && win.QNA && typeof win.QNA.setAll === 'function');
    } catch (e) {
      return false;
    }
  }

  function finish() {
    if (settled) return;
    settled = true;
    previewFrame.removeEventListener('load', handleLoad);
    clearTimeout(fallbackTimer);
    onReady();
  }

  function pollForQna(retries) {
    if (settled) return;
    if (isFrameReady()) { finish(); return; }
    if (retries <= 0) return; // fallback timer still covers this
    setTimeout(() => pollForQna(retries - 1), 50);
  }

  function handleLoad() {
    pollForQna(10);
  }

  // Always wait for the actual 'load' event rather than checking readiness up front:
  // right after previewFrame.src is reassigned, contentWindow still points at the OLD
  // document until navigation completes, so an immediate check would read stale state
  // (or, if the flag was cleared already, crash on referencing fallbackTimer before init).
  previewFrame.addEventListener('load', handleLoad);
  const fallbackTimer = setTimeout(finish, timeoutMs);
};

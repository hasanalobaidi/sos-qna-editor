// v3.14.227 (Hasan) — keeps the «uploading» window open until the returned release() is called, at most maxMs, so it can never stay stuck.
// A hide asked for meanwhile (updateUploadProgressOverlay) happens at the release. Holding again starts the time again.
function holdUploadOverlay(maxMs) {
  const { QNA } = window;
  const own = holdUploadOverlay;
  clearTimeout(own.timer);
  QNA.uploadOverlayHeld = true;
  const release = () => {
    clearTimeout(own.timer);
    QNA.uploadOverlayHeld = false;
    if (QNA.uploadOverlayHideLater) QNA.updateUploadProgressOverlay({ visible: false });
  };
  own.timer = setTimeout(release, maxMs);
  return release;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.holdUploadOverlay = holdUploadOverlay;
}
if (typeof module !== 'undefined' && module.exports) module.exports = holdUploadOverlay;

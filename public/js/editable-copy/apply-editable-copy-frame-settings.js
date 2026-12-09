window.QNA = window.QNA || {};

// Restores the «الأمير ومعاليه» image-frame colour and vertical offset from a copy. The archive
// never stored these, so the archive loader does not restore them; here they are applied
// through the frame controls' own inputs so the UI, state and preview stay in step.
// One function per file (QNA rule).
window.QNA.applyEditableCopyFrameSettings = function applyEditableCopyFrameSettings(metadata) {
  const m = metadata || {};
  const s = window.state || {};
  if (typeof m.frameColor === 'string' && m.frameColor) {
    s.frameColor = m.frameColor.toLowerCase();
    const input = document.getElementById('frameColor');
    if (input) { input.value = s.frameColor; input.dispatchEvent(new Event('input')); }
  }
  if (m.frameOffsetY !== undefined && Number.isFinite(Number(m.frameOffsetY))) {
    s.frameOffsetY = Number(m.frameOffsetY);
    const input = document.getElementById('frameOffsetY');
    if (input) { input.value = String(s.frameOffsetY); input.dispatchEvent(new Event('input')); }
  }
  return true;
};

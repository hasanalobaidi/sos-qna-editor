// v3.11.23 — Hasan (2026-10-19): the «🪄 توليد صورة الخلفية» window keeps its work for the whole session —
// closing (✕, Esc, a click outside) or minimizing never resets it, a generation keeps running, and opening
// the window again shows it exactly as it was (results, settings, description). Only a page reload resets.
// Closing = the window's own minimize; the small chip stays only while something is generating or a result
// arrived since (it then says «⏳ جارٍ التوليد» / «✅ الصور جاهزة»). Saving / using a background hides the
// window instead of deleting it (overlay.remove is replaced by «hide»).
function keepAiBackgroundGeneratorWindow(overlay) {
  if (!overlay || overlay.qnaPersistent) return;
  overlay.qnaPersistent = true;
  const hide = () => {
    const minimize = overlay.querySelector('#aiBgMinimize');
    if (minimize) minimize.click(); else { overlay.hidden = true; overlay.setAttribute('aria-modal', 'false'); }
    const chip = document.getElementById('aiBgMinimizedChip');
    if (chip && !chip.dataset.kind) chip.remove(); // idle: no chip, the generator button reopens the window
  };
  overlay.remove = function hideInsteadOfRemove() {
    overlay.hidden = true;
    overlay.setAttribute('aria-modal', 'false');
    const chip = document.getElementById('aiBgMinimizedChip');
    if (chip) chip.remove();
  };
  const close = overlay.querySelector('.ai-bg-gen__close:not(.ai-bg-gen__minimize)');
  if (close) close.addEventListener('click', (event) => { event.preventDefault(); event.stopImmediatePropagation(); hide(); }, true);
  overlay.addEventListener('click', (event) => { if (event.target === overlay) { event.stopImmediatePropagation(); hide(); } }, true);
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || overlay.hidden || !overlay.isConnected) return;
    event.stopImmediatePropagation();
    hide();
  }, true);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.keepAiBackgroundGeneratorWindow = keepAiBackgroundGeneratorWindow;
}
if (typeof module !== 'undefined' && module.exports) module.exports = keepAiBackgroundGeneratorWindow;

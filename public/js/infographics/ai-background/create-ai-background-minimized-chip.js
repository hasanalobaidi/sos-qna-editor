// v3.10.91 — The small floating chip shown while the «توليد صورة الخلفية» window is minimized (Hasan: start
// generating, then keep editing the upper parts of the infographic until it finishes). It shows the state
// («⏳ جارٍ التوليد 0:23» / «✅ الصور جاهزة — اضغط للعرض» / «🪄 توليد صورة الخلفية») and reopens the window
// when clicked. The chip does not block the editor.
// options: { onRestore } — returns { element, set(text, kind) } (kind: 'busy' | 'ready' | '').
function createAiBackgroundMinimizedChip(options) {
  const opts = options || {};
  const chip = document.createElement('button');
  chip.type = 'button';
  chip.id = 'aiBgMinimizedChip';
  chip.className = 'ai-bg-gen-chip';
  chip.dir = 'rtl';
  chip.title = 'فتح نافذة توليد صورة الخلفية';
  chip.addEventListener('click', () => { if (typeof opts.onRestore === 'function') opts.onRestore(); });
  document.body.appendChild(chip);
  return {
    element: chip,
    set(text, kind) {
      chip.textContent = text;
      chip.dataset.kind = kind || '';
    }
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.createAiBackgroundMinimizedChip = createAiBackgroundMinimizedChip;
}
if (typeof module !== 'undefined' && module.exports) module.exports = createAiBackgroundMinimizedChip;

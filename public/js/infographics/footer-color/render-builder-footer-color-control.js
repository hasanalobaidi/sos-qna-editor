// v3.11.24 — «تذييل قنا» in the right panel's background section (3-part builder): «تلقائي» (white on a dark
// background, anabi on a light one — shows what it picked), «عنابي», «أبيض». Redrawn every second by the
// installer so «تلقائي (أبيض)» follows a new background.
function renderBuilderFooterColorControl() {
  const section = document.getElementById('infographicBackgroundSection');
  let box = document.getElementById('qnaFooterColorControl');
  const isBuilder = window.state && window.state.template === 'infographic-builder';
  if (!section || !isBuilder) { if (box) box.remove(); return null; }
  if (!box) {
    box = document.createElement('div');
    box.id = 'qnaFooterColorControl';
    box.className = 'qna-footer-color';
    box.dir = 'rtl';
    const label = document.createElement('div');
    label.className = 'qna-footer-color__label';
    label.textContent = 'تذييل قنا (الحسابات أسفل الإنفوجرافيك)';
    const row = document.createElement('div');
    row.className = 'qna-footer-color__row';
    for (const [mode, text] of [['auto', 'تلقائي'], ['anabi', 'عنابي'], ['white', 'أبيض']]) {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.mode = mode;
      b.textContent = text;
      b.addEventListener('click', () => { window.QNA.setBuilderFooterColor(mode); renderBuilderFooterColorControl(); });
      row.append(b);
    }
    box.append(label, row);
    section.append(box);
  } else if (box.parentElement !== section) section.append(box);
  const mode = (window.infographicValues || {}).footerColor === 'white' || (window.infographicValues || {}).footerColor === 'anabi'
    ? window.infographicValues.footerColor : 'auto';
  let auto = '';
  try { auto = document.getElementById('previewFrame')?.contentDocument?.querySelector('.builder-footer')?.dataset.auto || ''; } catch (e) { auto = ''; }
  for (const b of box.querySelectorAll('button')) {
    b.classList.toggle('is-active', b.dataset.mode === mode);
    if (b.dataset.mode === 'auto') b.textContent = auto ? `تلقائي (${auto === 'white' ? 'أبيض' : 'عنابي'})` : 'تلقائي';
  }
  window.QNA.renderBuilderFooterShadowControl?.();
  return box;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderBuilderFooterColorControl = renderBuilderFooterColorControl;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderBuilderFooterColorControl;

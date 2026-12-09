import { pickBuilderFooterColor } from './pick-builder-footer-color.js';

// v3.11.24 — Hasan (2026-10-19): white QNA footer for dark backgrounds — «تلقائي» from the background,
// or chosen: «عنابي» / «أبيض». values.footerColor = 'auto' (or '') | 'anabi' | 'white'.
// The footer element says what it shows (data-color) and what «تلقائي» picked (data-auto) for the panel.
export async function applyBuilderFooterColor(values = {}) {
  const footer = document.querySelector('.builder-footer');
  if (!footer) return;
  const mode = values.footerColor === 'white' || values.footerColor === 'anabi' ? values.footerColor : 'auto';
  const auto = await pickBuilderFooterColor();
  const color = mode === 'auto' ? auto : mode;
  footer.dataset.auto = auto;
  footer.dataset.color = color;
  footer.dataset.mode = mode;
  const src = color === 'white' ? '/sos-qna-editor/public/qna-brand/footer-nov-2026-white.png' : '/sos-qna-editor/public/qna-brand/footer-nov-2026-anabi.png';
  if (!footer.src.endsWith(src)) {
    footer.src = src;
    try { await footer.decode(); } catch (_) {}
  }
}

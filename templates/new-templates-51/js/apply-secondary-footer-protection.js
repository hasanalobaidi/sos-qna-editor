window.QNA = window.QNA || {};
window.QNA.applySecondaryFooterProtection = function applySecondaryFooterProtection() {
  const canvas = document.getElementById('canvas'), wrap = document.getElementById('photoWrap');
  if (!canvas || !wrap) { console.warn('[QNA] Secondary footer canvas/frame missing'); return; }
  const top = parseFloat(wrap.style.getPropertyValue('--secondary-photo-top'));
  const height = parseFloat(wrap.style.getPropertyValue('--secondary-photo-height'));
  canvas.classList.toggle('secondary-footer-protected', canvas.classList.contains('secondary-page') && Number.isFinite(top) && Number.isFinite(height) && top + height > 1240);
};

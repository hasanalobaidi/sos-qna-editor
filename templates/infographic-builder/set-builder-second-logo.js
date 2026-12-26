// Optional second logo (from «🏛️ الشعارات / الوزارات / أخرى»), beside the QNA logo; the pair is centred.
export function setBuilderSecondLogo(src) {
  const logo = document.getElementById('builderSecondLogo');
  if (!logo) return;
  if (typeof src === 'string' && src.trim()) {
    if (logo.getAttribute('src') !== src) logo.src = src;
    logo.style.display = 'block';
  } else {
    logo.removeAttribute('src');
    logo.style.display = 'none';
  }
}

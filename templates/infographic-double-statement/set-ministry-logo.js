export function setMinistryLogo(src) {
  const logo = document.getElementById('ministryLogo');
  if (!logo) return;

  if (src && typeof src === 'string' && src.trim() !== '') {
    logo.src = src;
    logo.style.display = 'block';
  } else {
    logo.removeAttribute('src');
    logo.style.display = 'none';
  }
}

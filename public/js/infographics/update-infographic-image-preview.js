function updateInfographicImagePreview(key) {
  const src = window.infographicValues?.[key] || '';
  const image = document.getElementById('info_image_preview_' + key);
  const remove = document.getElementById('info_image_remove_' + key);
  const hint = document.getElementById('info_image_hint_' + key);
  const viewport = document.getElementById('info_image_viewport_' + key);
  if (!image || !viewport) return;
  viewport.style.display = src ? 'block' : 'none';
  hint.style.display = src ? 'none' : '';
  remove.style.display = src ? '' : 'none';
  if (!src) { image.removeAttribute('src'); return; }
  image.src = src;
  viewport.style.cssText = 'position:relative;height:140px;width:100%;overflow:hidden;display:block';
  image.style.cssText = 'width:100%;height:100%;object-fit:contain;display:block';
  if (src.endsWith('/infographic-special-interview/assets/reference.jpeg')) {
    const portrait = key === 'image';
    const scale = 140 / (portrait ? 201 : 340);
    viewport.style.width = (portrait ? 270 : 185) * scale + 'px';
    image.style.cssText = 'position:absolute;max-width:none;width:' + (1080 * scale) + 'px;height:auto;left:' + (-(portrait ? 712 : 435) * scale) + 'px;top:' + (-(portrait ? 397 : 816) * scale) + 'px';
  }
}
window.updateInfographicImagePreview = updateInfographicImagePreview;

// Portraits and the lower photo: picture, «حجم الصورة» (<key>Scale %) and «موضع الصورة» (<key>OffsetY px).
export function applyBuilderImages(values = {}) {
  for (const el of document.querySelectorAll('#builderPortraits [data-key], #builderTexts .builder-portrait[data-key], #builderPhotos [data-key]')  /* v3.11.45: portraits may sit in their caption unit */) {
    const key = el.dataset.key;
    const src = typeof values[key] === 'string' ? values[key].trim() : '';
    const scale = Number(values[key + 'Scale']) || 100;
    const offset = Number(values[key + 'OffsetY']) || 0;
    if (el.classList.contains('builder-portrait')) {
      const photo = el.querySelector('.builder-portrait-photo');
      const placeholder = el.querySelector('.builder-portrait-placeholder');
      if (src) { if (photo.getAttribute('src') !== src) photo.src = src; photo.style.display = 'block'; }
      else { photo.removeAttribute('src'); photo.style.display = 'none'; }
      placeholder.style.display = src ? 'none' : 'block';
      photo.style.transform = `translateY(${offset}px) scale(${scale / 100})`;
    } else {
      const photo = el.querySelector('img');
      if (src) { if (photo.getAttribute('src') !== src) photo.src = src; photo.style.display = 'block'; }
      else { photo.removeAttribute('src'); photo.style.display = 'none'; }
      el.classList.toggle('is-empty', !src);
      photo.style.transform = `translateY(${offset}px) scale(${scale / 100})`;
    }
  }
}

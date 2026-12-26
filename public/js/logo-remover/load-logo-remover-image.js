// «إزالة شعار قنا» — a data URL → a decoded image element.
function loadLogoRemoverImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('image failed'));
    image.src = src;
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.loadLogoRemoverImage = loadLogoRemoverImage;
}
if (typeof module !== 'undefined' && module.exports) module.exports = loadLogoRemoverImage;

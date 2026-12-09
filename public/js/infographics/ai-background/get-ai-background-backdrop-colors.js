// v3.10.70 — Light colours offered for the clean upper two thirds of an AI background. All pass
// is-light-background-color.js, so black and dark text stay clearly readable on them.
// hex null = the original light-grey paper texture («خلفية موحدة») as it is.
function getAiBackgroundBackdropColors() {
  return [
    { id: 'texture', nameAr: 'رمادي (الملمس الأصلي)', nameEn: 'very light grey', hex: null, swatch: '#E9E9E9', promptHex: '#E9E9E9' },
    { id: 'grey', nameAr: 'رمادي فاتح', nameEn: 'light grey', hex: '#EEEEF0', swatch: '#EEEEF0', promptHex: '#EEEEF0' },
    { id: 'blue', nameAr: 'أزرق فاتح', nameEn: 'light blue', hex: '#E5EEF7', swatch: '#E5EEF7', promptHex: '#E5EEF7' },
    { id: 'green', nameAr: 'أخضر فاتح', nameEn: 'light green', hex: '#E6F2EA', swatch: '#E6F2EA', promptHex: '#E6F2EA' },
    { id: 'beige', nameAr: 'بيج فاتح', nameEn: 'light beige', hex: '#F4EFE5', swatch: '#F4EFE5', promptHex: '#F4EFE5' },
    { id: 'rose', nameAr: 'عنابي فاتح جداً', nameEn: 'very light rose', hex: '#F6EBEE', swatch: '#F6EBEE', promptHex: '#F6EBEE' },
    { id: 'lavender', nameAr: 'بنفسجي فاتح', nameEn: 'light lavender', hex: '#EEEBF6', swatch: '#EEEBF6', promptHex: '#EEEBF6' }
  ];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getAiBackgroundBackdropColors = getAiBackgroundBackdropColors;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getAiBackgroundBackdropColors;

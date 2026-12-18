(function() {
  const params = new URLSearchParams(location.search);
  const data = {};
  // Direction first: the 51 headline measures and wraps its own text, so it must
  // know which script it is laying out before setAll supplies the text.
  if (window.QNA && typeof window.QNA.setContentLanguage === 'function') {
    window.QNA.setContentLanguage(params.get('contentLang') || 'ar');
  }
  if (params.has('headline')) data.headline = params.get('headline');
  if (params.has('exT1')) data.exT1 = params.get('exT1');
  if (params.has('exT2')) data.exT2 = params.get('exT2');
  if (params.has('exT3')) data.exT3 = params.get('exT3');
  if (params.has('exImageFit')) data.exImageFit = params.get('exImageFit');
  if (params.has('date')) data.date = params.get('date');
  if (params.has('image')) data.image = params.get('image');
  if (params.has('photoHeight')) data.photoHeight = params.get('photoHeight');
  if (params.has('picScale')) data.picScale = params.get('picScale');
  if (params.has('textGap')) data.textGap = params.get('textGap');
  if (params.has('imageY')) data.imageY = params.get('imageY');
  if (params.has('imageX')) data.imageX = params.get('imageX');
  if (params.has('exLineHeight')) data.exLineHeight = params.get('exLineHeight');
  if (params.has('exCallerXOffset')) data.exCallerXOffset = params.get('exCallerXOffset');
  if (params.has('textSize')) data.textSize = params.get('textSize');
  if (params.has('renderMode')) data.renderMode = params.get('renderMode') === '1';

  if (window.QNA && window.QNA.setAll) {
    window.QNA.setAll(data);
  }
})();

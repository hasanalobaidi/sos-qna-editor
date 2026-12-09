(function() {
  const params = new URLSearchParams(location.search);
  const data = {};
  // Direction first: the 51 headline measures and wraps its own text, so it must
  // know which script it is laying out before setAll supplies the text.
  if (window.QNA && typeof window.QNA.setContentLanguage === 'function') {
    window.QNA.setContentLanguage(params.get('contentLang') || 'ar');
  }
  if (params.has('headline')) data.headline = params.get('headline');
  if (params.has('callT1')) data.callT1 = params.get('callT1');
  if (params.has('callT2')) data.callT2 = params.get('callT2');
  if (params.has('callT3')) data.callT3 = params.get('callT3');
  if (params.has('date')) data.date = params.get('date');
  if (params.has('image')) data.image = params.get('image');
  if (params.has('imageFit')) data.imageFit = params.get('imageFit');
  if (params.has('photoHeight')) data.photoHeight = params.get('photoHeight');
  if (params.has('picScale')) data.picScale = params.get('picScale');
  if (params.has('textGap')) data.textGap = params.get('textGap');
  if (params.has('imageY')) data.imageY = params.get('imageY');
  if (params.has('imageX')) data.imageX = params.get('imageX');
  if (params.has('callLineHeight')) data.callLineHeight = params.get('callLineHeight');
  if (params.has('callerXOffset')) data.callerXOffset = params.get('callerXOffset');
  if (params.has('textSize')) data.textSize = params.get('textSize');
  if (params.has('renderMode')) data.renderMode = params.get('renderMode') === '1';

  if (window.QNA && window.QNA.setAll) {
    window.QNA.setAll(data);
  }
})();

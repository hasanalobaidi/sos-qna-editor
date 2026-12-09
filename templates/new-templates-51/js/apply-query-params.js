(function applyQueryParams() {
  const params = new URLSearchParams(location.search);
  const data = {};
  // Direction first: the 51 headline measures and wraps its own text, so it must
  // know which script it is laying out before setAll supplies the text.
  if (window.QNA && typeof window.QNA.setContentLanguage === 'function') {
    window.QNA.setContentLanguage(params.get('contentLang') || 'ar');
  }
  for (const key of ['t2', 'headline', 'date', 'image', 'photoHeight', 'picScale', 'textGap', 'imageY', 'imageX', 'textSize', 'headlineYOffset', 't2Size', 'logoVariant', 'qnaLogoXOffset', 'qnaLogoHide', 'section', 'logoMode', 't2YOffset', 't2Hide', 'secondary']) {
    if (params.has(key)) data[key] = params.get(key);
  }
  if (params.has('renderMode')) data.renderMode = params.get('renderMode') === '1';
  window.QNA.setAll(data);
})();

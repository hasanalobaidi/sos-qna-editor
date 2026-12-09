window.QNA.setHeadline = function(text) {
  const headline = document.getElementById('headline');
  if (!headline) return;
  // Remember the raw text so the default anabi terms can be re-applied once
  // anabi-terms.json finishes loading.
  window.QNA.lastHeadlineText = String(text == null ? '' : text);
  const withDefaults = window.QNA.applyExcellencyAnabiTerms(
    window.QNA.lastHeadlineText,
    window.QNA.anabiTerms
  );
  headline.innerHTML = window.QNA.formatExcellencyHighlightedText(withDefaults);
  // New text means a new height — re-check the protection area
  if (window.QNA.fitHeadlineToBox) window.QNA.fitHeadlineToBox();
};

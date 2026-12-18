function appendEditedEnglishFixedExport(items, state) {
  if (!Array.isArray(items) || items.length === 0) return items;
  var mainItem = items[0];
  if (!mainItem) return items;
  var Q = window.QNA || {};
  var tpl = mainItem.template;
  Q.fixedEnglishSkippedFor = ''; // v3.10.45 — reset for this export
  var enTemplateId = (typeof Q.getCompanionEnglishTemplateId === 'function')
    ? Q.getCompanionEnglishTemplateId(tpl)
    : null;
  if (!enTemplateId) return items;

  var isEdited = (typeof Q.isFixedInfographicEnglishEdited === 'function')
    ? Q.isFixedInfographicEnglishEdited(enTemplateId)
    : false;
  if (!isEdited) return items;

  if (items.some(function (item) { return item && item.template === enTemplateId; })) {
    return items;
  }

  var enValues = (typeof window !== 'undefined' && window.infographicValuesByTemplate && window.infographicValuesByTemplate[enTemplateId]) || {};
  // v3.10.45 (Claude) — the edited English stays linked to the Arabic being exported now: numbers and date from
  // the Arabic, linked text re-translated if its Arabic changed, and skipped + warned when anything is missing.
  // (Gemini v3.10.44 exported the stored English as-is: older prices/dates after the Arabic was changed.)
  if (typeof Q.resolveEditedEnglishFixedFields === 'function') {
    var resolved = Q.resolveEditedEnglishFixedFields(enTemplateId, mainItem.infographicFields || {}, enValues);
    if (resolved.problems.length) {
      if (typeof Q.warnCompanionEnglishSkipped === 'function') {
        var names = { 'infographic-metal-prices-en': 'أسعار المعادن', 'infographic-stock-opening-story-en': 'افتتاحية البورصة', 'infographic-stock-closing-en': 'ختام البورصة', 'infographic-fuel-prices-en': 'أسعار الوقود' };
        Q.warnCompanionEnglishSkipped(names[enTemplateId] || 'الإنفوجرافيك', resolved.problems);
      }
      Q.fixedEnglishSkippedFor = tpl;
      return items;
    }
    enValues = resolved.fields;
  }
  var baseFilename = mainItem.filename || ('qna_' + tpl.replace(/^infographic-/, ''));
  var cleanBase = baseFilename.replace(/_story$/, '').replace(/_en$/, '');
  var isStory = (enTemplateId === 'infographic-stock-opening-story-en');
  var enFilename = cleanBase + (isStory ? '_story_en' : '_en');

  var englishItem = {
    ...mainItem,
    template: enTemplateId,
    filename: enFilename,
    orientation: 'ltr',
    isStory: isStory,
    infographicFields: {
      ...enValues
    }
  };

  items.push(englishItem);
  return items;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.appendEditedEnglishFixedExport = appendEditedEnglishFixedExport;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = appendEditedEnglishFixedExport;
}

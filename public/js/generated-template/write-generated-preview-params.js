window.QNA = window.QNA || {};

// Carries a generated template's field values into the preview URL used for EXPORT.
//
// The live preview is driven by setAll on the iframe that is already open. An export is not: it
// reloads the iframe at a freshly built URL and captures what renders. Every built-in template
// puts its own values into that URL - headline, callT1, logoVariant - and the generated shell
// already reads `generatedFields` back out of it. Nothing wrote it, so an exported generated
// post rendered with every field empty.
//
// Follows the same shape as writeAmirCallPreviewParams and writeExcellencyPreviewParams, so
// buildPreviewUrlForItem gains one more call rather than another branch.
//
// The values are JSON because the field NAMES are the admin's own words: an Arabic label with
// spaces and punctuation cannot be a URL parameter name, and one encoded blob keeps the reader
// on the other side simple - it already does JSON.parse.
window.QNA.writeGeneratedPreviewParams = function writeGeneratedPreviewParams(params, meta, item) {
  if (!params || !meta || meta.variant !== 'generated') return false;
  // The field store is an ES module; index.html bridges collectGeneratedFieldsPayload onto
  // window.QNA, so that is the supported way for a classic script to read it.
  let values = item && item.generatedFields;
  if (!values && typeof window.QNA.collectGeneratedFieldsPayload === 'function') {
    values = (window.QNA.collectGeneratedFieldsPayload(meta) || {}).generatedFields;
    if (values && item && item.photoHeightMode === 'auto') values.photoHeightManual = false; // v3.14.117 (Carbon): auto-sized export pictures keep the auto frame
  }
  if (!values) return false;
  try {
    params.set('generatedFields', JSON.stringify(values));
    return true;
  } catch (error) {
    // A value that cannot be serialised must not take the whole export down with it: the post
    // renders with whatever else is set, which is visibly wrong rather than silently missing.
    console.error('Generated field values could not be written to the preview URL:', error);
    return false;
  }
};

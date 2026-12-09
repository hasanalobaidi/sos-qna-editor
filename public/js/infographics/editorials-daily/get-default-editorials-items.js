// Default 5 Qatari newspaper editorial items for «افتتاحيات الصحف» matching Hasan's InDesign reference
// (الشرق، الوطن، العرب، الراية، البننسولا). Body text starts EMPTY ('') so the sample text acts strictly
// as preview placeholder text (via getEditorialsPreviewText) and is never pre-filled as real value (Rule C6).
// Used ONLY when itemsJson === '__DEFAULT__' on initial open. One function per file (Rule A1).

function getDefaultEditorialsItems() {
  return [
    { paperId: 'sharq', customLogoUrl: '', prefix: 'قالت الصحيفة', text: '', customX: null, customY: null },
    { paperId: 'watan', customLogoUrl: '', prefix: 'قالت الصحيفة', text: '', customX: null, customY: null },
    { paperId: 'arab', customLogoUrl: '', prefix: 'قالت الصحيفة', text: '', customX: null, customY: null },
    { paperId: 'raya', customLogoUrl: '', prefix: 'قالت الصحيفة', text: '', customX: null, customY: null },
    { paperId: 'peninsula', customLogoUrl: '', prefix: 'قالت الصحيفة', text: '', customX: null, customY: null }
  ];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getDefaultEditorialsItems = getDefaultEditorialsItems;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getDefaultEditorialsItems;

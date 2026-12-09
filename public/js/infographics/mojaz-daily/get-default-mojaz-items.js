// Default 8 news card slots for «موجز الأخبار» matching Hasan's InDesign 8-card layout (4 rows × 2 columns).
// Both city and text start EMPTY ('') so the sample text acts strictly as preview placeholder text
// (via getMojazPreviewText) and is never pre-filled as real input values or exported on renderMode=1 (Rule C6).
// Used ONLY when itemsJson === '__DEFAULT__' on initial template open. One function per file (Rule A1).

function getDefaultMojazItems() {
  return [
    { city: '', text: '', fullRow: false, customX: null, customY: null },
    { city: '', text: '', fullRow: false, customX: null, customY: null },
    { city: '', text: '', fullRow: false, customX: null, customY: null },
    { city: '', text: '', fullRow: false, customX: null, customY: null },
    { city: '', text: '', fullRow: false, customX: null, customY: null },
    { city: '', text: '', fullRow: false, customX: null, customY: null },
    { city: '', text: '', fullRow: false, customX: null, customY: null },
    { city: '', text: '', fullRow: false, customX: null, customY: null }
  ];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getDefaultMojazItems = getDefaultMojazItems;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getDefaultMojazItems;

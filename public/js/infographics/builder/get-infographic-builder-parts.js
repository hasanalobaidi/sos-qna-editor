// The three selectable areas of the 3-part infographic builder (v3.10.69), top to bottom.
// The footer is always on every infographic by default and is not a user setting, so it is not listed.
// Names live only here: renaming an area is a one-line change in this file.
function getInfographicBuilderParts() {
  return [
    { id: 'head', nameAr: 'الجزء العلوي', icon: '🔝',
      hintAr: 'شعار «قنا» دائماً (والشعار الثاني اختياري من «🏛️ الشعارات / الوزارات / أخرى»)، والعناوين' },
    { id: 'body', nameAr: 'الجزء الأوسط', icon: '🔲',
      hintAr: 'الصور الشخصية والتصريحات، أو الأرقام والعناوين الصغيرة — حسب المجموعة المختارة' },
    { id: 'base', nameAr: 'الجزء السفلي', icon: '🖼️',
      hintAr: 'عناوين صغيرة، أو صورة، أو «صورة الخلفية كاملة» (من رفع الخلفية أو توليدها)' }
  ];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getInfographicBuilderParts = getInfographicBuilderParts;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getInfographicBuilderParts;

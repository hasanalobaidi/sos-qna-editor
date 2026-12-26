// v3.11.45 — The choices of the portrait style control (one list, used by the panel and the tests).
// Frames: the circle always has one (Hasan 2026-10-19: «no portrait image without frame»).
function getBuilderPortraitStyleOptions() {
  return {
    styles: [
      { id: 'circle', label: '⚪ دائرة' },
      { id: 'cutout', label: '👤 تفريغ الأرضية' }
    ],
    frames: [
      { id: 'dotted', label: 'منقّط' },
      { id: 'solid', label: 'خط متصل' },
      { id: 'double', label: 'خط مزدوج' },
      { id: 'thick', label: 'خط عريض' }
    ],
    colors: [
      { id: '#A7A9AC', label: 'رمادي فاتح' }, // default (Hasan 2026-10-19)
      { id: '#8A1538', label: 'عنابي' },
      { id: '#4D4D4F', label: 'رمادي' },
      { id: '#CEA289', label: 'بيج' },
      { id: '#FFFFFF', label: 'أبيض' }
    ]
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getBuilderPortraitStyleOptions = getBuilderPortraitStyleOptions;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getBuilderPortraitStyleOptions;

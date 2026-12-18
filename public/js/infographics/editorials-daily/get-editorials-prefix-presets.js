// Official QNA inline gold lead-in presets for «افتتاحيات الصحف», verified against published
// November 2026 @QatarNewsAgency daily infographics («تحت عنوان», «قالت الصحيفة», «أكدت الصحيفة»,
// «أشارت الصحيفة», «أوضحت الصحيفة», «أبرزت الصحيفة», «شددت الصحيفة», plus empty).
// One function per file (Rule A1).

function getEditorialsPrefixPresets() {
  return [
    { lbl: 'تحت عنوان', val: 'تحت عنوان' },
    { lbl: 'قالت', val: 'قالت الصحيفة' },
    { lbl: 'أكدت', val: 'أكدت الصحيفة' },
    { lbl: 'أشارت', val: 'أشارت الصحيفة' },
    { lbl: 'أوضحت', val: 'أوضحت الصحيفة' },
    { lbl: 'أبرزت', val: 'أبرزت الصحيفة' },
    { lbl: 'شددت', val: 'شددت الصحيفة' },
    { lbl: 'بدون', val: '' }
  ];
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getEditorialsPrefixPresets = getEditorialsPrefixPresets;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getEditorialsPrefixPresets;

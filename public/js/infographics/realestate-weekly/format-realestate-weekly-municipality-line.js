// «التداولات العقارية الأسبوعية» (infographic-realestate-weekly): build the municipality header line above each top-municipality
// card («الريـــــــــان أعلى البلديات تداولا» / «الريـــــــان أعلى بلدية في الصفقات»). When the municipality name is «الريان»,
// uses the exact kashida (tatweel) stretch from Hasan's InDesign file (9 tatweels on the value card, 7 on the deals card);
// «الدوحة» on the value card uses the v3.14.16 artwork's stretch («البلديـــــات تـــــداولا»).
// An empty municipality stays empty (Rule C6). One function per file (Rule A1).

export default function formatRealestateWeeklyMunicipalityLine(rawValue, suffix) {
  const value = String(rawValue ?? '').trim();
  if (!value) return '';
  const tail = String(suffix ?? '').trim();
  if (!tail || value.includes('أعلى')) return value;
  const clean = value.replace(/\u0640+/g, '');
  let head = value;
  if (clean === 'الريان') {
    head = tail === 'أعلى البلديات تداولا' ? 'الريـــــــــان' : 'الريـــــــان';
  }
  // v3.14.16: Hasan's 25–29 Oct 2026 artwork stretches the value-card line after «الدوحة» (5 tatweels in each word).
  if (clean === 'الدوحة' && tail === 'أعلى البلديات تداولا') return 'الدوحة أعلى البلديـــــات تـــــداولا';
  return head + ' ' + tail;
}

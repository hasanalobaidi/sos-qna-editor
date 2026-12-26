function applyGovernmentLogosAvailability(template) {
  const currentTemplate = template || (typeof window !== 'undefined' && window.state && window.state.template) || '';
  const isAnyCall = (typeof window !== 'undefined' && window.QNA && typeof window.QNA.isCallTemplate === 'function' && window.QNA.isCallTemplate(currentTemplate))
    || (typeof window !== 'undefined' && window.QNA && typeof window.QNA.isExcellencyCallTemplate === 'function' && window.QNA.isExcellencyCallTemplate(currentTemplate))
    || currentTemplate === 'phone-call-post'
    || currentTemplate === 'amir-call-post'
    || currentTemplate === 'excellency-call-post';
  const shouldHide = isAnyCall || currentTemplate === 'un-ameer-post' || currentTemplate === 'un-npt-df2026-amir' || currentTemplate === 'un-npt-qnd2026-amir' || currentTemplate === 'un-npt-qnd2026-slogan'
    || ['statements-post', 'statements-landscape-post', 'un-statement-portrait', 'un-statement-landscape', 'un-df-statement-portrait', 'un-df-statement-landscape', 'un-qnd-statement-portrait', 'un-qnd-statement-landscape'].includes(currentTemplate);
  // v3.14.272 (Hasan, 2026-12-26): of the website templates only the calls, the two flags and the Anabi (Amir) photo have no
  // «الشعارات / الوزارات» box; the general (silver) one and the two QND ones keep it.
  const isWebsiteWithoutLogos = ['website-amir', 'website-amir-call', 'website-pm-call', 'website-flags'].includes(currentTemplate);
  const section = document.getElementById('governmentLogosSection') || document.querySelector('.government-logos-section');
  if (section) {
    section.style.display = (shouldHide || isWebsiteWithoutLogos) ? 'none' : '';
  }
}

if (typeof window !== 'undefined') {
  window.applyGovernmentLogosAvailability = applyGovernmentLogosAvailability;
  if (!window.QNA) window.QNA = {};
  window.QNA.applyGovernmentLogosAvailability = applyGovernmentLogosAvailability;
}

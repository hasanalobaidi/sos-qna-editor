// Shows the caller-lines panel (اللقب / الاسم / الصفة الرسمية) only on الاتصالات
// templates, and localises its labels. Every other template is untouched.
window.QNA = window.QNA || {};
window.QNA.applyCallFieldsAvailability = function(templateId, lang) {
  const section = document.getElementById('callFieldsSection');
  if (!section) return;

  const isCall = window.QNA.isCallTemplate && window.QNA.isCallTemplate(templateId);
  section.hidden = !isCall;

  const lineHeightSection = document.getElementById('amirCallLineHeightSection');
  if (lineHeightSection) lineHeightSection.hidden = templateId !== 'amir-call-post';

  const xOffsetSection = document.getElementById('amirCallXOffsetSection');
  if (xOffsetSection) xOffsetSection.hidden = templateId !== 'amir-call-post';

  // One portrait window only — stop the OS picker from offering multi-select here,
  // and restore it for every other template.
  const fileInput = document.getElementById('fileInput');
  if (fileInput) {
    const singleOnly = !!(window.QNA.isSingleImageTemplate && window.QNA.isSingleImageTemplate(templateId));
    if (singleOnly) {
      fileInput.removeAttribute('multiple');
    } else {
      fileInput.setAttribute('multiple', '');
    }
  }

  if (!isCall) return;

  const isAr = lang === 'ar';
  const labels = {
    callFieldsTitle: isAr ? 'الطرف الثاني :' : 'Other party:',
    callT1Label: isAr ? 'اللقب' : 'Title',
    callT2Label: isAr ? 'الاسم' : 'Name',
    callT3Label: isAr ? 'الصفة الرسمية' : 'Official capacity'
  };
  Object.keys(labels).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = labels[id];
  });

  const placeholders = {
    callT1Input: isAr ? 'دولة السيد' : 'Title',
    callT2Input: isAr ? 'محمد شهباز شريف' : 'Full name',
    callT3Input: isAr ? 'رئيس وزراء جمهورية باكستان الإسلامية' : 'Official capacity'
  };
  Object.keys(placeholders).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.placeholder = placeholders[id];
  });

  if (typeof window.QNA.applyAmirCallOfficialPositionVisibility === 'function') {
    const contentLang = typeof window.QNA.getContentLanguage === 'function' ? window.QNA.getContentLanguage() : 'ar';
    window.QNA.applyAmirCallOfficialPositionVisibility(templateId, contentLang);
  }
};

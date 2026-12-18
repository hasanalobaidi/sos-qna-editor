// v3.10.96 — the Amir X panel labels in the editor's UI language (Arabic default, English for ui-en).
window.QNA = window.QNA || {};
window.QNA.getAmirXControlLabels = function getAmirXControlLabels() {
  const isEnUi = (document.documentElement && document.documentElement.lang === 'en')
    || (document.body && document.body.classList.contains('ui-en'));
  return isEnUi
    ? { size: 'Font Size', position: 'Text Box Vertical Position', importLatest: 'Import Latest Amir X Post Text', openAccount: 'Open Amir\'s X Account' }
    : { size: 'حجم الخط', position: 'موضع مربع النص عمودياً', importLatest: 'استيراد آخر نص للأمير على أكس', openAccount: 'فتح حساب الأمير على أكس' };
};

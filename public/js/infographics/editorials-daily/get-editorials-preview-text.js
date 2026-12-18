// Preview filler text for «افتتاحيات الصحف» shown as grey placeholder inside empty newspaper textareas
// and rendered with .is-preview on the live preview canvas before the editor types real text.
// Never exported on renderMode=1 (Rule C6: never invent data on official posts).
// One function per file (Rule A1).

function getEditorialsPreviewText() {
  return 'تحت عنوان "الوساطة المشتركة.. وجهود إنهاء الحرب": ظلت قطر وبتوجيهات ومتابعة مباشرة من سمو الأمير تواصل الليل بالنهار والقيام بكل ما يمكن عمله بالتنسيق مع مصر لضمان الوصول إلى اتفاق يحقن دماء الأبرياء في غزة';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getEditorialsPreviewText = getEditorialsPreviewText;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getEditorialsPreviewText;

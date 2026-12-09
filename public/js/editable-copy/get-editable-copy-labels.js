window.QNA = window.QNA || {};

// Interface strings for «حفظ نسخة على جهازك» / «فتح نسخة من جهازك», in the editor's UI language.
// Kept here (not in editor.js I18N) so the feature stays self-contained. One function per file.
window.QNA.getEditableCopyLabels = function getEditableCopyLabels() {
  const lang = (document.documentElement.lang || 'ar') === 'en' ? 'en' : 'ar';
  const ar = {
    boxTitle: 'نسخة قابلة للتعديل على جهازك',
    save: '💾 حفظ نسخة على جهازك',
    open: '📂 فتح نسخة من جهازك',
    saveTitle: 'حفظ ملف قابل للتعديل (المنشور أو الإنفوجرافيك بكل إعداداته وصوره) على جهازك، لفتحه لاحقاً ومتابعة العمل عليه',
    openTitle: 'فتح ملف نسخة محفوظ على جهازك ومتابعة تعديله',
    saving: 'جارٍ تجهيز النسخة…',
    saved: '✓ تم حفظ نسخة قابلة للتعديل على جهازك',
    saveCancelled: 'تم إلغاء الحفظ',
    opening: 'جارٍ فتح النسخة…',
    uploadingImages: 'جارٍ رفع صور النسخة…',
    opened: '✓ تم فتح النسخة من جهازك — يمكنك متابعة التعديل',
    openedUpgraded: '✓ تم فتح النسخة وترقيتها من إصدار أقدم — راجعها قبل التصدير',
    notACopy: 'هذا الملف ليس نسخة من محرر قنا',
    failed: 'تعذر فتح النسخة',
    saveFailed: 'تعذر حفظ النسخة',
    infographicsOff: 'الإنفوجرافيك غير مفعّل حالياً، لذلك لا يمكن فتح هذه النسخة',
    newerTitle: 'نسخة من إصدار أحدث',
    newerBody: 'هذه النسخة حُفظت بإصدار أحدث من المحرر ({copy}) بينما الإصدار الحالي هو {current}. قد لا تظهر بعض الإعدادات الجديدة كما كانت. هل تريد فتحها على أي حال؟',
    openAnyway: 'فتح على أي حال',
    cancel: 'إلغاء',
    imagesMissing: 'تعذر إرفاق {n} من الصور في النسخة'
  };
  const en = {
    boxTitle: 'Editable copy on your device',
    save: '💾 Save a copy on your device',
    open: '📂 Open a copy from your device',
    saveTitle: 'Save an editable file (the post or infographic with all its settings and images) to your device, to reopen later and keep editing',
    openTitle: 'Open a copy saved on your device and keep editing it',
    saving: 'Preparing the copy…',
    saved: '✓ Editable copy saved on your device',
    saveCancelled: 'Save cancelled',
    opening: 'Opening the copy…',
    uploadingImages: 'Uploading the copy\'s images…',
    opened: '✓ Copy opened from your device — you can keep editing',
    openedUpgraded: '✓ Copy opened and upgraded from an older version — review it before exporting',
    notACopy: 'This file is not a QNA editor copy',
    failed: 'Could not open the copy',
    saveFailed: 'Could not save the copy',
    infographicsOff: 'Infographics are currently disabled, so this copy cannot be opened',
    newerTitle: 'Copy from a newer version',
    newerBody: 'This copy was saved with a newer editor version ({copy}); this editor is {current}. Some newer settings may not show as they were. Open it anyway?',
    openAnyway: 'Open anyway',
    cancel: 'Cancel',
    imagesMissing: '{n} image(s) could not be included in the copy'
  };
  return lang === 'en' ? en : ar;
};

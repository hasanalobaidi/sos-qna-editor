// v3.14.157 — templates that show the «👑 الصور الرسمية» portraits box (الأمير، معاليه، وزير الدفاع).
// = the Amir templates (the old Amir box) + the templates whose upper «الصور الرسمية» dropdown
// used to offer معاليه / وزير الدفاع, so no editor loses a portrait they had before.
function isOfficialPortraitsTemplate(templateId) {
  const id = String(templateId || '').trim();
  return ['un-ameer-post', 'un-npt-df2026-amir', 'un-npt-qnd2026-amir', 'amir-post', 'amir-post-grey',
    'un-npt-df2026-news', 'un-npt-qnd2026-news', 'un-news-blue',
    'qnd2026-website-news', 'qnd2026-website-amir', 'website-general', 'website-amir',
    'un-qnd-statement-portrait', 'un-qnd-statement-landscape'].includes(id); // v3.14.160 QND «قوالب الموقع» (Hasan: keep the Amir / PM / defence minister box)
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isOfficialPortraitsTemplate = isOfficialPortraitsTemplate;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = isOfficialPortraitsTemplate;
}
// v3.14.199 (Hasan): QND «تصريح / حوار» (portrait + landscape) get معاليه + وزير الدفاع.

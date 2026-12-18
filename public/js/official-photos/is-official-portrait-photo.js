// v3.14.157 — true for the three official PORTRAITS (الأمير، معاليه، وزير الدفاع).
// Hasan, 2026-12-11: these three live together in the «👑 الصور الرسمية» portraits box, so the
// upper «🖼️ الصور الرسمية» dropdown leaves them out. Matched by name (NFC), so the old uploaded
// copies with the same names are caught too.
function isOfficialPortraitPhoto(name) {
  const n = String(name || '').normalize('NFC').replace(/\.[a-z]+$/i, '').trim();
  return n === 'الامير رسمية'
    || n.startsWith('معالي الشيخ محمد بن عبد الرحمن'.normalize('NFC'))
    || n.startsWith('الشيخ سعود بن عبدالرحمن'.normalize('NFC'));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isOfficialPortraitPhoto = isOfficialPortraitPhoto;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = isOfficialPortraitPhoto;
}

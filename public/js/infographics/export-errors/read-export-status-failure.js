// v3.11.37 — Reads the editor status line (#status). Returns { kind, message } when it shows an export
// failure («فشل التصدير: …» / "Export failed: …") or an archive save failure («⚠️ فشل الحفظ في الأرشيف: …»
// / "Archive save failed: …"), { kind: 'progress', current, total } for "Rendering … i of N", else null.
// One function per file (QNA rule).
function readExportStatusFailure(text) {
  const value = String(text || '').trim();
  if (!value) return null;
  let match = value.match(/^(?:فشل التصدير|Export failed)\s*:?\s*([\s\S]*)$/);
  if (match) return { kind: 'failed', message: match[1].trim() || value };
  match = value.match(/(?:فشل الحفظ في الأرشيف|Archive save failed)\s*:?\s*([\s\S]*)$/);
  if (match) return { kind: 'archive_save_failed', message: match[1].trim() || value };
  match = value.match(/^Rendering\b[^0-9]*(\d+)\s+of\s+(\d+)/i);
  if (match) return { kind: 'progress', current: parseInt(match[1], 10), total: parseInt(match[2], 10) };
  if (/^Rendering\b/i.test(value)) return { kind: 'progress', current: 1, total: 1 };
  return null;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.readExportStatusFailure = readExportStatusFailure;
}
if (typeof module !== 'undefined' && module.exports) module.exports = readExportStatusFailure;

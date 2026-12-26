// v3.13.38 — Hasan 1 Nov 2026 (bug 5): the Admin activity page showed every approval as a plain «png exported»
// line. This names the two kinds of approval; any other entry returns '' so admin.js keeps its usual label.
//   • switched to «معتمد» from the infographics archive (v3.13.12/13: approvalSwitchedFrom + approvedBy)
//   • approved by the Admin from the approval request (✅ Telegram / panel: adminApproval + approvalRequestId)
// Exact markers only, never substrings (AGENTS C6). One function per file (Rule A1).
(function () {
  window.QNA = window.QNA || {};
  window.QNA.describeActivityActionLabel = function describeActivityActionLabel(entry) {
    const e = entry || {};
    if (e.action === 'video_edit') {
      const pageLabel = e.template === 'video-archive' ? 'أرشيف الفيديو' : 'محرر الفيديو';
      const byKind = {
        open: `📂 ${pageLabel} — فتح الصفحة`,
        preview: `👁️ ${pageLabel} — معاينة مقطع`,
        download: `⬇️ ${pageLabel} — تنزيل فيديو MP4`,
        trash: `🗑️ ${pageLabel} — نقل إلى سلة المحذوفات`,
        restore: `↩️ ${pageLabel} — استعادة من المحذوفات`,
        delete: `❌ ${pageLabel} — حذف نهائي`,
        ready: `🆕 ${pageLabel} — مقطع جديد جاهز`,
        save: `💾 ${pageLabel} — حفظ إعدادات`,
        export: `🎬 ${pageLabel} — تصدير يدوي`
      };
      return byKind[e.kind] || `🎬 ${pageLabel} — ${e.label || e.kind || 'نشاط'}`;
    }
    // v3.14.168: «ارشيف الموقع»
    if (e.action === 'website_fixed_added') return '📌 إضافة إلى ثوابت الموقع';
    if (e.action === 'website_fixed_renamed') return '📌 تسمية في ثوابت الموقع';
    if (e.action === 'website_fixed_removed') return '📌 إزالة من ثوابت الموقع';
    if (e.section === 'website' && e.action === 'archive_opened') return '📂 فتح أرشيف الموقع';
    if (e.section === 'website' && e.action === 'archive_item_viewed') return '👁️ عرض منشور من أرشيف الموقع';
    if (e.section === 'website' && e.action === 'archive_item_downloaded') return '⬇️ تنزيل منشور من أرشيف الموقع';
    if (e.action === 'archive_opened') {
      return e.section === 'infographics' ? '📂 فتح أرشيف الإنفوجرافيك' : '📂 فتح أرشيف البوستات';
    }
    if (e.action === 'archive_item_viewed') {
      return e.section === 'infographics' ? '👁️ عرض إنفوجرافيك من الأرشيف' : '👁️ عرض بوست من الأرشيف';
    }
    if (e.action === 'archive_item_downloaded') {
      return e.section === 'infographics' ? '⬇️ تنزيل إنفوجرافيك من الأرشيف' : '⬇️ تنزيل بوست من الأرشيف';
    }
    if (e.action === 'info_edit') {
      return `📊 تعديل إنفوجرافيك${e.label ? ` — ${e.label}` : ''}`;
    }
    if (e.action !== 'png_exported') return '';
    if (e.approvalSwitchedFrom) {
      const from = e.approvalSwitchedFrom === 'training' ? 'غير معتمد / للتدريب' : 'بدون اختيار';
      return `✅ اعتماد من الأرشيف (كان: ${from}) — اعتمده ${e.approvedBy || 'المسؤول'}`;
    }
    if (e.adminApproval === 'approved' && e.approvalRequestId) {
      const via = e.approvedVia === 'telegram' ? ' (من تيليجرام)' : (e.approvedVia === 'panel' ? ' (من لوحة التحكم)' : '');
      return `✅ اعتماد المسؤول — اعتمده المسؤول${via}`;
    }
    return '';
  };
})();

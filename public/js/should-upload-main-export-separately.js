window.QNA = window.QNA || {};

// v3.10.58 — whether the export loop should ALSO upload the main post with uploadExportToServer.
//
// THE BUG (Hasan 2026-10-04: @QNAhtmlEditorBOT "sends 2 copies of each exported post"): for the
// main post, «تصدير / حفظ» uploaded the PNG twice - uploadExportToServer() and then
// saveExportToCloudArchive() - both to /api/archive/upload. Each upload logs 'png_exported', so
// the bot got two export events: the first became the post's photo message, the second found the
// post session already closed and sent a standalone «✅ Post exported» photo with the text.
// (The duplicate check did not catch it: the two uploads carry different metadata fields.)
//
// The cloud archive upload is the complete one (all fields, generated templates, languages, and a
// base64 fallback), so when it is available the main post goes through it ONCE. The old upload is
// used only when the cloud archive module did not load.
window.QNA.shouldUploadMainExportSeparately = function shouldUploadMainExportSeparately() {
  return !(window.QNA.cloudArchive && typeof window.QNA.cloudArchive.saveExport === 'function');
};

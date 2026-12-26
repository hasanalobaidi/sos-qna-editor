// v3.11.74 — Hasan (2026-10-20): ONE «⬆ رفع شعار جديد» button, directly below «➕ إضافة شعار آخر». Every upload ADDS
// one more logo row (a second logo from the list + an uploaded third one = 3 logos) — it never replaces the second
// logo (ministryLogo) or any logo already added. Reuses the existing upload button (file type / 8 MB checks,
// install-builder-logo-upload.js) and the existing cleanup + upload (prepareInfographicSecondLogo). The width guard
// still applies: save() goes through the guarded writeInfographicBuilderExtraLogos.
// Saved value: { src: <cleaned /uploads/ file>, source: 'upload:<file name>' } — never the raw file (a data URL of up
// to 8 MB would travel in the export link and the archive).
function installBuilderAppendLogoUpload(box, add, addRow, save) {
  if (!box || !add || typeof addRow !== 'function' || typeof save !== 'function') { console.warn('[QNA] append-logo controls missing'); return; }
  if (typeof window.QNA?.installBuilderLogoUpload !== 'function') { console.warn('[QNA] logo upload helper missing'); return; }
  const holder = document.createElement('div');
  holder.className = 'infographic-builder-append-logo-upload';
  const select = document.createElement('select'); // private: receives the read file, never shown
  select.addEventListener('change', async () => {
    const option = select.selectedOptions[0];
    const data = select.value;
    if (!data) return;
    const name = String(option?.textContent || '').replace(/^شعار مرفوع:\s*/, '').trim() || 'شعار';
    try {
      const src = await window.QNA.prepareInfographicSecondLogo(data);
      if (!src || /^data:/i.test(src)) { console.warn('[QNA] uploaded logo was not saved'); window.alert('تعذر تجهيز الشعار المرفوع. حاول مرة أخرى.'); return; }
      if (!box.isConnected) { console.warn('[QNA] logo panel redrawn during upload'); return; }
      addRow({ src, source: 'upload:' + name });
      save();
    } catch (error) {
      console.warn('[QNA] append uploaded logo failed', error);
      window.alert('تعذر تجهيز الشعار المرفوع. حاول مرة أخرى.');
    } finally {
      select.replaceChildren();
    }
  });
  window.QNA.installBuilderLogoUpload(holder, select);
  const button = holder.querySelector('.infographic-builder-logo-upload');
  if (button) button.textContent = '⬆ رفع شعار جديد';
  add.after(holder);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installBuilderAppendLogoUpload = installBuilderAppendLogoUpload;
}
if (typeof module !== 'undefined' && module.exports) module.exports = installBuilderAppendLogoUpload;

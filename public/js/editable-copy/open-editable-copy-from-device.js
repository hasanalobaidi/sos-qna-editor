window.QNA = window.QNA || {};

// «فتح نسخة من جهازك»: reads a .qnap/.qnai copy, warns (never refuses) when it comes from a
// newer editor, upgrades copies from older editors, re-uploads its embedded images to this
// server, then reopens it through the SAME loaders the archive uses:
//   post        → loadArchivedPostIntoEditor
//   infographic → loadArchivedInfographicIntoEditor
// `file` is optional — without it the device's file chooser opens. One function per file.
window.QNA.openEditableCopyFromDevice = async function openEditableCopyFromDevice(file) {
  const L = window.QNA.getEditableCopyLabels();
  const say = (msg, kind) => (typeof window.setStatus === 'function' ? window.setStatus(msg, kind) : console.log(msg));
  const chosen = file || await window.QNA.pickEditableCopyFile();
  if (!chosen) return null;
  try {
    say(L.opening);
    const raw = await window.QNA.readEditableCopyFile(chosen);
    const currentVersion = await window.QNA.getCurrentEditorVersion();
    const currentFormat = window.QNA.getEditableCopyFormatVersion();
    const newerEditor = window.QNA.compareEditorVersions(raw.editorVersion, currentVersion) > 0;
    const newerFormat = (Number(raw.formatVersion) || 0) > currentFormat;
    if (newerEditor || newerFormat) {
      const go = await window.QNA.confirmEditableCopyNewerVersion(raw.editorVersion || `format ${raw.formatVersion}`, currentVersion);
      if (!go) { say(L.cancel); return null; }
    }
    const { copy, upgraded } = window.QNA.upgradeEditableCopy(raw);
    const isInfographic = copy.kind === 'infographic' || String(copy.metadata.template || '').startsWith('infographic-');
    if (isInfographic && typeof window.QNA.fetchInfographicsEnabled === 'function'
      && (await window.QNA.fetchInfographicsEnabled()) === false) {
      throw new Error(L.infographicsOff);
    }
    if (copy.assets && Object.keys(copy.assets).length) say(L.uploadingImages);
    const urlMap = await window.QNA.uploadEditableCopyAssets(copy.assets);
    const metadata = window.QNA.replaceEditableCopyUrls(copy.metadata, urlMap);
    metadata.openedFromDeviceCopy = chosen.name || true;

    if (isInfographic) {
      await window.QNA.loadArchivedInfographicIntoEditor(metadata, window.state, window.syncPreview);
    } else {
      window.QNA.loadArchivedPostIntoEditor(
        metadata, window.state,
        window.setPhotoHeight, window.setPicScale, window.setImageY, window.setImageX,
        window.setTextGap, window.setTextSize, window.setHeadlineYOffset, window.setT2Size,
        window.setLogoVariantState, window.applyDateState, window.setHeadlineFromInput, window.syncPreview
      );
      const frame = document.getElementById('previewFrame');
      if (frame && typeof window.QNA.waitForPreviewFrameReady === 'function') {
        window.QNA.waitForPreviewFrameReady(frame, () => window.QNA.applyEditableCopyPostLayout(metadata));
      } else {
        window.QNA.applyEditableCopyPostLayout(metadata);
      }
    }
    say(upgraded ? L.openedUpgraded : L.opened, 'success');
    // The template switch posts its own «Switched to template» status a moment later; say it again.
    setTimeout(() => say(upgraded ? L.openedUpgraded : L.opened, 'success'), 3300);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return { metadata, upgraded, isInfographic };
  } catch (error) {
    console.error('[QNA] Editable copy open failed', error);
    say(`${L.failed}: ${error.message}`, 'error');
    return null;
  }
};

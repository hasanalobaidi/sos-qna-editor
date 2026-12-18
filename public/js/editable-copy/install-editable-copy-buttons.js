window.QNA = window.QNA || {};

// Adds «💾 حفظ نسخة على جهازك» and «📂 فتح نسخة من جهازك» in the archive section, directly
// below «ارشيف الانفوجرافيك» (v3.10.15 — Hasan moved them there from the top bar), and keeps
// (v3.10.16: inside their own box with a title) their labels in the interface language (follows <html lang>). Falls back to the top bar,
// after the export button, only if the archive link is missing.
// A .qnap/.qnai file can also be dropped onto the open button.
// Installed once; does nothing if the top bar is absent. One function per file (QNA rule).
window.QNA.installEditableCopyButtons = function installEditableCopyButtons() {
  if (window.QNA.editableCopyButtonsInstalled) return false;
  const archiveLink = document.getElementById('btnOpenInfographicsArchivePage');
  const anchor = archiveLink || document.getElementById('btnExportMethod1');
  if (!anchor || !anchor.parentNode) return false;
  window.QNA.editableCopyButtonsInstalled = true;

  const group = document.createElement('div');
  group.className = archiveLink ? 'qna-editable-copy-actions is-archive-section' : 'qna-editable-copy-actions';
  group.id = 'editableCopyActions';
  const saveBtn = document.createElement('button');
  saveBtn.type = 'button';
  saveBtn.id = 'btnSaveEditableCopy';
  saveBtn.className = 'btn btn-ghost qna-editable-copy-btn';
  const openBtn = document.createElement('button');
  openBtn.type = 'button';
  openBtn.id = 'btnOpenEditableCopy';
  openBtn.className = 'btn btn-ghost qna-editable-copy-btn';
  const title = document.createElement('div');
  title.className = 'qna-editable-copy-box-title';
  if (archiveLink) group.append(title);
  group.append(saveBtn, openBtn);
  // v3.14.171 (Hasan, 2026-12-12: «put نسخة قابلة للتعديل على جهازك above the date function … so the 4 archives are above
  // each other») — directly above the date box; the old place (below an archive link) only if that box is missing.
  const dateSection = document.getElementById('mainDateSection');
  if (archiveLink && dateSection && dateSection.parentNode) {
    group.classList.add('is-above-date');
    dateSection.insertAdjacentElement('beforebegin', group);
  } else {
    // no date box: after the whole archive section (never between the archive buttons), else after the anchor
    const archiveSection = archiveLink && archiveLink.closest('section');
    (archiveSection || anchor).insertAdjacentElement('afterend', group);
  }

  const relabel = () => {
    const L = window.QNA.getEditableCopyLabels();
    title.textContent = L.boxTitle;
    saveBtn.textContent = L.save;
    saveBtn.title = L.saveTitle;
    openBtn.textContent = L.open;
    openBtn.title = L.openTitle;
  };
  relabel();
  new MutationObserver(relabel).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  const runBusy = async (btn, task) => {
    if (btn.disabled) return;
    btn.disabled = true;
    try { await task(); } finally { btn.disabled = false; }
  };
  saveBtn.addEventListener('click', () => runBusy(saveBtn, () => window.QNA.saveEditableCopyToDevice()));
  openBtn.addEventListener('click', () => runBusy(openBtn, () => window.QNA.openEditableCopyFromDevice()));

  // Drop a .qnap/.qnai file onto «فتح نسخة من جهازك» to open it. Scoped to the button on
  // purpose: a page-wide dragover handler would let a stray image dropped elsewhere open in the
  // tab and lose the post being edited.
  openBtn.addEventListener('dragover', (e) => { e.preventDefault(); openBtn.classList.add('is-drop-target'); });
  openBtn.addEventListener('dragleave', () => openBtn.classList.remove('is-drop-target'));
  openBtn.addEventListener('drop', (e) => {
    e.preventDefault();
    e.stopPropagation();
    openBtn.classList.remove('is-drop-target');
    const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (f) runBusy(openBtn, () => window.QNA.openEditableCopyFromDevice(f));
  });
  return true;
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', window.QNA.installEditableCopyButtons);
} else {
  window.QNA.installEditableCopyButtons();
}

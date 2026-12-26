window.QNA = window.QNA || {};

// Warning shown when a copy was saved by a NEWER editor than the one running (or with a newer
// copy format). The copy is not refused: the editor chooses «فتح على أي حال» or «إلغاء».
// Resolves true to open, false to cancel. One function per file (QNA rule).
window.QNA.confirmEditableCopyNewerVersion = function confirmEditableCopyNewerVersion(copyVersion, currentVersion) {
  const L = window.QNA.getEditableCopyLabels();
  return new Promise((resolve) => {
    const overlay = document.createElement('div');
    overlay.className = 'qna-editable-copy-modal';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.dir = (document.documentElement.lang || 'ar') === 'en' ? 'ltr' : 'rtl';
    const box = document.createElement('div');
    box.className = 'qna-editable-copy-modal-box';
    const title = document.createElement('h3');
    title.textContent = '⚠️ ' + L.newerTitle;
    const body = document.createElement('p');
    body.textContent = L.newerBody
      .replace('{copy}', copyVersion || '?')
      .replace('{current}', currentVersion || '?');
    const actions = document.createElement('div');
    actions.className = 'qna-editable-copy-modal-actions';
    const ok = document.createElement('button');
    ok.type = 'button';
    ok.className = 'btn btn-anabi';
    ok.dataset.editableCopyAction = 'open';
    ok.textContent = L.openAnyway;
    const cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.className = 'btn btn-ghost';
    cancel.dataset.editableCopyAction = 'cancel';
    cancel.textContent = L.cancel;
    actions.append(ok, cancel);
    box.append(title, body, actions);
    overlay.appendChild(box);
    const close = (answer) => { overlay.remove(); resolve(answer); };
    ok.addEventListener('click', () => close(true));
    cancel.addEventListener('click', () => close(false));
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(false); });
    document.body.appendChild(overlay);
    ok.focus();
  });
};

window.QNA = window.QNA || {};

// The Amir post preview, as a floating window that covers the editor.
//
// A modal, not a panel pinned into the page. An editor opens it to READ, decides what they are
// doing, and returns to work - so it takes the whole screen for that moment and then gets out
// of the way completely. A permanent panel would have to live somewhere, and wherever it lived
// it would cover something an editor was using.
//
// RETURNING TO WORK IS THE POINT OF "موافق". It closes the window and puts the cursor back in
// whatever field the editor was typing in when they opened it. Losing your place mid-sentence
// because you glanced at a preview is exactly the friction that stops people using a tool.
//
// The action row is built to be extended: more options are coming, and they belong beside these
// rather than in a second row that has to be designed later.
window.QNA.installAmirPostPreview = function installAmirPostPreview() {
  if (document.getElementById('amirPostPreviewOverlay')) return true;

  const overlay = document.createElement('div');
  overlay.id = 'amirPostPreviewOverlay';
  overlay.dir = 'rtl';
  overlay.hidden = true;
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.innerHTML = `
    <div class="amir-modal" role="document">
      <div class="amir-modal-bar">
        <span class="amir-modal-title">📣 آخر منشور من حساب الأمير</span>
        <button type="button" class="amir-modal-x" id="amirPreviewClose" aria-label="إغلاق">✕</button>
      </div>
      <div class="amir-modal-body" id="amirPostPreviewBody"></div>
      <div class="amir-modal-actions" id="amirPreviewActions">
        <button type="button" id="amirPreviewDesign" class="amir-btn-primary" style="background:#700f2c;border-color:#700f2c">تصميم المنشور في المحرر</button>
        <button type="button" id="amirPreviewOk" class="amir-btn-plain">موافق</button>
        <a id="amirPreviewPost" class="amir-btn-plain" hidden
           target="_blank" rel="noopener noreferrer">فتح المنشور على إكس</a>
        <a id="amirPreviewAccount" class="amir-btn-plain"
           href="https://x.com/TamimBinHamad" target="_blank" rel="noopener noreferrer">فتح حساب الأمير على إكس</a>
        <button type="button" id="amirPreviewRefresh" class="amir-btn-plain">تحديث</button>
      </div>
    </div>`;
  document.body.appendChild(overlay);

  const body = overlay.querySelector('#amirPostPreviewBody');
  let returnFocusTo = null;

  const close = () => {
    overlay.hidden = true;
    document.body.classList.remove('amir-modal-open');
    // Back to the exact field they left. Checked for isConnected because the editor may have
    // rebuilt that part of the page while the window was open.
    if (returnFocusTo && returnFocusTo.isConnected && typeof returnFocusTo.focus === 'function') {
      returnFocusTo.focus();
    }
    returnFocusTo = null;
  };

  const open = (force) => {
    returnFocusTo = document.activeElement;
    overlay.hidden = false;
    // The page behind is frozen while the window is up, so a stray scroll does not move the
    // editor out from under the editor.
    document.body.classList.add('amir-modal-open');
    // The post link is only known once the post has loaded, so the button stays hidden until
    // there is somewhere for it to go - a button that leads nowhere is worse than no button.
    const postLink = overlay.querySelector('#amirPreviewPost');
    const accountLink = overlay.querySelector('#amirPreviewAccount');
    postLink.hidden = true;
    let loadedPostText = '';
    const designBtn = overlay.querySelector('#amirPreviewDesign');
    window.QNA.loadAmirPostPreview(body, { force: Boolean(force) }).then((data) => {
      const post = (data && data.post) || null;
      if (post && post.text) loadedPostText = post.text;
      if (post && post.link) {
        postLink.href = post.link;
        postLink.hidden = false;
      }
      if (post && post.authorHandle) {
        accountLink.href = `https://x.com/${encodeURIComponent(post.authorHandle)}`;
      }
    });
    if (designBtn) {
      designBtn.onclick = () => {
        close();
        if (typeof window.QNA.openAmirXInCurrentEditor === 'function') {
          window.QNA.openAmirXInCurrentEditor(loadedPostText);
        }
      };
    }
    const ok = overlay.querySelector('#amirPreviewOk');
    if (ok) ok.focus();
  };

  overlay.querySelector('#amirPreviewOk').addEventListener('click', close);
  overlay.querySelector('#amirPreviewClose').addEventListener('click', close);
  // A forced refresh is the only path that opens a browser on X, so it stays a deliberate press.
  overlay.querySelector('#amirPreviewRefresh').addEventListener('click', () => open(true));

  // Clicking the darkened area behind the window closes it, as every dialog does - but only the
  // backdrop itself, never a click that happened to start inside the window and drift out.
  overlay.addEventListener('mousedown', (event) => { if (event.target === overlay) close(); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !overlay.hidden) close();
  });

  window.QNA.openAmirPostPreview = open;
  window.QNA.closeAmirPostPreview = close;
  return true;
};

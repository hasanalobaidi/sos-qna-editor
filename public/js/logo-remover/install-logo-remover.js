// «✨ تحرير الصورة AI» — fills #logoRemoverSection in the right panel of the post editor (docs/LOGO-REMOVER.md): photos only.
// The photos come from the upper «الصورة» box (addPostUploadToAiBox; no upload box here since v3.14.241, Hasan) → list + Gemini Helium chat.
// The post texts have their own box in the left panel: public/js/ai-text-editor/install-ai-text-editor.js.
function installLogoRemover() {
  const section = document.getElementById('logoRemoverSection');
  if (!section) { console.warn('[QNA] logo remover section missing'); return; }
  const QNA = window.QNA;
  const text = QNA.getLogoRemoverText;
  const maxItems = 20;
  const newFree = () => ({ free: true, name: '', messages: [], patches: [], area: null, status: 'ready', busy: false });
  const state = { items: [], selectedId: '', working: false, free: newFree() }; // free = the chat while no photo is open
  section.innerHTML = '<div class="logo-remover__title" id="logoRemoverHead"><span data-text="title"></span><button type="button" class="logo-remover__btn logo-remover__toggle" id="logoRemoverToggle"></button></div>'
    + '<div class="logo-remover__alert" id="logoRemoverAlert" role="alert" hidden></div>'
    + '<div class="logo-remover__hint" id="logoRemoverFromAbove" data-text="photosFromAbove"></div>'
    + '<button type="button" class="logo-remover__btn logo-remover__btn--wide" id="logoRemoverTakePost" data-text="takePostPhoto" hidden></button>'
    + '<button type="button" class="logo-remover__btn logo-remover__btn--main logo-remover__btn--wide" id="logoRemoverCleanAll" hidden></button>'
    + '<div class="logo-remover__list" id="logoRemoverList"></div>'
    + '<div class="logo-remover__row" id="logoRemoverAll" hidden><button type="button" class="logo-remover__btn logo-remover__btn--main logo-remover__btn--wide" id="logoRemoverSendUp"></button><small class="logo-remover__hint" id="logoRemoverSendUpHint" data-text="sendUpHint"></small><button type="button" class="logo-remover__btn" id="logoRemoverDownloadAll"></button>'
    + '<button type="button" class="logo-remover__btn" id="logoRemoverClear" data-text="clear"></button></div>'
    + '<div class="logo-remover__chat" id="logoRemoverChat"><div class="logo-remover__chat-title"><span data-text="chatTitle"></span><small id="logoRemoverChatFor" dir="auto"></small></div>'
    + '<div class="logo-remover__log" id="logoRemoverLog" aria-live="polite"></div><div class="logo-remover__marked" id="logoRemoverMarked" hidden></div>'
    + '<div class="logo-remover__write"><textarea id="logoRemoverText" rows="2" maxlength="6000" dir="auto"></textarea>'
    + '<button type="button" class="logo-remover__btn logo-remover__btn--main" id="logoRemoverSend" data-text="send"></button></div></div>';
  const $ = (id) => section.querySelector(`#${id}`);
  const box = $('logoRemoverText');
  const selected = () => state.items.find((item) => item.id === state.selectedId) || null;

  let minimized = true; // only the title until the editor opens it
  const refresh = () => {
    section.querySelectorAll('[data-text]').forEach((node) => { node.textContent = text(node.dataset.text); });
    QNA.setLogoRemoverMinimized(section, minimized);
    QNA.renderLogoRemoverList($('logoRemoverList'), state.items, state.selectedId, actions);
    const edited = state.items.filter((item) => item.patches.length && !item.busy);
    $('logoRemoverAll').hidden = !state.items.length;
    $('logoRemoverFromAbove').hidden = Boolean(state.items.length);
    refreshTakePost();
    const toClean = QNA.listPhotosForLogoRemoval(state.items).length;
    $('logoRemoverCleanAll').hidden = toClean < 2; // one photo has its own button
    $('logoRemoverCleanAll').textContent = text('cleanAll', { n: toClean });
    $('logoRemoverCleanAll').disabled = Boolean(state.sending);
    const approved = state.items.filter(QNA.isLogoRemoverItemApproved);
    $('logoRemoverSendUp').textContent = text('sendUp', { n: approved.length });
    $('logoRemoverSendUp').title = QNA.doesPostTakePhotos() ? '' : text('noPhotoPlace');
    $('logoRemoverSendUp').disabled = !QNA.doesPostTakePhotos() || !approved.length || Boolean(state.sending) || state.items.some((item) => item.busy || item.status === 'waiting');
    $('logoRemoverDownloadAll').hidden = edited.length < 2;
    $('logoRemoverDownloadAll').textContent = text('downloadAll', { n: edited.length });
    $('logoRemoverClear').disabled = Boolean(state.sending) || state.free.busy || state.items.some((item) => item.busy);
    const item = selected() || state.free;
    $('logoRemoverChatFor').textContent = item.free ? '' : text('chatFor', { name: item.name });
    const lines = item.messages.length ? item.messages.slice() : [{ role: 'hint', text: text(item.free ? 'chatEmptyFree' : 'chatEmpty') }];
    if (item.thinking) lines.push({ role: 'hint', text: text('thinking') });
    if (item.checkingPost) lines.push({ role: 'hint', text: text(item.checkingPost) });
    if (item.status === 'generating') lines.push({ role: 'hint', text: text('generating') });
    $('logoRemoverLog').replaceChildren(...lines.map((line) => QNA.renderLogoRemoverChatLine(line)));
    $('logoRemoverLog').scrollTop = $('logoRemoverLog').scrollHeight;
    $('logoRemoverMarked').hidden = !item.area;
    $('logoRemoverMarked').textContent = text('marked');
    box.placeholder = text('chatPlaceholder');
    box.dir = box.value.trim() ? 'auto' : (document.documentElement.dir || 'rtl');
    $('logoRemoverSend').disabled = item.busy || item.status === 'waiting' || !box.value.trim();
  };
  const refreshTakePost = () => { // the post has a photo that was not uploaded just now (an opened post, or the list was cleared)
    $('logoRemoverTakePost').hidden = Boolean(state.items.length) || !QNA.doesPostTakePhotos() || !hasPostPhoto();
    $('logoRemoverTakePost').disabled = state.taking === state.free || state.free.busy;
  };
  const alertUser = (message) => { $('logoRemoverAlert').textContent = message; $('logoRemoverAlert').hidden = !message; };
  const work = async () => { // one photo at a time
    if (state.working) return;
    state.working = true;
    try {
      for (let item = state.items.find((one) => one.status === 'waiting'); item; item = state.items.find((one) => one.status === 'waiting')) {
        await QNA.processLogoRemoverItem(item, refresh);
        if (item.status === 'waiting') break; // it never started: do not loop on it
      }
    } catch (error) {
      console.warn('[QNA] logo-remover queue stopped', error);
      alertUser(text('failed', { error: error.message }));
    } finally { state.working = false; }
  };
  const log = (event, item, more) => QNA.logLogoRemoverActivity(event, item, more);
  const guarded = (job) => async (item) => {
    try { await job(item); } catch (error) { console.warn('[QNA] logo-remover action failed', error); alertUser(text('failed', { error: error.message })); }
  };
  const actions = {
    select: (item) => { if (state.selectedId !== item.id) { state.selectedId = item.id; refresh(); } },
    approve: (item, yes) => { item.approved = { yes, status: item.status, patch: item.patches.slice(-1)[0] }; log(yes ? 'approved' : 'unapproved', item); refresh(); },
    open: (item, side) => {
      state.selectedId = item.id;
      refresh();
      QNA.openLogoRemoverViewer(item, {
        refresh,
        insert: actions.insert,
        removeMarked: async (one) => {
          if (one.busy || !one.area) return;
          const setStatus = (status, values) => { one.status = status; one.statusValues = values || null; refresh(); };
          one.busy = true;
          try {
            const result = await QNA.applyLogoRemoverEdit(one, { box: one.area, mode: 'logo' }, setStatus);
            one.area = null;
            if (result.ok === false) setStatus('review', { note: result.note });
            else setStatus(result.ok === null ? 'unchecked' : 'done');
          } catch (error) { setStatus('failed', { error: error.message }); } finally { QNA.logLogoRemoverResult(one); one.busy = false; refresh(); }
        }
      }, { first: side === 'before' });
    },
    insert: guarded(async (item) => {
      if (!QNA.doesPostTakePhotos()) throw new Error(text('noPhotoPlace'));
      if (typeof window.uploadFiles !== 'function') throw new Error('uploadFiles missing');
      const own = state.items.find((one) => one.id === item.id) || item; // item may be an older version from the full screen
      await QNA.logLogoRemoverSent([item], async () => {
        const placed = await QNA.replacePostPhotos([item], () => own.removed);
        if (placed !== null) return own.removed ? false : placed;
        const file = await QNA.exportLogoRemoverFile(item);
        file.fromAiBox = true;
        const before = window.state.imageUrl;
        await window.uploadFiles([file], { source: 'logoRemover' });
        QNA.linkPostPhotos([item], before);
        return undefined;
      });
      own.postUrl = item.postUrl;
      own.postEdited = item.postEdited;
      refresh();
    }),
    download: guarded(async (item) => { await QNA.downloadLogoRemoverItem(item); log('downloaded', item); }),
    undo: (item) => { QNA.undoLogoRemoverPatch(item); item.status = item.patches.length ? 'edited' : (item.generated ? 'generated' : 'original'); item.statusValues = null; log('undo', item); refresh(); },
    retry: (item) => { log('retry', item); QNA.undoLogoRemoverPatch(item, true); item.status = 'waiting'; refresh(); work(); },
    fit: (item) => { state.selectedId = item.id; refresh(); send(text('extendAsk')); },
    remove: (item, quiet) => {
      if (quiet !== true) log('removed', item);
      item.removed = true;
      state.items = state.items.filter((one) => one !== item);
      if (item.image.close && !item.busy) item.image.close(); // a running job may still read it
      if (state.selectedId === item.id) state.selectedId = state.items.length ? state.items[0].id : '';
      refresh();
    }
  };
  const postPhotoItem = () => { // the photo of the post, when it is already in the list
    const url = hasPostPhoto() ? window.state.imageUrl : '';
    return (url && state.items.find((item) => item.postUrl === url && !item.busy && item.status !== 'waiting')) || null;
  };
  const hasPostPhoto = () => typeof window.state !== 'undefined' && Boolean(window.state && window.state.imageUrl);
  const send = (words) => {
    const item = selected() || state.free;
    const message = typeof words === 'string' ? words : box.value.trim();
    if (!item || item.busy || item.status === 'waiting' || !message) return;
    if (typeof words !== 'string') box.value = '';
    QNA.sendLogoRemoverChat(item, message, refresh, {
      scope: 'photo',
      hasPostPhoto,
      postPhotoItem,
      full: () => (state.items.length >= maxItems ? text('tooMany', { n: maxItems }) : ''),
      add: (made) => { // newest image on top, open for the next request
        if (!state.items.includes(made)) state.items.unshift(made);
        state.selectedId = made.id;
        refresh();
      }
    });
  };

  $('logoRemoverHead').addEventListener('click', () => { minimized = !minimized; QNA.setLogoRemoverMinimized(section, minimized); }); // the button and the whole title line
  box.addEventListener('input', refresh);
  $('logoRemoverTakePost').addEventListener('click', async () => {
    const { free } = state;
    alertUser('');
    state.taking = free;
    refresh();
    try {
      const taken = await QNA.takePostPhotoItem();
      if (free.removed || state.items.length) { if (taken && taken.image.close) taken.image.close(); return; } // a new post, or a photo came from above meanwhile
      if (!taken) { alertUser(text('noPostPhoto')); return; }
      state.items.push(taken);
      if (!free.busy) state.selectedId = taken.id; // never take a running chat away
    } catch (error) {
      console.warn('[QNA] photo of the post not opened', error);
      if (!free.removed) alertUser(text('failed', { error: error.message }));
    } finally { if (state.taking === free) state.taking = null; refresh(); }
  });
  section.addEventListener('pointerenter', () => { // photos of the post may have been changed or deleted above
    refreshTakePost();
    const stale = state.items.some((item) => {
      const insert = section.querySelector(`[data-item-id="${item.id}"] .logo-remover__row [data-action="insert"]`);
      return insert && !item.busy && item.status !== 'waiting' && insert.disabled !== (!QNA.doesPostTakePhotos() || QNA.isPhotoAlreadyInPost(item));
    });
    if (stale) QNA.renderLogoRemoverList($('logoRemoverList'), state.items, state.selectedId, actions); // only the cards: the chat stays where it was scrolled
  });
  box.addEventListener('keydown', (event) => { if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) { event.preventDefault(); send(); } });
  $('logoRemoverSend').addEventListener('click', () => send());
  $('logoRemoverSendUp').addEventListener('click', guarded(async () => {
    alertUser('');
    if (!QNA.doesPostTakePhotos()) throw new Error(text('noPhotoPlace'));
    state.sending = true;
    refresh();
    try {
      const items = state.items.filter(QNA.isLogoRemoverItemApproved);
      const sent = await QNA.logLogoRemoverSent(items, async () => {
        const places = items.map((item) => item.postUrl);
        await QNA.sendApprovedLogoRemoverItems(items, () => items.some((item) => item.removed));
        if (items.some((item) => item.removed)) return false;
        return items.filter((item, index) => item.postUrl !== places[index]).length || undefined; // new address = arrived; none → the log looks at the post itself
      });
      if (!sent) return;
      const top = document.getElementById('dropZone');
      if (top) top.scrollIntoView({ block: 'center', behavior: 'smooth' }); // show where they went
    } finally { state.sending = false; refresh(); }
  }));
  $('logoRemoverCleanAll').addEventListener('click', () => { // one click for all: the queue cleans them one after the other
    QNA.listPhotosForLogoRemoval(state.items).forEach((item) => { log('retry', item); item.status = 'waiting'; item.statusValues = null; });
    refresh();
    work();
  });
  $('logoRemoverDownloadAll').addEventListener('click', async () => {
    for (const item of state.items.filter((one) => one.patches.length && !one.busy)) {
      await actions.download(item);
      await new Promise((resolve) => setTimeout(resolve, 400)); // browsers drop downloads started in the same moment
    }
  });
  const clearAll = () => {
    document.querySelectorAll('.logo-remover-viewer').forEach((viewer) => viewer.closeViewer && viewer.closeViewer());
    state.items.slice().forEach((item) => actions.remove(item, true)); // one new post, not one line per photo
    state.free.removed = true;
    state.free = newFree();
    box.value = '';
    alertUser('');
    refresh();
  };
  $('logoRemoverClear').addEventListener('click', clearAll);
  // every photo uploaded in the upper «الصورة» box also stands here, ready for an edit (Hasan, 2026-12-23). One after the other keeps the order.
  let uploads = Promise.resolve();
  QNA.addPostUploadToAiBox = (file, url, first) => {
    const { free } = state;
    uploads = uploads.then(async () => {
      if (free.removed) return; // a new post was started meanwhile
      const now = selected();
      const mayOpen = first && !box.value.trim() && !(now || state.free).busy && (now || !state.free.messages.length); // never take a running chat away
      if (state.items.length >= maxItems) { alertUser(text('tooMany', { n: maxItems })); return; }
      const item = await QNA.createPostUploadItem(file, url);
      if (free.removed) { if (item.image.close) item.image.close(); return; }
      state.items.push(item);
      if (mayOpen) state.selectedId = item.id;
      refresh();
    }).catch((error) => { console.warn('[QNA] uploaded photo not shown in the AI box', error); });
    return uploads;
  };
  let took = QNA.doesPostTakePhotos();
  QNA.syncLogoRemoverTemplate = () => { if (took !== QNA.doesPostTakePhotos()) { took = !took; refresh(); } }; // the buttons follow the template
  QNA.resetLogoRemover = clearAll; // «تفريغ الحقول / منشور جديد» (editor.js): photos + chat start empty with every new post
  new MutationObserver(refresh).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  refresh();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installLogoRemover = installLogoRemover;
}
if (typeof module !== 'undefined' && module.exports) module.exports = installLogoRemover;

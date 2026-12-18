window.QNA = window.QNA || {};

// v3.11.86 — Admin box «🖼️ الصور الرسمية»: manage the photos editors pick from «الصور الرسمية».
//
// Add (file + name), rename, replace the picture, delete, and restore what was deleted. Each card
// shows the size and whether the photo fits WHOLE in the Amir template frame (1002 px wide, at most
// 900 px tall — the v3.11.85 rule), so a photo that will be cropped is visible before it is used.
//
// Names are written with textContent only: a file name is user input.
// Storage rules come from the server (picture library): uploads live on the persistent disk; a
// photo that ships with the editor is hidden, not deleted, and can be restored.
window.QNA.renderAdminOfficialPhotosPanel = async function renderAdminOfficialPhotosPanel(container) {
  if (!container) { console.warn('[QNA] official photos admin container missing'); return; }
  const api = window.QNA.callAdminOfficialPhotosApi;
  const readFile = window.QNA.readOfficialPhotoFile;
  if (typeof api !== 'function' || typeof readFile !== 'function') {
    console.warn('[QNA] official photos admin helpers missing');
    return;
  }

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const FRAME_W = 1002;
  const FRAME_MAX_H = 900;
  const fitText = (w, h) => {
    if (!w || !h) return { text: '', bad: false };
    const frameH = Math.round(FRAME_W * h / w);
    if (frameH > FRAME_MAX_H) return { text: `⚠️ طويلة: يُقص جزء منها في قالب الأمير (الارتفاع ${frameH} بكسل والحد ${FRAME_MAX_H})`, bad: true };
    return { text: '✅ تظهر كاملة في قالب الأمير', bad: false };
  };

  container.innerHTML = '';
  const panel = el('div', 'amir-watch-panel official-photos-admin');
  panel.dir = 'rtl';
  panel.appendChild(el('h3', '', '🖼️ الصور الرسمية'));
  const note = el('div', 'amir-note official-photos-admin__note');
  note.textContent = 'الصور التي يختارها المحررون من «الصور الرسمية» في قوالب المنشورات. '
    + 'الإضافة والتعديل يظهران فوراً لمن يفتح المحرر بعد ذلك (الصفحات المفتوحة تحتاج تحديث الصفحة). '
    + 'الصور المرفوعة من هنا تُحفظ على قرص الخادم وتبقى بعد التحديثات؛ الصور المرفقة مع المحرر لا تُحذف نهائياً بل تُخفى ويمكن استعادتها.';
  panel.appendChild(note);

  const status = el('div', 'official-photos-admin__status');
  status.setAttribute('role', 'status');
  const setStatus = (text, kind) => {
    status.textContent = text || '';
    status.dataset.kind = kind || '';
  };

  // ---- add form ----
  const add = el('div', 'official-photos-admin__add');
  add.appendChild(el('div', 'official-photos-admin__add-title', '➕ إضافة صورة رسمية'));
  const addRow = el('div', 'official-photos-admin__add-row');
  const fileInput = el('input');
  fileInput.type = 'file';
  fileInput.accept = 'image/png,image/jpeg,image/webp';
  fileInput.id = 'officialPhotosAdminFile';
  const nameInput = el('input');
  nameInput.type = 'text';
  nameInput.id = 'officialPhotosAdminName';
  nameInput.placeholder = 'اسم الصورة كما يظهر للمحررين';
  nameInput.maxLength = 80;
  const addButton = el('button', 'official-photos-admin__btn is-primary', 'إضافة');
  addButton.type = 'button';
  addButton.id = 'officialPhotosAdminAdd';
  addButton.disabled = true;
  addRow.append(fileInput, nameInput, addButton);
  const addPreview = el('div', 'official-photos-admin__add-preview');
  add.append(addRow, addPreview);
  panel.appendChild(add);
  panel.appendChild(status);

  const grid = el('div', 'official-photos-admin__grid');
  grid.id = 'officialPhotosAdminGrid';
  panel.appendChild(grid);
  const hiddenBox = el('div', 'official-photos-admin__hidden');
  hiddenBox.id = 'officialPhotosAdminHidden';
  panel.appendChild(hiddenBox);
  container.appendChild(panel);

  let pending = null;
  let busy = false;
  const run = async (label, action, payload) => {
    if (busy) return null;
    busy = true;
    setStatus(label, 'busy');
    const result = await api(action, payload);
    busy = false;
    if (!result.ok) { setStatus('⚠️ ' + result.error, 'error'); return null; }
    draw(result);
    return result;
  };

  const drawCard = (photo) => {
    const card = el('div', 'official-photos-admin__card');
    card.dataset.file = photo.file;
    const thumbLink = el('a', 'official-photos-admin__thumb');
    thumbLink.href = photo.url;
    thumbLink.target = '_blank';
    thumbLink.rel = 'noopener';
    const img = el('img');
    img.alt = photo.name;
    img.src = photo.url;
    thumbLink.appendChild(img);
    card.appendChild(thumbLink);

    const name = el('div', 'official-photos-admin__name', photo.name);
    card.appendChild(name);
    const meta = el('div', 'official-photos-admin__meta');
    const source = el('span', 'official-photos-admin__source',
      photo.source === 'upload' ? 'مرفوعة من لوحة التحكم' : 'مرفقة مع المحرر');
    source.dataset.source = photo.source;
    const size = el('span', 'official-photos-admin__size', '…');
    size.dir = 'ltr';
    meta.append(source, size);
    card.appendChild(meta);
    const fit = el('div', 'official-photos-admin__fit');
    card.appendChild(fit);
    img.addEventListener('load', () => {
      size.textContent = `${img.naturalWidth}×${img.naturalHeight}`;
      const f = fitText(img.naturalWidth, img.naturalHeight);
      fit.textContent = f.text;
      fit.dataset.bad = f.bad ? '1' : '';
    });
    img.addEventListener('error', () => { size.textContent = 'تعذّر عرض الصورة'; });

    const actions = el('div', 'official-photos-admin__actions');
    const renameBtn = el('button', 'official-photos-admin__btn', '✏️ إعادة تسمية');
    renameBtn.type = 'button';
    renameBtn.dataset.act = 'rename';
    const replaceBtn = el('button', 'official-photos-admin__btn', '🔁 استبدال الصورة');
    replaceBtn.type = 'button';
    replaceBtn.dataset.act = 'replace';
    const removeBtn = el('button', 'official-photos-admin__btn is-danger', '🗑️ حذف');
    removeBtn.type = 'button';
    removeBtn.dataset.act = 'remove';
    const replaceInput = el('input');
    replaceInput.type = 'file';
    replaceInput.accept = 'image/png,image/jpeg,image/webp';
    replaceInput.hidden = true;
    actions.append(renameBtn, replaceBtn, removeBtn, replaceInput);
    card.appendChild(actions);

    renameBtn.addEventListener('click', () => {
      if (card.querySelector('.official-photos-admin__rename')) return;
      const box = el('div', 'official-photos-admin__rename');
      const input = el('input');
      input.type = 'text';
      input.maxLength = 80;
      input.value = photo.name;
      const save = el('button', 'official-photos-admin__btn is-primary', 'حفظ');
      save.type = 'button';
      const cancel = el('button', 'official-photos-admin__btn', 'إلغاء');
      cancel.type = 'button';
      box.append(input, save, cancel);
      name.after(box);
      input.focus();
      input.select();
      cancel.addEventListener('click', () => box.remove());
      const commit = async () => {
        const value = input.value.trim();
        if (!value || value === photo.name) { box.remove(); return; }
        const done = await run('جارٍ إعادة التسمية…', 'rename', { file: photo.file, name: value });
        if (done) setStatus(`✅ أصبح اسمها «${value}»`, 'ok');
      };
      save.addEventListener('click', commit);
      input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') commit();
        if (event.key === 'Escape') box.remove();
      });
    });

    replaceBtn.addEventListener('click', () => replaceInput.click());
    replaceInput.addEventListener('change', async () => {
      const read = await readFile(replaceInput.files && replaceInput.files[0]);
      replaceInput.value = '';
      if (!read.ok) { setStatus('⚠️ ' + read.error, 'error'); return; }
      if (!window.confirm(`استبدال صورة «${photo.name}» بالصورة الجديدة (${read.width}×${read.height})؟ يبقى الاسم كما هو.`)) return;
      const done = await run('جارٍ الاستبدال…', 'replace', { file: photo.file, dataUrl: read.dataUrl });
      if (done) setStatus(`✅ تم استبدال صورة «${photo.name}»`, 'ok');
    });

    removeBtn.addEventListener('click', async () => {
      const message = photo.source === 'upload'
        ? `حذف «${photo.name}» نهائياً؟ لن يمكن استعادتها.`
        : `إخفاء «${photo.name}» من قائمة المحررين؟ يمكن استعادتها لاحقاً من «الصور المحذوفة».`;
      if (!window.confirm(message)) return;
      const done = await run('جارٍ الحذف…', 'remove', { file: photo.file });
      if (done) setStatus(`✅ حُذفت «${photo.name}» من قائمة المحررين`, 'ok');
    });
    return card;
  };

  function draw(data) {
    const photos = Array.isArray(data.photos) ? data.photos : [];
    const hidden = Array.isArray(data.hidden) ? data.hidden : [];
    grid.innerHTML = '';
    if (!photos.length) grid.appendChild(el('div', 'official-photos-admin__empty', 'لا توجد صور رسمية — أضف صورة من الأعلى.'));
    photos.forEach((photo) => grid.appendChild(drawCard(photo)));

    hiddenBox.innerHTML = '';
    if (hidden.length) {
      hiddenBox.appendChild(el('div', 'official-photos-admin__hidden-title', `↩️ صور محذوفة يمكن استعادتها (${hidden.length})`));
      hidden.forEach((item) => {
        const row = el('div', 'official-photos-admin__hidden-row');
        row.dataset.file = item.file;
        const img = el('img');
        img.alt = item.name;
        img.src = item.url;
        const label = el('span', '', item.name);
        const restore = el('button', 'official-photos-admin__btn', '↩️ استعادة');
        restore.type = 'button';
        restore.addEventListener('click', async () => {
          const done = await run('جارٍ الاستعادة…', 'restore', { file: item.file });
          if (done) setStatus(`✅ عادت «${item.name}» إلى قائمة المحررين`, 'ok');
        });
        row.append(img, label, restore);
        hiddenBox.appendChild(row);
      });
    }
    if (status.dataset.kind === 'busy' || status.dataset.kind === 'loading') setStatus(`${photos.length} صورة رسمية`, '');
  }

  fileInput.addEventListener('change', async () => {
    pending = null;
    addButton.disabled = true;
    addPreview.textContent = '';
    const read = await readFile(fileInput.files && fileInput.files[0]);
    if (!read.ok) { setStatus('⚠️ ' + read.error, 'error'); return; }
    pending = read;
    if (!nameInput.value.trim()) nameInput.value = read.baseName;
    const f = fitText(read.width, read.height);
    const img = el('img');
    img.src = read.dataUrl;
    img.alt = '';
    const info = el('span', '', `${read.width}×${read.height}`);
    info.dir = 'ltr';
    const fit = el('span', 'official-photos-admin__fit', f.text);
    fit.dataset.bad = f.bad ? '1' : '';
    addPreview.append(img, info, fit);
    if (read.width < 1000) addPreview.appendChild(el('span', 'official-photos-admin__warn', '⚠️ دقة منخفضة (أقل من 1000 بكسل عرضاً)'));
    addButton.disabled = false;
    setStatus('', '');
  });

  addButton.addEventListener('click', async () => {
    if (!pending) return;
    const value = nameInput.value.trim();
    if (!value) { setStatus('⚠️ اكتب اسم الصورة.', 'error'); nameInput.focus(); return; }
    const done = await run('جارٍ الرفع…', 'upload', { name: value, dataUrl: pending.dataUrl });
    if (!done) return;
    setStatus(`✅ أُضيفت «${value}» إلى الصور الرسمية`, 'ok');
    pending = null;
    fileInput.value = '';
    nameInput.value = '';
    addPreview.textContent = '';
    addButton.disabled = true;
  });

  setStatus('جارٍ التحميل…', 'loading');
  const first = await api('list');
  if (!first.ok) { setStatus('⚠️ ' + first.error, 'error'); return; }
  draw(first);
};

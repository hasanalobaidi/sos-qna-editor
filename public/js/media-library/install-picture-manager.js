// Wires the picture manager: choose a library, look, upload, delete — from any device.
//
// Upload sends a data URL in the same JSON request as everything else on this page: one code
// path, no multipart handling, and the same shape the post archive already uses for images.
//
// The NAME is what the editor will read in the picker, because these libraries have always used
// the filename as the label. It is seeded from the chosen file's name so the common case is one
// click, and it is editable because a file called `IMG_2931.jpg` is not a minister.
window.QNA = window.QNA || {};
window.QNA.installPictureManager = function installPictureManager() {
  const el = id => document.getElementById(id);
  const grid = el('pictureManager');
  const status = el('managerStatus');
  const librarySelect = el('managerLibrary');
  const groupInput = el('uploadGroup');
  const nameInput = el('uploadName');
  const fileInput = el('uploadFile');

  const call = async (payload) => {
    const res = await fetch('/api/media-library', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ library: librarySelect.value, ...payload })
    });
    const raw = await res.text();
    try { return JSON.parse(raw); } catch { return { ok: false, error: raw || `HTTP ${res.status}` }; }
  };

  const draw = (groups) => {
    window.QNA.renderPictureManager(grid, groups, async (picture) => {
      const label = picture.source === 'upload'
        ? `حذف "${picture.name}" نهائياً؟`
        : `إخفاء "${picture.name}" من قائمة المحررين؟ تُحذف نهائياً عند النشر من الماك.`;
      if (!window.confirm(label)) return;
      const result = await call({ action: 'remove-picture', file: picture.file });
      if (!result.ok) { status.textContent = result.error; return; }
      status.textContent = result.action === 'deleted' ? 'تم الحذف.' : (result.note || 'تم الإخفاء.');
      draw(result.groups);
      if (result.action === 'hidden') load();          // the hidden list has to grow with it
      // The country list follows the pictures, so a country emptied by a delete stops being
      // offered as a destination.
      fillGroups(result.groups);
    });
  };

  const fillGroups = (groups) => {
    const list = el('groupOptions');
    list.textContent = '';
    for (const name of Object.keys(groups)) {
      const option = document.createElement('option');
      option.value = name;
      list.appendChild(option);
    }
  };

  const drawHidden = (hidden) => {
    const box = el('hiddenPictures');
    box.textContent = '';
    box.hidden = !hidden || !hidden.length;
    if (box.hidden) return;

    const title = document.createElement('h3');
    title.textContent = `صور مخفية (${hidden.length}) — تُحذف نهائياً عند التثبيت في المستودع`;
    box.appendChild(title);

    for (const file of hidden) {
      const row = document.createElement('div');
      row.className = 'hidden-row';
      const label = document.createElement('span');
      label.textContent = file;
      const restore = document.createElement('button');
      restore.type = 'button';
      restore.textContent = '↩︎ إظهار';
      restore.addEventListener('click', async () => {
        const result = await call({ action: 'restore-picture', file });
        if (!result.ok) { status.textContent = result.error; return; }
        status.textContent = 'تمت الإعادة — الصورة ظاهرة للمحررين مرة أخرى.';
        draw(result.groups); fillGroups(result.groups); drawHidden(result.hidden);
      });
      row.append(label, restore);
      box.appendChild(row);
    }
  };

  const load = async () => {
    status.textContent = 'جارٍ التحميل…';
    const result = await call({ action: 'pictures' });
    if (!result.ok) { status.textContent = result.error; return; }
    draw(result.groups);
    fillGroups(result.groups);
    drawHidden(result.hidden);
    status.textContent = '';
  };

  fileInput.addEventListener('change', () => {
    const file = fileInput.files && fileInput.files[0];
    // Seeded, never forced: the file's own name is usually the person's name already.
    if (file && !nameInput.value) nameInput.value = file.name.replace(/\.[^.]+$/, '');
  });

  el('btnUpload').addEventListener('click', async () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file) { status.textContent = 'اختر ملف صورة أولاً.'; return; }
    if (!groupInput.value.trim()) { status.textContent = 'اكتب اسم الدولة أو التصنيف.'; return; }

    status.textContent = 'جارٍ الرفع…';
    const dataUrl = await new Promise(resolve => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.readAsDataURL(file);
    });
    const result = await call({ action: 'upload', group: groupInput.value.trim(),
                                name: nameInput.value.trim() || file.name.replace(/\.[^.]+$/, ''),
                                dataUrl });
    if (!result.ok) { status.textContent = result.error; return; }
    status.textContent = `تم الرفع: ${result.file} — ظاهرة للمحررين الآن.`;
    fileInput.value = '';
    nameInput.value = '';
    draw(result.groups);
    fillGroups(result.groups);
  });

  el('btnPromote').addEventListener('click', async () => {
    if (!window.confirm('نسخ الصور المرفوعة إلى مجلد الصور على الماك، وحذف الصور المخفية منه؟\n\n'
      + 'بعدها اضغط «نشر إلى المستقر» لتثبيتها في المستودع.')) return;
    status.textContent = 'جارٍ النقل…';
    const result = await call({ action: 'promote' });
    if (!result.ok) { status.textContent = result.error; return; }
    status.textContent = `تم النقل إلى مجلد الماك: ${result.moved.length} صورة مرفوعة، `
                       + `وحُذفت ${result.removed.length} صورة مخفية. `
                       + 'الخطوة التالية: «نشر إلى المستقر» بالأسفل.';
    draw(result.groups);
  });

  librarySelect.addEventListener('change', load);
  load();
};

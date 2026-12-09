window.QNA = window.QNA || {};

window.QNA.deviceArchive = (() => {
  const DB_NAME = 'qna-editor-device-archive';
  const DB_VERSION = 1;
  const STORE = 'posts';
  let previewUrls = [];
  let editableSourceUrl = '';

  function openDb() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        const store = db.createObjectStore(STORE, { keyPath: 'id' });
        store.createIndex('createdAt', 'createdAt');
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async function withStore(mode, operation) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, mode);
      const store = tx.objectStore(STORE);
      let result;
      try { result = operation(store); } catch (error) { reject(error); return; }
      tx.oncomplete = () => { db.close(); resolve(result && result.result); };
      tx.onerror = () => { db.close(); reject(tx.error); };
      tx.onabort = () => { db.close(); reject(tx.error || new Error('Archive transaction aborted')); };
    });
  }

  async function fetchBlob(url) {
    if (!url) return null;
    try {
      const response = await fetch(url);
      if (!response.ok) return null;
      return await response.blob();
    } catch (_) {
      return null;
    }
  }

  function buildMetadata(item, state) {
    return {
      template: item.template || state.template,
      section: item.section || '',
      headline: item.headline !== undefined ? item.headline : state.headline,
      date: state.date,
      pickedDate: state.pickedDate,
      dateOffset: state.dateOffset,
      photoHeight: item.photoHeight ?? state.photoHeight,
      photoHeightManual: item.photoHeightMode === 'auto' ? false : Boolean(state.photoHeightManual), // v3.14.117 (Carbon): keep the hand-set «ارتفاع الإطار» so a reopened post keeps its full-width cropped frame
      picScale: item.picScale ?? state.picScale,
      imageY: item.imageY ?? state.imageY,
      imageX: item.imageX ?? state.imageX,
      mainboxY: item.mainboxY ?? state.mainboxY,
      textGap: item.textGap ?? state.textGap,
      textSize: item.textSize ?? state.textSize,
      headlineYOffset: item.headlineYOffset ?? state.headlineYOffset,
      t2Size: item.t2Size ?? state.t2Size,
      t2Text: item.t2 !== undefined ? item.t2 : state.t2,
      t2YOffset: item.t2YOffset ?? state.t2YOffset,
      t2Hide: item.t2Hide ?? state.t2Hide,
      callT1: item.callT1 !== undefined ? item.callT1 : state.callT1,
      callT2: item.callT2 !== undefined ? item.callT2 : state.callT2,
      callT3: item.callT3 !== undefined ? item.callT3 : state.callT3,
      callLineHeight: item.callLineHeight ?? state.callLineHeight,
      callerXOffset: item.callerXOffset ?? state.callerXOffset,
      imageFit: item.imageFit || state.imageFit,
      exT1: item.exT1 !== undefined ? item.exT1 : state.exT1,
      exT2: item.exT2 !== undefined ? item.exT2 : state.exT2,
      exT3: item.exT3 !== undefined ? item.exT3 : state.exT3,
      exLineHeight: item.exLineHeight ?? state.exLineHeight,
      exCallerXOffset: item.exCallerXOffset ?? state.exCallerXOffset,
      exImageFit: item.exImageFit || state.exImageFit,
      qnaLogoXOffset: item.qnaLogoXOffset ?? state.qnaLogoXOffset,
      qnaLogoHide: item.qnaLogoHide ?? state.qnaLogoHide,
      logoVariant: item.logoVariant || state.logoVariant,
      logoMode: item.logoMode !== undefined ? item.logoMode : state.logoMode,
      // Generated templates keep their values here, keyed by the admin's field names. Both
      // metadata builders are explicit whitelists, so anything not named is silently dropped
      // before upload — that is exactly how the caller lines were lost in v1.28.
      generatedFields: (window.QNA && typeof window.QNA.getGeneratedFieldValuesForArchive === 'function')
        ? window.QNA.getGeneratedFieldValuesForArchive()
        : null,
      secondary: Boolean(item.secondary),
      editorName: item.editorName || state.editorName || '',
      editorEmail: item.editorEmail || state.editorEmail || '',
      originalImageUrl: item.imageUrl || state.imageUrl || '',
      // Captured so reopening from the archive restores the interface and post
      // languages the post was actually authored in.
      ...(window.QNA.getCurrentPostLanguages ? window.QNA.getCurrentPostLanguages() : {})
    };
  }

  async function saveExport(exportBlob, name, item, state) {
    if (!exportBlob) return null;
    if (navigator.storage && navigator.storage.persist) {
      navigator.storage.persist().catch(() => {});
    }
    const metadata = buildMetadata(item || {}, state || {});
    const sourceBlob = await fetchBlob(metadata.originalImageUrl);
    const createdAt = new Date().toISOString();
    const id = `${Date.now()}_${crypto.getRandomValues(new Uint32Array(1))[0].toString(16)}`;
    const record = { id, name, createdAt, exportBlob, sourceBlob, metadata };
    await withStore('readwrite', store => store.put(record));
    return record;
  }

  async function list() {
    previewUrls.forEach(url => URL.revokeObjectURL(url));
    previewUrls = [];
    const records = await withStore('readonly', store => store.getAll()) || [];
    records.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
    return records.map(record => {
      const url = URL.createObjectURL(record.exportBlob);
      previewUrls.push(url);
      return { ...record, url };
    });
  }

  async function getEditable(id) {
    const record = await withStore('readonly', store => store.get(id));
    if (!record) return null;
    if (editableSourceUrl) URL.revokeObjectURL(editableSourceUrl);
    editableSourceUrl = record.sourceBlob ? URL.createObjectURL(record.sourceBlob) : '';
    return {
      ...record,
      metadata: {
        ...record.metadata,
        imageUrl: editableSourceUrl || record.metadata.originalImageUrl || ''
      }
    };
  }

  async function remove(id) {
    await withStore('readwrite', store => store.delete(id));
  }

  function blobToDataUrl(blob) {
    if (!blob) return Promise.resolve('');
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
  }

  function dataUrlToBlob(dataUrl) {
    if (!dataUrl) return null;
    const [header, data] = dataUrl.split(',', 2);
    const mime = (header.match(/^data:([^;]+)/) || [])[1] || 'application/octet-stream';
    const bytes = atob(data || '');
    const array = new Uint8Array(bytes.length);
    for (let i = 0; i < bytes.length; i++) array[i] = bytes.charCodeAt(i);
    return new Blob([array], { type: mime });
  }

  async function exportBackup() {
    const records = await withStore('readonly', store => store.getAll()) || [];
    const posts = [];
    for (const record of records) {
      posts.push({
        id: record.id,
        name: record.name,
        createdAt: record.createdAt,
        metadata: record.metadata,
        exportDataUrl: await blobToDataUrl(record.exportBlob),
        sourceDataUrl: await blobToDataUrl(record.sourceBlob)
      });
    }
    return new Blob([JSON.stringify({ format: 'qna-device-archive', version: 1, exportedAt: new Date().toISOString(), posts })], {
      type: 'application/json'
    });
  }

  async function importBackup(file) {
    const parsed = JSON.parse(await file.text());
    if (parsed.format !== 'qna-device-archive' || !Array.isArray(parsed.posts)) {
      throw new Error('Invalid QNA archive backup');
    }
    for (const post of parsed.posts) {
      const importedId = String(post.id || '');
      const safeId = /^[A-Za-z0-9_-]{1,100}$/.test(importedId)
        ? importedId
        : `${Date.now()}_${Math.random().toString(16).slice(2)}`;
      await withStore('readwrite', store => store.put({
        id: safeId,
        name: post.name || 'qna_post.png',
        createdAt: post.createdAt || new Date().toISOString(),
        metadata: post.metadata || {},
        exportBlob: dataUrlToBlob(post.exportDataUrl),
        sourceBlob: dataUrlToBlob(post.sourceDataUrl)
      }));
    }
    return parsed.posts.length;
  }

  return { saveExport, list, getEditable, remove, exportBackup, importBackup };
})();

window.QNA = window.QNA || {};

window.QNA.createCloudArchive = function createCloudArchive() {
  function metadataFrom(item = {}, state = {}) {
    const profile = window.QNA.editorProfile || {};
    const template = item.template === 'new-templates-51' && item.section
      ? `new-templates-51-${item.section}`
      : (item.template || state.template || 'post');
    const generatedFields = (window.QNA && typeof window.QNA.getGeneratedFieldValuesForArchive === 'function')
      ? window.QNA.getGeneratedFieldValuesForArchive()
      : null;
    const rawHeadline = item.headline !== undefined ? item.headline : state.headline;
    const headline = rawHeadline || ((window.QNA && typeof window.QNA.getArchiveHeadlineFromGeneratedFields === 'function')
      ? window.QNA.getArchiveHeadlineFromGeneratedFields(generatedFields) : '') || '';
    return {
      template,
      section: item.section || '',
      headline,
      date: item.date || state.date || '',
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
      generatedFields,
      secondary: Boolean(item.secondary),
      imageUrl: item.imageUrl || state.imageUrl || '',
      originalImageUrl: item.imageUrl || state.imageUrl || '',
      editorName: item.editorName || state.editorName || profile.name || '',
      editorEmail: item.editorEmail || state.editorEmail || profile.email || '',
      // Captured so reopening from the archive restores the interface and post
      // languages the post was actually authored in.
      ...(window.QNA.getCurrentPostLanguages ? window.QNA.getCurrentPostLanguages() : {})
    };
  }

  // v3.14.168: «ارشيف الموقع» reads its own list (get-cloud-archive-api-base.js); kind 'website' asks for it from anywhere.
  const apiBase = (kind) => (typeof window.QNA.getCloudArchiveApiBase === 'function' ? window.QNA.getCloudArchiveApiBase(kind) : (kind === 'website' ? '/api/website-archive' : '/api/archive'));

  // v3.14.279: langs 'ar' | 'other' = the newest 200 of that «ارشيف الموقع» section; the page asks for its open one
  async function list(kind, langs) {
    const section = langs || (!kind && typeof window.QNA.getWebsiteArchivePageLangs === 'function' ? window.QNA.getWebsiteArchivePageLangs() : '');
    const res = await fetch(`${apiBase(kind)}?t=${Date.now()}${section ? `&langs=${section}` : ''}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`Cloud archive HTTP ${res.status}`);
    const data = await res.json();
    const out = (data.files || []).map(file => ({
      id: file.name,
      name: file.name,
      url: file.url,
      createdAt: file.mtime ? new Date(file.mtime).toISOString() : '',
      size: file.size || 0,
      metadata: file.metadata || ((window.QNA && typeof window.QNA.getLegacyAmirXArchiveMetadata === 'function')
        ? window.QNA.getLegacyAmirXArchiveMetadata(file.name) : null),
      imagePurged: Boolean(file.imagePurged),
      cloud: true
    }));
    // v3.14.116 (Hasan): every post of the days on the page (beyond the newest 200, purged images too) → day counts never shrink
    if (Array.isArray(data.dayCountItems)) out.dayCountItems = data.dayCountItems;
    if (data.userTotals && typeof data.userTotals === 'object') out.userTotals = data.userTotals; // each user's whole-archive total
    return out;
  }

  async function saveExport(blob, name, item, state) {
    if (!blob) return null;
    const metadata = metadataFrom(item, state);
    const formData = new FormData();
    formData.append('image', blob, name);
    formData.append('filename', name);
    formData.append('metadata', JSON.stringify(metadata));
    let data = null;
    let primaryError = null;
    try {
      const res = await fetch('/api/archive/upload', {
        method: 'POST',
        body: formData
      });
      if (!res.ok) {
        const error = await res.json().catch(() => ({}));
        throw new Error(error.error || `Cloud archive HTTP ${res.status}`);
      }
      data = await res.json();
    } catch (error) {
      primaryError = error;
      data = await saveExportBase64(blob, name, metadata);
    }
    return {
      id: name,
      name,
      url: data.savedUrl || '',
      savedUrl: data.savedUrl || '',
      skipped: Boolean(data.skipped),
      duplicate: Boolean(data.duplicate),
      fallback: data.fallback || '',
      primaryError: primaryError ? primaryError.message : '',
      metadata,
      cloud: true
    };
  }

  async function blobToDataUrl(blob) {
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(reader.error || new Error('Failed to read export image'));
      reader.readAsDataURL(blob);
    });
  }

  async function saveExportBase64(blob, name, metadata) {
    const dataUrl = await blobToDataUrl(blob);
    const res = await fetch('/api/archive/upload-base64', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filename: name, metadata, dataUrl })
    });
    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      throw new Error(error.error || `Cloud archive fallback HTTP ${res.status}`);
    }
    return await res.json();
  }

  async function getEditable(id) {
    const files = await list();
    let file = files.find(item => item.id === id || item.name === id);
    // v3.14.168: a «قوالب الموقع» export lives in «ارشيف الموقع» — look there too before giving up.
    if (!file && apiBase() !== '/api/website-archive') {
      try { file = (await list('website')).find(item => item.id === id || item.name === id); } catch (_) { file = null; }
    }
    // v3.14.279: each section of «ارشيف الموقع» shows its own newest 200, also posts older than the newest 200 of both
    for (const langs of ['other', 'ar']) {
      if (file) break;
      try { file = (await list('website', langs)).find(item => item.id === id || item.name === id); } catch (_) { file = null; }
    }
    // v3.14.270: a «ثوابت الموقع» post can be older than the newest 200 of «ارشيف الموقع»
    if (!file) {
      try { file = (await list('website-fixed')).find(item => item.id === id || item.name === id); } catch (_) { file = null; }
    }
    if (!file) return null;
    return file;
  }

  async function remove(id) {
    const res = await fetch(`${apiBase()}/delete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filename: id })
    });
    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      throw new Error(error.error || `Cloud archive delete HTTP ${res.status}`);
    }
    document.dispatchEvent(new CustomEvent('qna:archive-updated', { detail: { action: 'delete', filename: id } }));
    return true;
  }

  return { list, saveExport, getEditable, remove };
};

window.QNA.cloudArchive = window.QNA.createCloudArchive();

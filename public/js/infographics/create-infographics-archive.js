window.QNA = window.QNA || {};

window.QNA.createInfographicsArchive = function createInfographicsArchive() {
  function metadataFrom(item = {}, state = {}) {
    const profile = window.QNA.editorProfile || {};
    const template = item.template || state.template || 'infographic-weekly-briefing';
    const values = window.infographicValues || {};
    const fields = { ...values, ...(item.infographicFields || {}) };
    // Strict Post vs Infographics workflow isolation (Rule B2): never fall back to Post
    // state.imageUrl or Post state.headline when building Infographics archive metadata.
    const infoImageUrl = item.imageUrl || fields.image || fields.imageUrl || '';
    return {
      template,
      section: item.section || state.infographicSection || '',
      headline: item.headline !== undefined ? item.headline : (fields.headline || ''),
      date: fields.date || item.date || values.date || state.date || '',
      pickedDate: state.pickedDate || null,
      dateOffset: Number(state.dateOffset || 0),
      speakerCategory: item.speakerCategory !== undefined ? item.speakerCategory : (fields.speakerCategory || ''),
      highlightQuote: item.highlightQuote !== undefined ? item.highlightQuote : (fields.highlightQuote || ''),
      speakerTitle: item.speakerTitle !== undefined ? item.speakerTitle : (fields.speakerTitle || ''),
      speakerName: item.speakerName !== undefined ? item.speakerName : (fields.speakerName || ''),
      speakerRole: item.speakerRole !== undefined ? item.speakerRole : (fields.speakerRole || ''),
      card1: item.card1 !== undefined ? item.card1 : (fields.card1 || ''),
      card2: item.card2 !== undefined ? item.card2 : (fields.card2 || ''),
      card3: item.card3 !== undefined ? item.card3 : (fields.card3 || ''),
      card4: item.card4 !== undefined ? item.card4 : (fields.card4 || ''),
      card5: item.card5 !== undefined ? item.card5 : (fields.card5 || ''),
      card6: item.card6 !== undefined ? item.card6 : (fields.card6 || ''),
      imageUrl: infoImageUrl,
      originalImageUrl: infoImageUrl,
      flagsImage: item.flagsImage || fields.flagsImage || '',
      backgroundId: item.backgroundId || fields.backgroundId || state.backgroundId || '',
      backgroundImage: item.backgroundImage || fields.backgroundImage || state.backgroundImage || '',
      infographicFields: fields,
      editorName: item.editorName || state.editorName || profile.name || '',
      editorEmail: item.editorEmail || state.editorEmail || profile.email || '',
      savedAt: new Date().toISOString(),
      // v3.10.34 — answer in the export window: 'approved' | 'training' (archive badge for training)
      approval: window.QNA.infographicExportApproval || ''
    };
  }

  async function list() {
    const res = await fetch(`/api/infographics-archive?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`Infographics archive HTTP ${res.status}`);
    const data = await res.json();
    const out = (data.files || []).map(file => ({
      id: file.name,
      name: file.name,
      url: file.url,
      createdAt: file.mtime ? new Date(file.mtime).toISOString() : '',
      size: file.size || 0,
      metadata: file.metadata || null,
      imagePurged: Boolean(file.imagePurged),
      cloud: true,
      isInfographic: true
    }));
    // v3.14.116 (Hasan): full-day list + total of the whole archive → day counts / «المجموع الكلي» never shrink
    if (Array.isArray(data.dayCountItems)) out.dayCountItems = data.dayCountItems;
    if (data.userTotals && typeof data.userTotals === 'object') out.userTotals = data.userTotals; // each user's whole-archive total
    if (Number.isFinite(data.allCount)) out.allCount = data.allCount;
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
      const res = await fetch('/api/infographics-archive/upload', {
        method: 'POST',
        body: formData
      });
      if (!res.ok) {
        const error = await res.json().catch(() => ({}));
        throw new Error(error.error || `Infographics archive HTTP ${res.status}`);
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
      cloud: true,
      isInfographic: true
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
    const res = await fetch('/api/infographics-archive/upload-base64', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filename: name, metadata, dataUrl })
    });
    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      throw new Error(error.error || `Infographics archive fallback HTTP ${res.status}`);
    }
    return await res.json();
  }

  async function getEditable(id) {
    const files = await list();
    const file = files.find(item => item.id === id || item.name === id);
    if (!file) return null;
    return file;
  }

  async function remove(id) {
    const res = await fetch('/api/infographics-archive/delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filename: id })
    });
    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      throw new Error(error.error || `Infographics archive delete HTTP ${res.status}`);
    }
    document.dispatchEvent(new CustomEvent('qna:infographics-archive-updated', { detail: { action: 'delete', filename: id } }));
    return true;
  }

  return { list, saveExport, getEditable, remove };
};

window.QNA.infographicsArchive = window.QNA.createInfographicsArchive();

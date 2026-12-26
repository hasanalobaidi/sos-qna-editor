function savePostStateSnapshot(state) {
  if (!state) {
    console.warn('[QNA] savePostStateSnapshot: state missing');
    return null;
  }
  window.QNA = window.QNA || {};
  // Guard against double-entry (e.g. double-clicking Infographics or switching Infographics
  // before the first /meta.json resolves on slow internet): never overwrite an active snapshot
  // that has not been restored yet.
  if (window.QNA.postStateSnapshotActive === true && window.QNA.postStateSnapshot) {
    state.imageUrl = '';
    state.imageWidth = 0;
    state.imageHeight = 0;
    state.imageAspectRatio = 0;
    state.headline = '';
    state.logoMode = false;
    if (typeof multiImages !== 'undefined' && Array.isArray(multiImages)) {
      multiImages = [];
    }
    if (typeof xImportedImages !== 'undefined' && Array.isArray(xImportedImages)) {
      xImportedImages = [];
    }
    return window.QNA.postStateSnapshot;
  }
  const snapshot = {
    imageUrl: state.imageUrl || '',
    imageWidth: state.imageWidth || 0,
    imageHeight: state.imageHeight || 0,
    imageAspectRatio: state.imageAspectRatio || 0,
    photoBaseHeight: state.photoBaseHeight ?? 655,
    picScale: state.picScale ?? 100,
    imageY: state.imageY ?? 0,
    imageX: state.imageX ?? 50,
    mainboxY: state.mainboxY ?? 0,
    textGap: state.textGap ?? 50,
    textSize: state.textSize ?? 13,
    headlineYOffset: state.headlineYOffset ?? 0,
    t2Size: state.t2Size ?? 45,
    headline: state.headline || '',
    date: state.date || '',
    dateOffset: state.dateOffset ?? 0,
    pickedDate: state.pickedDate ?? null,
    photoHeight: state.photoHeight ?? 655,
    frameColor: state.frameColor || '#ffffff',
    frameOffsetY: state.frameOffsetY ?? 0,
    logoVariant: state.logoVariant || 'anabi',
    t2: state.t2 || '',
    logoMode: state.logoMode ?? false,
    t2YOffset: state.t2YOffset ?? 0,
    t2Hide: state.t2Hide ?? false,
    template: state.template || '', // v3.14.175: the post the choice belongs to (hide-T2 kept when coming back to it)
    imageFit: state.imageFit || 'cover',
    exImageFit: state.exImageFit || 'cover',
    callT1: state.callT1 || '',
    callT2: state.callT2 || '',
    callT3: state.callT3 || '',
    exT1: state.exT1 || '',
    exT2: state.exT2 || '',
    exT3: state.exT3 || '',
    multiImages: (typeof multiImages !== 'undefined' && Array.isArray(multiImages))
      ? multiImages.map(img => (img && typeof img === 'object' ? { ...img } : img))
      : [],
    xImportedImages: (typeof xImportedImages !== 'undefined' && Array.isArray(xImportedImages))
      ? xImportedImages.map(img => (img && typeof img === 'object' ? { ...img } : img))
      : []
  };
  window.QNA.postStateSnapshot = snapshot;
  window.QNA.postStateSnapshotActive = true;

  // Strict Post vs Infographics workflow isolation (Rule B2): clear active Post photos,
  // multi-image / X queues, and headline while working inside the Infographics section.
  state.imageUrl = '';
  state.imageWidth = 0;
  state.imageHeight = 0;
  state.imageAspectRatio = 0;
  state.headline = '';
  state.logoMode = false;
  if (typeof multiImages !== 'undefined' && Array.isArray(multiImages)) {
    multiImages = [];
  }
  if (typeof xImportedImages !== 'undefined' && Array.isArray(xImportedImages)) {
    xImportedImages = [];
  }
  return snapshot;
}

if (typeof window !== 'undefined') {
  window.savePostStateSnapshot = savePostStateSnapshot;
  window.QNA = window.QNA || {};
  window.QNA.savePostStateSnapshot = savePostStateSnapshot;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { savePostStateSnapshot };
}

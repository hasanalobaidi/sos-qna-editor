function restorePostStateSnapshot(state) {
  if (!state) {
    console.warn('[QNA] restorePostStateSnapshot: state missing');
    return null;
  }
  const snapshot = window.QNA && window.QNA.postStateSnapshot;
  if (!snapshot) {
    if (window.QNA) window.QNA.postStateSnapshotActive = false;
    return state;
  }

  state.imageUrl = snapshot.imageUrl || '';
  state.imageWidth = snapshot.imageWidth || 0;
  state.imageHeight = snapshot.imageHeight || 0;
  state.imageAspectRatio = snapshot.imageAspectRatio || 0;
  state.photoBaseHeight = snapshot.photoBaseHeight ?? 655;
  state.picScale = snapshot.picScale ?? 100;
  state.imageY = snapshot.imageY ?? 0;
  state.imageX = snapshot.imageX ?? 50;
  state.mainboxY = snapshot.mainboxY ?? 0;
  state.textGap = snapshot.textGap ?? 50;
  state.textSize = snapshot.textSize ?? 13;
  state.headlineYOffset = snapshot.headlineYOffset ?? 0;
  state.t2Size = snapshot.t2Size ?? 45;
  state.headline = snapshot.headline || '';
  state.date = snapshot.date || '';
  state.dateOffset = snapshot.dateOffset ?? 0;
  state.pickedDate = snapshot.pickedDate ?? null;
  state.photoHeight = snapshot.photoHeight ?? 655;
  state.frameColor = snapshot.frameColor || '#ffffff';
  state.frameOffsetY = snapshot.frameOffsetY ?? 0;
  state.logoVariant = snapshot.logoVariant || 'anabi';
  state.t2 = snapshot.t2 || '';
  state.logoMode = snapshot.logoMode ?? false;
  state.t2YOffset = snapshot.t2YOffset ?? 0;
  state.t2Hide = snapshot.t2Hide ?? false;
  state.imageFit = snapshot.imageFit || 'cover';
  state.exImageFit = snapshot.exImageFit || 'cover';
  state.callT1 = snapshot.callT1 || '';
  state.callT2 = snapshot.callT2 || '';
  state.callT3 = snapshot.callT3 || '';
  state.exT1 = snapshot.exT1 || '';
  state.exT2 = snapshot.exT2 || '';
  state.exT3 = snapshot.exT3 || '';

  if (typeof multiImages !== 'undefined' && Array.isArray(snapshot.multiImages)) {
    multiImages = snapshot.multiImages.map(img => (img && typeof img === 'object' ? { ...img } : img));
  }
  if (typeof xImportedImages !== 'undefined' && Array.isArray(snapshot.xImportedImages)) {
    xImportedImages = snapshot.xImportedImages.map(img => (img && typeof img === 'object' ? { ...img } : img));
  }

  window.QNA.postStateSnapshotActive = false;
  window.QNA.postStateSnapshot = null;

  if (typeof document !== 'undefined') {
    const headlineInput = document.getElementById('headlineInput');
    if (headlineInput) headlineInput.value = state.headline || '';

    const t2Input = document.getElementById('t2Input');
    if (t2Input) t2Input.value = state.t2 || '';

    const thumb = document.getElementById('thumb');
    if (thumb) {
      if (state.imageUrl) {
        thumb.src = state.imageUrl;
        thumb.style.display = '';
      } else {
        thumb.src = '';
        thumb.style.display = 'none';
      }
    }
    if (typeof renderMultiImageQueue === 'function') {
      try { renderMultiImageQueue(); } catch (_) {}
    }
  }

  return state;
}

if (typeof window !== 'undefined') {
  window.restorePostStateSnapshot = restorePostStateSnapshot;
  window.QNA = window.QNA || {};
  window.QNA.restorePostStateSnapshot = restorePostStateSnapshot;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { restorePostStateSnapshot };
}

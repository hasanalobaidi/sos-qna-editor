window.QNA = window.QNA || {};

// Makes sure an opened post copy keeps ITS slider values (photo height, image scale/position,
// text size/gap, headline and T2 offsets).
// Why: when the copy's template differs from the one on screen, the template switch finishes
// loading its rules AFTER the archive loader has cleared isLoadingFromArchive, and the
// «preserve / restore last 51 layout» step then overwrites the restored sliders. This watches
// for ~3 s after the preview is ready and re-applies the copy's values if they drift, stopping
// early once the user changes template. Also restores the frame colour/offset.
// One function per file (QNA rule).
window.QNA.applyEditableCopyPostLayout = function applyEditableCopyPostLayout(metadata) {
  const m = metadata || {};
  const s = window.state || {};
  const template = s.template;
  const pairs = [
    ['photoHeight', m.photoHeightManual === true && typeof window.setPhotoHeight === 'function' ? (v) => window.setPhotoHeight(v, { user: true }) : window.setPhotoHeight], // v3.14.117 hand-set frame height
    ['picScale', window.setPicScale],
    ['imageY', window.setImageY],
    ['imageX', window.setImageX],
    ['textGap', window.setTextGap],
    ['textSize', window.setTextSize],
    ['headlineYOffset', window.setHeadlineYOffset],
    ['t2Size', window.setT2Size]
  ].filter(([key, fn]) => m[key] !== undefined && m[key] !== null && typeof fn === 'function');
  let checks = 0;
  const tick = () => {
    if (s.template !== template) return;
    for (const [key, fn] of pairs) {
      if (Number(s[key]) !== Number(m[key])) fn(Number(m[key]));
    }
    // v3.14.117 (Carbon): the hand-set flag can drift while the height number stays the same
    if (Boolean(s.photoHeightManual) !== (m.photoHeightManual === true)) { // no field (old post) = auto
      if (m.photoHeightManual === true && typeof window.setPhotoHeight === 'function' && m.photoHeight != null) window.setPhotoHeight(Number(m.photoHeight), { user: true });
      else { s.photoHeightManual = m.photoHeightManual === true; if (typeof window.syncPreview === 'function') window.syncPreview(); }
    }
    checks += 1;
    if (checks < 12) setTimeout(tick, 250);
    else if (typeof window.syncPreview === 'function') window.syncPreview();
  };
  tick();
  window.QNA.applyEditableCopyFrameSettings(m);
  return true;
};

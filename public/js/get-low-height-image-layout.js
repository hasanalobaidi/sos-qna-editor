(function exposeLowHeightImageLayout(root) {
  function getLowHeightImageLayout(naturalWidth, naturalHeight, frameWidth = 1080) {
    const width = Math.max(0, Number(naturalWidth) || 0);
    const height = Math.max(0, Number(naturalHeight) || 0);
    const outputWidth = Math.max(1, Number(frameWidth) || 1080);
    const layoutHeight = 692;
    const rawFrameHeight = width && height ? Math.round(outputWidth * (height / width)) : 0;
    const centeredFrameHeight = Math.max(1, Math.min(layoutHeight, rawFrameHeight || layoutHeight));

    return {
      useAutoSideCrop: rawFrameHeight > 0 && rawFrameHeight < 630,
      showVerticalCenterOption: rawFrameHeight > 0 && rawFrameHeight < 692,
      layoutHeight,
      rawFrameHeight,
      centeredFrameHeight,
      centeredTopOffset: Math.max(0, Math.round((layoutHeight - centeredFrameHeight) / 2))
    };
  }

  root.QNA = root.QNA || {};
  root.QNA.getLowHeightImageLayout = getLowHeightImageLayout;
  if (typeof module !== 'undefined' && module.exports) module.exports = getLowHeightImageLayout;
})(typeof window !== 'undefined' ? window : globalThis);

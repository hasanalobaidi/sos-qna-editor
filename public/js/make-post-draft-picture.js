// v3.14.236 — the post as it is now as a small JPEG data URL (640 px), or '' when it cannot be drawn. The photo is made small in the
// background first, so drawing costs almost nothing. Used for the draft after an upload and for /post_draft in the bot.
async function makePostDraftPicture() {
  const { QNA } = window;
  let light = null;
  try {
    light = state.imageUrl ? await QNA.createLightPostItem(640) : null; // a post without a photo is drawn as it is
    return await QNA.capturePostPreview({ maxSide: 640, quality: 0.7, item: light ? light.item : buildCurrentPreviewItem() });
  } finally {
    if (light) light.release();
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.makePostDraftPicture = makePostDraftPicture;
}
if (typeof module !== 'undefined' && module.exports) module.exports = makePostDraftPicture;

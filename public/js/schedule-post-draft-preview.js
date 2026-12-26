// v3.14.227 (Hasan) — after an image upload: a small picture of the full post → @QNAhtmlEditorBOT, as a draft, as the last step of the
// upload: the «uploading» window stays until it is sent (at most 5 s). Called by uploadFile (editor.js) with the photo address the post
// had before. Text work never triggers it. It must never slow the editor: it waits until the new photo stands in the post and nobody
// types, clicks or drags, then draws once from a small copy of the photo. Uploads that come while it waits share one draft.
async function schedulePostDraftPreview(before) {
  const { QNA } = window;
  const own = schedulePostDraftPreview;
  const infographic = () => Boolean(QNA.isInfographicTemplate && QNA.isInfographicTemplate(state.template));
  if (infographic()) return;
  own.release = QNA.holdUploadOverlay(5000); // every photo of one upload starts the 5 s again
  if (own.waiting) return;
  own.waiting = true;
  const until = Date.now() + 3 * 60000;
  let uploadedAt = Date.now();
  let release = null;
  try {
    for (let last = ''; ;) {
      if (!await QNA.waitForEditorPause(300, Math.max(0, until - Date.now()))) return; // no pause in 3 minutes → no draft
      if (infographic()) return; // another section was opened meanwhile
      const now = state.imageUrl && state.imageUrl !== before ? JSON.stringify(buildCurrentPreviewItem()) : '';
      if (now && now === last) break; // the photo is in and its frame height has settled
      last = now;
      const overlay = document.getElementById('uploadProgressOverlay');
      if (now || (overlay && !overlay.hidden && !QNA.uploadOverlayHideLater)) uploadedAt = Date.now(); // more photos are still going up
      else if (Date.now() - uploadedAt > 3000) return; // it never came into the post (cleared, deleted): no draft
    }
    own.waiting = false; // from here on a new upload is a new draft
    release = own.release;
    const image = await QNA.makePostDraftPicture();
    if (!image) return;
    await fetch('/api/post-draft-preview', {
      method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image, editorName: editorProfile.name || '', editorEmail: editorProfile.email || '', template: state.template || '' })
    });
  } catch (error) {
    console.warn('[QNA] draft preview not sent', error);
  } finally {
    if (!release) own.waiting = false; // stopped before the draft began
    if (!own.waiting && (!release || release === own.release)) own.release(); // not while a newer upload holds the window
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.schedulePostDraftPreview = schedulePostDraftPreview;
}
if (typeof module !== 'undefined' && module.exports) module.exports = schedulePostDraftPreview;

// v3.14.234 (Hasan) — no portrait was found for the person of this call: the photo of the PREVIOUS person must not stay beside the new name.
// The photo is removed only when it is the one the last call post ended with, for another name. A photo put in the post since then is the
// editor's own choice and stays (with a request to check it). Returns 'empty' | 'removed' | 'kept' | 'same' (same person again).
window.QNA = window.QNA || {};
window.QNA.dropPreviousPhoneCallPhoto = function dropPreviousPhoneCallPhoto(name) {
  const url = (window.state && window.state.imageUrl) || '';
  if (!url) return 'empty';
  const last = window.QNA._phoneCallPhotoOfLastRun;
  if (!last || last.url !== url) return 'kept';
  if (!last.name) return 'kept'; // v3.14.237: the last text had no readable name, so no portrait was brought in: the photo is the editor's own
  if (last.name === String(name || '').trim()) return 'same';
  const button = document.getElementById('btnRemoveImage'); // «✕ حذف الصور»: the editor's own full removal
  if (!button) { console.warn('[QNA] phone call: remove-photo button missing'); return 'kept'; }
  const locked = button.disabled;
  button.disabled = false; // the running phone-call tool locks every button, and a locked button ignores click()
  button.click();
  button.disabled = locked;
  return window.state.imageUrl ? 'kept' : 'removed';
};

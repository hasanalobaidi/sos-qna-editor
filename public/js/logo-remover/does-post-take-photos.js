// «✨ تحرير الصورة AI» — these two post templates have no photo place at all: a picture can be made or edited there and downloaded, but
// not put in the post (v3.14.241; the box itself is on every post template, Hasan).
function doesPostTakePhotos() {
  return !['amir-x-post', 'un-npt-qnd2026-slogan'].includes(typeof state === 'object' && state ? state.template : ''); // state: editor.js
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.doesPostTakePhotos = doesPostTakePhotos;
}
if (typeof module !== 'undefined' && module.exports) module.exports = doesPostTakePhotos;

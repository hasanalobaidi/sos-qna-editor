window.QNA = window.QNA || {};
window.QNA.selectPhotoAdviceTemplate = function selectPhotoAdviceTemplate() {
  const s = window.QNA.postPhotoAdvice;
  if (!s || !window.state || window.state.imageUrl !== s.notifiedUrl || /^infographic-/.test(window.state.template || '')) {
    window.QNA.closePhotoAdvice(); return;
  }
  const select = document.getElementById('templateSelect');
  if (!select || !select.querySelector('option[value="amir-post"]')) { console.warn('[QNA] Amir template selector missing'); return; }
  window.QNA.closePhotoAdvice();
  select.value = 'amir-post'; select.dispatchEvent(new Event('change', { bubbles: true }));
};

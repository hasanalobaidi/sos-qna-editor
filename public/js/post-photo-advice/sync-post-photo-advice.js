window.QNA = window.QNA || {};
window.QNA.syncPostPhotoAdvice = function syncPostPhotoAdvice() {
  const s = window.QNA.postPhotoAdvice, state = window.state;
  const panel = document.getElementById('postPhotoAdvicePanel');
  if (!s || !state || !panel) return;
  const infographic = /^infographic-/.test(state.template || '');
  panel.hidden = infographic;
  const key = [state.imageUrl || '', infographic, s.enabled, s.referenceVersion].join('|');
  if (key === s.lastKey) return;
  s.lastKey = key; s.generation++;
  clearTimeout(s.checkTimer); window.QNA.closePhotoAdvice();
  if (infographic || !s.enabled || !state.imageUrl || !s.references.length) return;
  s.checkTimer = setTimeout(window.QNA.runPostPhotoAdvice, 180);
};

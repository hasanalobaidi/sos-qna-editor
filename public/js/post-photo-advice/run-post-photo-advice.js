window.QNA = window.QNA || {};
window.QNA.runPostPhotoAdvice = async function runPostPhotoAdvice() {
  const s = window.QNA.postPhotoAdvice;
  const state = window.state;
  if (!s || !s.enabled || !state?.imageUrl || !s.references.length || /^infographic-/.test(state.template || '')) return;
  const url = state.imageUrl, generation = s.generation;
  try {
    const upload = await window.QNA.readPhotoSample(url);
    for (const reference of s.references) {
      if (generation !== s.generation || !s.enabled || window.state.imageUrl !== url || /^infographic-/.test(window.state.template || '')) return;
      if (window.QNA.findPhotoCopy(reference, upload)) { window.QNA.showPhotoAdvice(url); return; }
      await new Promise(window.QNA.yieldPhotoAdvice);
    }
  } catch (error) {
    console.warn('[QNA] Photo-copy check failed', error);
    if (generation === s.generation) document.getElementById('postPhotoAdviceStatus').textContent = 'تعذر فحص الصورة. يمكنك تغيير الصورة أو إعادة تفعيل المساعد للمحاولة.';
  }
};

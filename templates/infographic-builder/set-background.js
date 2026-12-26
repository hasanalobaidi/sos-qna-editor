// Same contract as the other «عام» templates: a plate URL or the plain «خلفية موحدة».
export function setBackground(url, bgObj = null) {
  const canvas = document.getElementById('canvas');
  const bgLayer = document.getElementById('bgLayer');
  if (!canvas || !bgLayer) return;
  const bgUrl = url || '/sos-qna-editor/images/infographics-backgrounds/infographics%20BG.png';
  const isClean = bgUrl.includes('infographics%20BG') || bgUrl.includes('infographics BG') ||
    bgObj?.type === 'clean' || bgObj?.id === 'clean';
  canvas.classList.toggle('clean-bg', isClean);
  canvas.classList.toggle('has-lower-image', !isClean);
  bgLayer.style.backgroundImage = `url("${bgUrl}")`;
}

export function setBackground(url, bgObj = null) {
  const canvas = document.getElementById('canvas');
  const bgLayer = document.getElementById('bgLayer');
  if (!canvas || !bgLayer) return;

  const bgUrl = url || '/sos-qna-editor/images/infographics-backgrounds/infographics%20BG.png';
  const isClean = bgUrl.includes('infographics%20BG') || 
                  bgUrl.includes('infographics BG') || 
                  bgObj?.type === 'clean' || 
                  bgObj?.id === 'clean';

  if (isClean) {
    canvas.classList.remove('has-lower-image');
    canvas.classList.add('clean-bg');
  } else {
    canvas.classList.remove('clean-bg');
    canvas.classList.add('has-lower-image');
  }

  bgLayer.style.backgroundImage = `url("${bgUrl}")`;
}

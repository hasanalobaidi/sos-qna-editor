function toggleInfographicLowerImageMode(mode) {
  if (typeof window === 'undefined') return;

  const currentBgId = window.infographicValues?.backgroundId || 'clean';
  let targetBgId = currentBgId;

  if (mode === 'without-lower-image') {
    targetBgId = 'clean';
  } else if (mode === 'with-lower-image') {
    if (currentBgId === 'clean') {
      targetBgId = 'old-doha-port';
    }
  }

  if (typeof window.applyInfographicBackground === 'function') {
    window.applyInfographicBackground(targetBgId);
  }

  // Update UI toggle button classes
  const btnWith = document.getElementById('btnModeWithLowerImage');
  const btnWithout = document.getElementById('btnModeWithoutLowerImage');

  if (btnWith && btnWithout) {
    if (targetBgId === 'clean') {
      btnWithout.classList.add('is-active');
      btnWithout.style.background = '#8A1538';
      btnWithout.style.color = '#ffffff';
      btnWith.classList.remove('is-active');
      btnWith.style.background = '#f5f5f7';
      btnWith.style.color = '#333333';
    } else {
      btnWith.classList.add('is-active');
      btnWith.style.background = '#8A1538';
      btnWith.style.color = '#ffffff';
      btnWithout.classList.remove('is-active');
      btnWithout.style.background = '#f5f5f7';
      btnWithout.style.color = '#333333';
    }
  }
}

if (typeof window !== 'undefined') {
  window.toggleInfographicLowerImageMode = toggleInfographicLowerImageMode;
  if (!window.QNA) window.QNA = {};
  window.QNA.toggleInfographicLowerImageMode = toggleInfographicLowerImageMode;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = toggleInfographicLowerImageMode;
}

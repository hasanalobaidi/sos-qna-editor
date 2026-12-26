window.QNA = window.QNA || {};

// Single-function module: Displays the 3D intro stage and executes the dimensional swoop into 2D gameplay.
window.QNA.play3dIntroAnimation = function play3dIntroAnimation(introContainer, onIntroComplete) {
  if (!introContainer) {
    if (typeof onIntroComplete === 'function') onIntroComplete();
    return;
  }

  introContainer.innerHTML = `
    <div class="qna-3d-scene" style="perspective: 1000px; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; position: absolute; inset: 0; background: radial-gradient(circle at center, #2e0816 0%, #0d1527 80%); z-index: 20; transition: opacity 0.6s ease;">
      <div class="qna-3d-card" style="transform-style: preserve-3d; transform: rotateX(24deg) rotateY(-18deg); transition: transform 1.2s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.5s ease; text-align: center; color: #fff; padding: 40px; border-radius: 20px; background: rgba(16, 28, 66, 0.7); backdrop-filter: blur(10px); border: 2px solid rgba(197, 160, 89, 0.6); box-shadow: 0 30px 60px rgba(0,0,0,0.6);">
        
        <!-- 3D Spinning QNA Monolith Emblem with White & Anabi Logos -->
        <div class="qna-3d-emblem" style="width: 120px; height: 120px; margin: 0 auto 24px; transform-style: preserve-3d; animation: qnaSpin3d 4.5s linear infinite; position: relative;">
          <!-- Front Face: Maroon with White QNA Logo -->
          <div style="position: absolute; inset: 0; border-radius: 50%; background: #7A1F3D; border: 4px solid #C5A059; box-shadow: 0 0 35px rgba(248, 231, 28, 0.6); display: flex; align-items: center; justify-content: center; backface-visibility: hidden; padding: 14px; box-sizing: border-box;">
            <img src="/sos-qna-editor/public/qna-brand/qna-logo-white.png" alt="QNA White Logo" style="width: auto; height: auto; max-width: 82px; max-height: 74px; object-fit: contain; pointer-events: none; display: block; aspect-ratio: 2429/2176;">
          </div>
          <!-- Back Face: White with Anabi QNA Logo -->
          <div style="position: absolute; inset: 0; border-radius: 50%; background: #ffffff; border: 4px solid #C5A059; box-shadow: 0 0 35px rgba(122, 31, 61, 0.6); display: flex; align-items: center; justify-content: center; transform: rotateY(180deg); backface-visibility: hidden; padding: 14px; box-sizing: border-box;">
            <img src="/sos-qna-editor/public/qna-brand/qna-logo-anabi.png" alt="QNA Anabi Logo" style="width: auto; height: auto; max-width: 82px; max-height: 74px; object-fit: contain; pointer-events: none; display: block; aspect-ratio: 2429/2176;">
          </div>
        </div>

        <h1 style="font-size: 42px; font-weight: 900; margin: 0 0 8px; letter-spacing: 2px; text-shadow: 0 4px 12px rgba(0,0,0,0.5); background: linear-gradient(180deg, #fff 0%, #C5A059 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">SUPER QNA</h1>
        <div style="font-size: 16px; color: #f8e71c; font-weight: 700; margin-bottom: 24px; letter-spacing: 3px;">★ 3D TO 2D NEWS RUNNER ★</div>

        <p style="font-size: 14px; opacity: 0.85; max-width: 400px; margin: 0 auto 28px; line-height: 1.6;">
          Run through Doha, collect golden QNA tokens, stomp deadline bugs, and reach the Broadcast Satellite Tower!
        </p>

        <button id="btnStartSuperQna" style="font-size: 18px; font-weight: 800; padding: 14px 38px; border-radius: 30px; background: linear-gradient(135deg, #7A1F3D 0%, #d97736 100%); color: #fff; border: 2px solid #fff; cursor: pointer; box-shadow: 0 8px 24px rgba(122,31,61,0.6); transform: translateZ(30px); transition: transform 0.15s ease;">
          ▶ START GAME
        </button>
        <div style="margin-top: 14px; font-size: 12px; opacity: 0.7;">Controls: Arrow Keys / WASD to move · SPACE to Jump</div>
      </div>
    </div>
  `;

  // Inject 3D keyframe if not present
  if (!document.getElementById('qna3dKeyframes')) {
    const style = document.createElement('style');
    style.id = 'qna3dKeyframes';
    style.textContent = `
      @keyframes qnaSpin3d {
        0% { transform: rotateY(0deg); }
        100% { transform: rotateY(360deg); }
      }
    `;
    document.head.appendChild(style);
  }

  const startBtn = introContainer.querySelector('#btnStartSuperQna');
  const card = introContainer.querySelector('.qna-3d-card');
  const scene = introContainer.querySelector('.qna-3d-scene');

  function triggerTransition() {
    if (startBtn) startBtn.disabled = true;
    if (window.QNA && typeof window.QNA.playGameSynthSound === 'function') {
      window.QNA.playGameSynthSound('coin');
    }

    // 3D Camera Swoop into 2D plane
    if (card) {
      card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1.4) translateZ(100px)';
      card.style.opacity = '0';
    }
    setTimeout(() => {
      if (scene) scene.style.opacity = '0';
      setTimeout(() => {
        introContainer.innerHTML = '';
        if (typeof onIntroComplete === 'function') onIntroComplete();
      }, 500);
    }, 800);
  }

  if (startBtn) {
    startBtn.addEventListener('click', triggerTransition, { once: true });
  }

  // Keyboard Space trigger for quick start
  function onSpaceDown(e) {
    if (e.code === 'Space' || e.code === 'Enter') {
      e.preventDefault();
      window.removeEventListener('keydown', onSpaceDown);
      triggerTransition();
    }
  }
  window.addEventListener('keydown', onSpaceDown, { once: true });
};

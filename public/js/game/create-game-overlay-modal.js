window.QNA = window.QNA || {};

// Single-function module: Constructs the DOM elements for the Super QNA arcade modal overlay.
window.QNA.createGameOverlayModal = function createGameOverlayModal() {
  let modal = document.getElementById('qnaGameOverlay');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'qnaGameOverlay';
  modal.style.cssText = 'position:fixed;inset:0;z-index:999999;display:none;align-items:center;justify-content:center;background:rgba(8,12,24,0.92);backdrop-filter:blur(10px);font-family:system-ui,-apple-system,sans-serif;user-select:none;';

  modal.innerHTML = `
    <div class="qna-arcade-cabinet" style="width:960px;max-width:96vw;height:620px;max-height:94vh;display:flex;flex-direction:column;background:#0d1527;border-radius:18px;border:3px solid #C5A059;box-shadow:0 25px 80px rgba(0,0,0,0.9),0 0 40px rgba(122,31,61,0.5);overflow:hidden;position:relative;">
      
      <!-- Top HUD Header -->
      <div class="qna-arcade-hud" style="display:flex;align-items:center;justify-content:space-between;padding:12px 20px;background:#101c42;border-bottom:2px solid #7A1F3D;color:#fff;font-size:14px;font-weight:700;">
        <div style="display:flex;align-items:center;gap:18px;">
          <div style="display:inline-flex;align-items:center;gap:8px;">
            <img src="/sos-qna-editor/public/qna-brand/qna-logo-white.png" alt="QNA" style="height:22px;width:auto;object-fit:contain;">
            <span style="color:#C5A059;font-size:16px;font-weight:900;">SUPER QNA</span>
          </div>
          <span>SCORE: <span id="qnaGameScoreVal" style="color:#f8e71c;">00000</span></span>
          <span>🪙 COINS: <span id="qnaGameCoinsVal" style="color:#f8e71c;">×00</span></span>
          <span>HI-SCORE: <span id="qnaGameHiScoreVal" style="color:#C5A059;">00000</span></span>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <button id="btnGameMute" type="button" style="background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.2);color:#fff;border-radius:6px;padding:6px 12px;font-size:13px;cursor:pointer;">🔊 Audio</button>
          <button id="btnGameClose" type="button" title="Close Game (ESC)" style="background:#7A1F3D;border:1px solid #C5A059;color:#fff;border-radius:6px;padding:6px 14px;font-weight:800;font-size:14px;cursor:pointer;">✕ CLOSE (ESC)</button>
        </div>
      </div>

      <!-- Main Game Viewport -->
      <div class="qna-game-viewport" style="flex:1;position:relative;background:#000;display:flex;align-items:center;justify-content:center;overflow:hidden;">
        <canvas id="qnaGameCanvas" style="display:block;width:100%;height:100%;"></canvas>
        <div id="qnaGame3dIntro" style="position:absolute;inset:0;pointer-events:auto;"></div>
        
        <!-- Game Banner (Game Over / Victory) -->
        <div id="qnaGameStatusBanner" style="position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;background:rgba(10,16,34,0.88);color:#fff;z-index:30;">
          <h2 id="qnaGameStatusTitle" style="font-size:36px;font-weight:900;margin:0 0 12px;"></h2>
          <p id="qnaGameStatusSub" style="font-size:16px;opacity:0.85;margin:0 0 24px;"></p>
          <button id="btnGameRestart" type="button" style="font-size:16px;font-weight:800;padding:12px 30px;border-radius:24px;background:#7A1F3D;color:#fff;border:2px solid #C5A059;cursor:pointer;">🔄 Play Again</button>
        </div>
      </div>

      <!-- Mobile Touch Controls Bar -->
      <div class="qna-game-touch-bar" style="display:none;justify-content:space-between;padding:10px 24px;background:#101c42;border-top:1px solid rgba(255,255,255,0.1);">
        <div style="display:flex;gap:12px;">
          <button id="btnTouchLeft" type="button" style="width:54px;height:54px;border-radius:12px;background:rgba(255,255,255,0.15);color:#fff;font-size:22px;border:1px solid #fff;">◀</button>
          <button id="btnTouchRight" type="button" style="width:54px;height:54px;border-radius:12px;background:rgba(255,255,255,0.15);color:#fff;font-size:22px;border:1px solid #fff;">▶</button>
        </div>
        <div>
          <button id="btnTouchJump" type="button" style="width:72px;height:54px;border-radius:12px;background:#7A1F3D;color:#fff;font-size:18px;font-weight:800;border:2px solid #C5A059;">JUMP ⬆</button>
        </div>
      </div>

    </div>
  `;

  document.body.appendChild(modal);

  // Show touch bar on touch devices
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
    const touchBar = modal.querySelector('.qna-game-touch-bar');
    if (touchBar) touchBar.style.display = 'flex';
  }

  // Mute button toggle
  const muteBtn = modal.querySelector('#btnGameMute');
  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      window.QNA_GAME_MUTED = !window.QNA_GAME_MUTED;
      muteBtn.textContent = window.QNA_GAME_MUTED ? '🔇 كتم الصوت' : '🔊 الصوت';
    });
  }

  return modal;
};

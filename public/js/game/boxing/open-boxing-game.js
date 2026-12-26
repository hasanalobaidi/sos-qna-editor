window.QNA = window.QNA || {};

// Single-function module: Orchestrates match initialization, game loop, Socket.IO network sync, and modal lifecycle for QNA Boxing Clash.
window.QNA.openBoxingGame = function openBoxingGame(matchOptions) {
  const modal = window.QNA.createBoxingModal();
  modal.style.display = 'flex';

  const canvas = document.getElementById('qnaBoxingCanvas');
  canvas.width = 800;
  canvas.height = 480;
  const ctx = canvas.getContext('2d');

  const socket = window.QNA.initGameSocketClient();
  const state = window.QNA.initBoxingEngine(matchOptions);

  // Set names in HUD
  const p1NameEl = document.getElementById('boxingP1Name');
  const p2NameEl = document.getElementById('boxingP2Name');
  if (p1NameEl) p1NameEl.textContent = state.p1.name;
  if (p2NameEl) p2NameEl.textContent = state.p2.name;

  const statusBanner = document.getElementById('boxingStatusBanner');
  const statusTitle = document.getElementById('boxingStatusTitle');
  const statusSub = document.getElementById('boxingStatusSub');
  const rematchBtn = document.getElementById('btnBoxingRematch');
  const closeBtn = document.getElementById('btnBoxingClose');

  if (statusBanner) statusBanner.style.display = 'none';

  let animId = null;
  let cleanupControls = null;

  // Cleanup handler
  function stopAndClose() {
    if (animId) cancelAnimationFrame(animId);
    if (cleanupControls) cleanupControls();
    modal.style.display = 'none';
    if (socket && state.isMultiplayer) {
      socket.emit('qna:game:action-relay', { matchId: state.matchId, action: 'leave' });
    }
  }

  closeBtn.onclick = stopAndClose;
  rematchBtn.onclick = () => {
    stopAndClose();
    window.QNA.openBoxingGame(matchOptions);
  };

  // Keyboard and touch controls
  cleanupControls = window.QNA.handleBoxingControls(state, socket);

  // Remote action listener for online multiplayer
  if (state.isMultiplayer && socket) {
    socket.off('qna:game:remote-action');
    socket.on('qna:game:remote-action', (payload) => {
      if (!payload || payload.matchId !== state.matchId) return;
      const remotePlayer = payload.role === 'p1' ? state.p1 : state.p2;

      if (payload.action === 'move') {
        remotePlayer.x = payload.x;
        remotePlayer.vx = payload.vx;
        remotePlayer.guarding = payload.guarding;
        remotePlayer.state = payload.guarding ? 'guard' : (payload.vx !== 0 ? 'walk' : 'idle');
      } else if (payload.action === 'jab') {
        remotePlayer.state = 'jab';
        remotePlayer.stateTimer = 14;
        if (window.QNA.playGameSynthSound) window.QNA.playGameSynthSound('whoosh');
      } else if (payload.action === 'hook') {
        remotePlayer.state = 'hook';
        remotePlayer.stateTimer = 22;
        if (window.QNA.playGameSynthSound) window.QNA.playGameSynthSound('whoosh');
      } else if (payload.action === 'leave') {
        state.winner = `${state.myRole === 'p1' ? state.p1.name : state.p2.name} (Opponent left)`;
        state.active = false;
      }
    });
  }

  // Ring bell start sound
  if (window.QNA.playGameSynthSound) {
    window.QNA.playGameSynthSound('bell_ding');
  }

  // Main game loop
  function loop() {
    if (state.active) {
      if (state.isAiMatch) {
        window.QNA.updateBoxingAi(state);
      }
      window.QNA.updateBoxingPhysics(state);
    } else if (state.winner && statusBanner && statusBanner.style.display !== 'flex') {
      statusBanner.style.display = 'flex';
      statusTitle.textContent = state.winner.includes('Draw') ? 'DRAW!' : 'KNOCKOUT!';
      statusSub.textContent = `🏆 ${state.winner} WINS THE BOUT!`;
    }

    window.QNA.renderBoxingScene(ctx, state);
    animId = requestAnimationFrame(loop);
  }

  loop();
};

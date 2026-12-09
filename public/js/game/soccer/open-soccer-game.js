window.QNA = window.QNA || {};

// Single-function module: Orchestrates soccer match startup, network synchronization, game loop, and UI modal for QNA Soccer Showdown.
window.QNA.openSoccerGame = function openSoccerGame(matchOptions) {
  const modal = window.QNA.createSoccerModal();
  modal.style.display = 'flex';

  const canvas = document.getElementById('qnaSoccerCanvas');
  canvas.width = 800;
  canvas.height = 480;
  const ctx = canvas.getContext('2d');

  const socket = window.QNA.initGameSocketClient();
  const state = window.QNA.initSoccerEngine(matchOptions);

  // Set names in HUD
  const p1NameEl = document.getElementById('soccerP1Name');
  const p2NameEl = document.getElementById('soccerP2Name');
  if (p1NameEl) p1NameEl.textContent = state.p1.name;
  if (p2NameEl) p2NameEl.textContent = state.p2.name;

  const statusBanner = document.getElementById('soccerStatusBanner');
  const statusTitle = document.getElementById('soccerStatusTitle');
  const statusSub = document.getElementById('soccerStatusSub');
  const rematchBtn = document.getElementById('btnSoccerRematch');
  const closeBtn = document.getElementById('btnSoccerClose');
  const goalBanner = document.getElementById('soccerGoalBanner');

  if (statusBanner) statusBanner.style.display = 'none';
  if (goalBanner) goalBanner.style.display = 'none';

  let animId = null;
  let cleanupControls = null;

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
    window.QNA.openSoccerGame(matchOptions);
  };

  cleanupControls = window.QNA.handleSoccerControls(state, socket);

  // Multiplayer socket listener
  if (state.isMultiplayer && socket) {
    socket.off('qna:game:remote-action');
    socket.on('qna:game:remote-action', (payload) => {
      if (!payload || payload.matchId !== state.matchId) return;
      const remotePlayer = payload.role === 'p1' ? state.p1 : state.p2;

      if (payload.action === 'move') {
        remotePlayer.x = payload.x;
        remotePlayer.y = payload.y;
        remotePlayer.vx = payload.vx;
        remotePlayer.vy = payload.vy;
        remotePlayer.sprinting = Boolean(payload.sprinting);
      } else if (payload.action === 'kick') {
        remotePlayer.kickTimer = payload.kickType === 'lob' ? 14 : 12;
        remotePlayer.kickType = payload.kickType;
      } else if (payload.action === 'slide') {
        remotePlayer.sliding = 18;
        remotePlayer.vx = remotePlayer.facing * 9;
        remotePlayer.kickTimer = 16;
        remotePlayer.kickType = 'slide';
      } else if (payload.action === 'power_shot') {
        remotePlayer.kickTimer = 18;
        remotePlayer.kickType = 'power';
        remotePlayer.releasedPower = payload.power || 80;
      } else if (payload.action === 'leave') {
        state.winner = `${state.myRole === 'p1' ? state.p1.name : state.p2.name} (Opponent left)`;
        state.active = false;
      }
    });
  }

  // Whistle start sound
  if (window.QNA.playGameSynthSound) {
    window.QNA.playGameSynthSound('referee_whistle');
  }

  function loop() {
    if (state.active) {
      if (state.isAiMatch) {
        window.QNA.updateSoccerAi(state);
      }
      window.QNA.updateSoccerPhysics(state);
    } else if (state.winner && statusBanner && statusBanner.style.display !== 'flex') {
      statusBanner.style.display = 'flex';
      statusTitle.textContent = state.winner.includes('Draw') ? 'TIED MATCH!' : 'FULL TIME!';
      statusSub.textContent = `🏆 ${state.winner} WINS THE MATCH!`;
    }

    window.QNA.renderSoccerScene(ctx, state);
    animId = requestAnimationFrame(loop);
  }

  loop();
};

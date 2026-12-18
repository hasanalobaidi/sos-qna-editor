window.QNA = window.QNA || {};

// Single-function module: Displays the real-time online multiplayer matchmaking lobby and challenge dialog.
window.QNA.renderGameLobbyModal = function renderGameLobbyModal(game, onStartSoloVsAi, onMatchStart) {
  let modal = document.getElementById('qnaGameLobbyModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'qnaGameLobbyModal';
    modal.style.cssText = 'position:fixed;inset:0;z-index:9999999;display:none;align-items:center;justify-content:center;background:rgba(8,12,24,0.92);backdrop-filter:blur(10px);font-family:system-ui,-apple-system,sans-serif;';
    document.body.appendChild(modal);
  }

  const socket = window.QNA.initGameSocketClient();
  const gameTitles = {
    boxing: { title: '🥋 QNA Street Fighter Arena', icon: '🥋', sub: '2-Player Arcade Karate Fighting Championship (Ryu vs Ken)' },
    soccer: { title: '⚽ QNA FIFA Champions League', icon: '⚽', sub: '2-Player EA Sports FIFA Broadcast Soccer Match' }
  };
  const meta = gameTitles[game] || gameTitles.boxing;

  modal.innerHTML = `
    <div style="width:580px;max-width:92vw;background:#0d1527;border-radius:16px;border:2px solid #C5A059;box-shadow:0 20px 60px rgba(0,0,0,0.8);overflow:hidden;color:#fff;">
      <div style="padding:18px 24px;background:#101c42;border-bottom:2px solid #7A1F3D;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <h2 style="margin:0;font-size:20px;font-weight:900;color:#C5A059;display:flex;align-items:center;gap:10px;">
            <img src="/sos-qna-editor/public/qna-brand/qna-logo-white.png" alt="QNA" style="height:22px;width:auto;">
            ${meta.title}
          </h2>
          <div style="font-size:12px;opacity:0.8;margin-top:4px;">${meta.sub}</div>
        </div>
        <button id="btnLobbyClose" type="button" style="background:#7A1F3D;border:1px solid #C5A059;color:#fff;border-radius:8px;padding:6px 14px;font-weight:800;font-size:13px;cursor:pointer;">✕ Close</button>
      </div>

      <div style="padding:24px;">
        <!-- Solo / Virtual Player Option -->
        <div style="margin-bottom:24px;padding:16px;background:rgba(122,31,61,0.15);border:1px solid rgba(197,160,89,0.3);border-radius:12px;display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div style="font-weight:800;font-size:15px;color:#f8e71c;">🤖 Play Solo vs Computer (Virtual Player)</div>
            <div style="font-size:12px;opacity:0.75;margin-top:2px;">Instant practice match against an intelligent AI bot</div>
          </div>
          <button id="btnPlayVsAi" type="button" style="padding:10px 20px;background:linear-gradient(135deg, #7A1F3D 0%, #101c42 100%);color:#fff;border:1px solid #C5A059;border-radius:8px;font-weight:800;cursor:pointer;">Start vs AI ▶</button>
        </div>

        <!-- Online Players in Lobby -->
        <div style="font-size:14px;font-weight:800;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;">
          <span>🌐 Online Editors in Lobby:</span>
          <span id="lobbyCount" style="font-size:12px;color:#C5A059;">Connecting...</span>
        </div>
        <div id="lobbyPlayersList" style="min-height:120px;max-height:220px;overflow-y:auto;border:1px solid rgba(255,255,255,0.1);border-radius:8px;background:rgba(0,0,0,0.3);padding:8px;">
          <div style="padding:20px;text-align:center;font-size:13px;opacity:0.6;">Waiting for socket lobby...</div>
        </div>

        <!-- Incoming Challenge Banner -->
        <div id="lobbyChallengeAlert" style="display:none;margin-top:16px;padding:14px;background:#0f7a34;border-radius:10px;border:2px solid #fff;color:#fff;display:none;justify-content:space-between;align-items:center;">
          <div>
            <strong id="challengerNameText">Challenger</strong> wants to play a match with you!
          </div>
          <div style="display:flex;gap:8px;">
            <button id="btnAcceptChallenge" type="button" style="padding:6px 14px;background:#fff;color:#0f7a34;border:none;border-radius:6px;font-weight:800;cursor:pointer;">Accept ✔</button>
            <button id="btnDeclineChallenge" type="button" style="padding:6px 12px;background:rgba(0,0,0,0.4);color:#fff;border:none;border-radius:6px;font-weight:700;cursor:pointer;">Decline ✕</button>
          </div>
        </div>
      </div>
    </div>
  `;

  modal.style.display = 'flex';

  const closeBtn = modal.querySelector('#btnLobbyClose');
  const playAiBtn = modal.querySelector('#btnPlayVsAi');
  const listEl = modal.querySelector('#lobbyPlayersList');
  const countEl = modal.querySelector('#lobbyCount');
  const challengeAlert = modal.querySelector('#lobbyChallengeAlert');
  const challengerNameText = modal.querySelector('#challengerNameText');
  const acceptBtn = modal.querySelector('#btnAcceptChallenge');
  const declineBtn = modal.querySelector('#btnDeclineChallenge');

  let pendingChallengerSocketId = null;

  function closeModal() {
    modal.style.display = 'none';
    if (socket) socket.emit('qna:game:leave-lobby');
  }

  closeBtn.onclick = closeModal;

  playAiBtn.onclick = () => {
    closeModal();
    if (typeof onStartSoloVsAi === 'function') onStartSoloVsAi();
  };

  if (socket) {
    socket.emit('qna:game:join-lobby', { game });

    socket.off('qna:game:lobby-users');
    socket.on('qna:game:lobby-users', (data) => {
      if (!data || data.game !== game) return;
      const players = data.players || [];
      countEl.textContent = `${players.length} online`;

      const otherPlayers = players.filter(p => p.socketId !== socket.id);
      if (otherPlayers.length === 0) {
        listEl.innerHTML = `
          <div style="padding:28px 16px;text-align:center;font-size:13px;opacity:0.65;">
            No other colleagues are in this lobby right now.<br>
            You can challenge anyone as soon as they open the game, or click <strong>Play Solo vs Computer</strong> above!
          </div>
        `;
      } else {
        listEl.innerHTML = '';
        for (const p of otherPlayers) {
          const row = document.createElement('div');
          row.style.cssText = 'display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,0.08);';
          row.innerHTML = `
            <div>
              <div style="font-weight:700;font-size:14px;display:flex;align-items:center;gap:6px;">
                <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#22c55e;"></span>
                ${p.name}
              </div>
              <div style="font-size:11px;opacity:0.6;margin-left:14px;">${p.email}</div>
            </div>
            <button class="btn-challenge" style="padding:6px 14px;background:#7A1F3D;border:1px solid #C5A059;color:#fff;border-radius:6px;font-weight:700;font-size:12px;cursor:pointer;">⚔️ Challenge</button>
          `;
          const btn = row.querySelector('.btn-challenge');
          btn.onclick = () => {
            btn.disabled = true;
            btn.textContent = 'Challenging...';
            socket.emit('qna:game:challenge', { game, targetSocketId: p.socketId });
          };
          listEl.appendChild(row);
        }
      }
    });

    socket.off('qna:game:incoming-challenge');
    socket.on('qna:game:incoming-challenge', (inv) => {
      if (!inv || inv.game !== game) return;
      pendingChallengerSocketId = inv.fromSocketId;
      challengerNameText.textContent = inv.fromName || 'Colleague';
      challengeAlert.style.display = 'flex';
    });

    acceptBtn.onclick = () => {
      if (pendingChallengerSocketId) {
        socket.emit('qna:game:accept-match', { game, fromSocketId: pendingChallengerSocketId });
        challengeAlert.style.display = 'none';
      }
    };

    declineBtn.onclick = () => {
      challengeAlert.style.display = 'none';
      pendingChallengerSocketId = null;
    };

    socket.off('qna:game:match-start');
    socket.on('qna:game:match-start', (matchData) => {
      closeModal();
      if (typeof onMatchStart === 'function') {
        onMatchStart(matchData);
      }
    });
  }
};

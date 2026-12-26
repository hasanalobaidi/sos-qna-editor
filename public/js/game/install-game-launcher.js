window.QNA = window.QNA || {};

// Single-function module: Installs event listeners for Super QNA, Boxing Clash, and Soccer Showdown launchers.
window.QNA.installGameLauncher = function installGameLauncher() {
  if (window.QNA._gameLauncherInstalled) return;
  window.QNA._gameLauncherInstalled = true;

  // 1. Super QNA Adventure Launcher
  const launchBtn = document.getElementById('btnQnaGameLaunch');
  if (launchBtn) {
    launchBtn.addEventListener('click', () => {
      if (window.QNA?.editorProfile?.gameAccess !== true) return;
      if (typeof window.QNA.openGameOverlayModal === 'function') {
        window.QNA.openGameOverlayModal();
      }
    });
  }

  // 2. QNA Boxing Clash Launcher (Opens Matchmaking Lobby with Solo vs AI and Online 2P options)
  const boxingBtn = document.getElementById('btnQnaBoxingLaunch');
  if (boxingBtn) {
    boxingBtn.addEventListener('click', () => {
      if (window.QNA?.editorProfile?.gameAccess !== true) return;
      if (typeof window.QNA.renderGameLobbyModal === 'function') {
        window.QNA.renderGameLobbyModal(
          'boxing',
          () => {
            // Start Solo vs Virtual Player
            if (typeof window.QNA.openBoxingGame === 'function') {
              window.QNA.openBoxingGame({
                isMultiplayer: false,
                p1Name: (window.QNA.editorProfile && window.QNA.editorProfile.name) || 'Player (You)',
                p2Name: '🤖 QNA Virtual Boxer'
              });
            }
          },
          (matchData) => {
            // Start Online Multiplayer Match
            if (typeof window.QNA.openBoxingGame === 'function') {
              window.QNA.openBoxingGame({
                isMultiplayer: true,
                matchId: matchData.matchId,
                myRole: matchData.role,
                p1Name: matchData.p1Name,
                p2Name: matchData.p2Name
              });
            }
          }
        );
      }
    });
  }

  // 3. QNA Soccer Showdown Launcher (Opens Matchmaking Lobby with Solo vs AI and Online 2P options)
  const soccerBtn = document.getElementById('btnQnaSoccerLaunch');
  if (soccerBtn) {
    soccerBtn.addEventListener('click', () => {
      if (window.QNA?.editorProfile?.gameAccess !== true) return;
      if (typeof window.QNA.renderGameLobbyModal === 'function') {
        window.QNA.renderGameLobbyModal(
          'soccer',
          () => {
            // Start Solo vs Virtual Player
            if (typeof window.QNA.openSoccerGame === 'function') {
              window.QNA.openSoccerGame({
                isMultiplayer: false,
                p1Name: (window.QNA.editorProfile && window.QNA.editorProfile.name) || 'Player (You)',
                p2Name: '🤖 QNA Virtual Striker'
              });
            }
          },
          (matchData) => {
            // Start Online Multiplayer Match
            if (typeof window.QNA.openSoccerGame === 'function') {
              window.QNA.openSoccerGame({
                isMultiplayer: true,
                matchId: matchData.matchId,
                myRole: matchData.role,
                p1Name: matchData.p1Name,
                p2Name: matchData.p2Name
              });
            }
          }
        );
      }
    });
  }

  // Global ESC key to close active game overlays
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (window.QNA_GAME_ACTIVE && typeof window.QNA.closeGameOverlayModal === 'function') {
        window.QNA.closeGameOverlayModal();
      }
      const boxingClose = document.getElementById('btnBoxingClose');
      if (boxingClose) boxingClose.click();
      const soccerClose = document.getElementById('btnSoccerClose');
      if (soccerClose) soccerClose.click();
      const lobbyClose = document.getElementById('btnLobbyClose');
      if (lobbyClose) lobbyClose.click();
    }
  });

  // Apply initial visibility based on existing editorProfile
  if (typeof window.QNA.applyGameAccessVisibility === 'function') {
    window.QNA.applyGameAccessVisibility(window.QNA.editorProfile);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (window.QNA && typeof window.QNA.installGameLauncher === 'function') {
    window.QNA.installGameLauncher();
  }
});

window.QNA = window.QNA || {};

// Single-function module: Attaches keyboard listeners and virtual touch controls for Street Fighter moves (Punches, Kicks, Hadouken, Shoryuken).
window.QNA.handleBoxingControls = function handleBoxingControls(state, socket) {
  const keys = {};

  const keyHandler = (e, isDown) => {
    if (!state || !state.active) return;
    const player = state.myRole === 'p2' ? state.p2 : state.p1;
    if (player.state === 'ko' || player.state === 'hit') return;

    const code = e.code;
    keys[code] = isDown;

    // Movement
    if (code === 'KeyA' || code === 'ArrowLeft') {
      player.vx = isDown ? -4.5 : 0;
      if (isDown) player.state = 'walk';
      else if (player.state === 'walk') player.state = 'idle';
    } else if (code === 'KeyD' || code === 'ArrowRight') {
      player.vx = isDown ? 4.5 : 0;
      if (isDown) player.state = 'walk';
      else if (player.state === 'walk') player.state = 'idle';
    }

    // Defensive Guard
    if (code === 'KeyS' || code === 'ArrowDown') {
      player.guarding = isDown;
      if (isDown) {
        player.state = 'guard';
        player.vx = 0;
      } else if (player.state === 'guard') {
        player.state = 'idle';
      }
    }

    // Special & Normal Attacks (keydown only)
    if (isDown && player.stateTimer <= 0) {
      // 1. Hadouken Fireball (KeyU or Down+Forward+Punch shortcut)
      if (code === 'KeyU') {
        player.state = 'hadouken';
        player.stateTimer = 24;
        player.vx = 0;
        if (window.QNA.playGameSynthSound) window.QNA.playGameSynthSound('hadouken');

        // Launch Hadouken Projectile
        state.projectiles.push({
          owner: state.myRole,
          x: player.x + (player.facing === 1 ? player.width + 10 : -30),
          y: player.y + 40,
          vx: player.facing * 9,
          radius: 18,
          damage: 18,
          color: player.color === '#1d4ed8' ? '#38bdf8' : '#fb923c'
        });

        if (state.isMultiplayer && socket) {
          socket.emit('qna:game:action-relay', { matchId: state.matchId, action: 'hadouken', role: state.myRole });
        }
      }
      // 2. Shoryuken Rising Dragon Uppercut (KeyI)
      else if (code === 'KeyI') {
        player.state = 'shoryuken';
        player.stateTimer = 26;
        player.vy = -12;
        player.vx = player.facing * 4;
        if (window.QNA.playGameSynthSound) window.QNA.playGameSynthSound('shoryuken');

        if (state.isMultiplayer && socket) {
          socket.emit('qna:game:action-relay', { matchId: state.matchId, action: 'shoryuken', role: state.myRole });
        }
      }
      // 3. Normal Punch (KeyJ or KeyZ)
      else if (code === 'KeyJ' || code === 'KeyZ') {
        player.state = 'punch';
        player.stateTimer = 14;
        if (window.QNA.playGameSynthSound) window.QNA.playGameSynthSound('whoosh');
        if (state.isMultiplayer && socket) {
          socket.emit('qna:game:action-relay', { matchId: state.matchId, action: 'punch', role: state.myRole });
        }
      }
      // 4. Heavy Roundhouse Kick (KeyK or KeyX)
      else if (code === 'KeyK' || code === 'KeyX') {
        player.state = 'kick';
        player.stateTimer = 20;
        if (window.QNA.playGameSynthSound) window.QNA.playGameSynthSound('whoosh');
        if (state.isMultiplayer && socket) {
          socket.emit('qna:game:action-relay', { matchId: state.matchId, action: 'kick', role: state.myRole });
        }
      }
    }

    if (state.isMultiplayer && socket && (code === 'KeyA' || code === 'ArrowLeft' || code === 'KeyD' || code === 'ArrowRight' || code === 'KeyS' || code === 'ArrowDown')) {
      socket.emit('qna:game:action-relay', {
        matchId: state.matchId,
        action: 'move',
        role: state.myRole,
        x: player.x,
        vx: player.vx,
        guarding: player.guarding
      });
    }
  };

  const onKeyDown = (e) => {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
      e.preventDefault();
    }
    keyHandler(e, true);
  };
  const onKeyUp = (e) => keyHandler(e, false);

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  // Virtual touch controls
  const setupBtn = (id, onStart, onEnd) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.onmousedown = (e) => { e.preventDefault(); onStart(); };
    el.onmouseup = (e) => { e.preventDefault(); onEnd(); };
    el.ontouchstart = (e) => { e.preventDefault(); onStart(); };
    el.ontouchend = (e) => { e.preventDefault(); onEnd(); };
  };

  setupBtn('btnTouchBoxLeft', () => keyHandler({ code: 'ArrowLeft' }, true), () => keyHandler({ code: 'ArrowLeft' }, false));
  setupBtn('btnTouchBoxRight', () => keyHandler({ code: 'ArrowRight' }, true), () => keyHandler({ code: 'ArrowRight' }, false));
  setupBtn('btnTouchBoxGuard', () => keyHandler({ code: 'ArrowDown' }, true), () => keyHandler({ code: 'ArrowDown' }, false));
  setupBtn('btnTouchBoxJab', () => keyHandler({ code: 'KeyJ' }, true), () => keyHandler({ code: 'KeyJ' }, false));
  setupBtn('btnTouchBoxHook', () => keyHandler({ code: 'KeyK' }, true), () => keyHandler({ code: 'KeyK' }, false));
  setupBtn('btnTouchBoxHadouken', () => keyHandler({ code: 'KeyU' }, true), () => keyHandler({ code: 'KeyU' }, false));

  return function cleanup() {
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
  };
};

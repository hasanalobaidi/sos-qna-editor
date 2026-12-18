window.QNA = window.QNA || {};

// Single-function module: Attaches keyboard listeners and virtual touch controls for QNA FIFA Champions League.
window.QNA.handleSoccerControls = function handleSoccerControls(state, socket) {
  const keyHandler = (e, isDown) => {
    if (!state || !state.active) return;
    const player = state.myRole === 'p2' ? state.p2 : state.p1;

    const code = e.code;

    // Sprinting (Shift key)
    if (code === 'ShiftLeft' || code === 'ShiftRight') {
      player.sprinting = isDown;
    }

    // Horizontal Movement
    const baseSpeed = (player.sprinting && player.stamina > 15) ? 7.5 : 5.0;
    if (code === 'KeyA' || code === 'ArrowLeft') {
      player.vx = isDown ? -baseSpeed : 0;
    } else if (code === 'KeyD' || code === 'ArrowRight') {
      player.vx = isDown ? baseSpeed : 0;
    }

    // Jump / Header
    if (isDown && (code === 'KeyW' || code === 'ArrowUp' || code === 'Space') && player.grounded && player.sliding <= 0) {
      player.vy = -12.5;
      player.grounded = false;
      if (window.QNA.playGameSynthSound) window.QNA.playGameSynthSound('whoosh');
    }

    // Slide Tackle (KeyS or ArrowDown)
    if (isDown && (code === 'KeyS' || code === 'ArrowDown') && player.grounded && player.sliding <= 0) {
      player.sliding = 18;
      player.vx = player.facing * 9;
      player.kickTimer = 16;
      player.kickType = 'slide';
      if (window.QNA.playGameSynthSound) window.QNA.playGameSynthSound('whoosh');
      if (state.isMultiplayer && socket) {
        socket.emit('qna:game:action-relay', { matchId: state.matchId, action: 'slide', role: state.myRole });
      }
    }

    // Power Shot Charging (KeyL or KeyC)
    if (code === 'KeyL' || code === 'KeyC') {
      if (isDown) {
        player.chargingPower = true;
        const pGauge = document.getElementById('soccerPowerShotGauge');
        if (pGauge) pGauge.style.display = 'flex';
      } else if (player.chargingPower) {
        // Release power shot
        const chargePower = Math.min(100, Math.max(30, player.powerCharge || 0));
        player.chargingPower = false;
        player.powerCharge = 0;
        player.kickTimer = 18;
        player.kickType = 'power';
        player.releasedPower = chargePower;
        const pGauge = document.getElementById('soccerPowerShotGauge');
        if (pGauge) pGauge.style.display = 'none';
        if (window.QNA.playGameSynthSound) window.QNA.playGameSynthSound('powershot');
        if (state.isMultiplayer && socket) {
          socket.emit('qna:game:action-relay', { matchId: state.matchId, action: 'power_shot', power: chargePower, role: state.myRole });
        }
      }
    }

    // Standard Kicking Actions (KeyJ = Ground Strike, KeyK = Lob / Cross)
    if (isDown) {
      if ((code === 'KeyJ' || code === 'KeyZ') && player.kickTimer <= 0) {
        player.kickTimer = 12;
        player.kickType = 'low';
        if (state.isMultiplayer && socket) {
          socket.emit('qna:game:action-relay', { matchId: state.matchId, action: 'kick', kickType: 'low', role: state.myRole });
        }
      } else if ((code === 'KeyK' || code === 'KeyX') && player.kickTimer <= 0) {
        player.kickTimer = 14;
        player.kickType = 'lob';
        if (state.isMultiplayer && socket) {
          socket.emit('qna:game:action-relay', { matchId: state.matchId, action: 'kick', kickType: 'lob', role: state.myRole });
        }
      }
    }

    // Network Sync for Movement
    if (state.isMultiplayer && socket && (code === 'KeyA' || code === 'ArrowLeft' || code === 'KeyD' || code === 'ArrowRight' || code === 'KeyW' || code === 'ArrowUp' || code === 'Space' || code === 'ShiftLeft' || code === 'ShiftRight')) {
      socket.emit('qna:game:action-relay', {
        matchId: state.matchId,
        action: 'move',
        role: state.myRole,
        x: player.x,
        y: player.y,
        vx: player.vx,
        vy: player.vy,
        sprinting: player.sprinting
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

  // Virtual touch controls for mobile / tablet
  const setupBtn = (id, onStart, onEnd) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.onmousedown = (e) => { e.preventDefault(); onStart(); };
    el.onmouseup = (e) => { e.preventDefault(); onEnd(); };
    el.ontouchstart = (e) => { e.preventDefault(); onStart(); };
    el.ontouchend = (e) => { e.preventDefault(); onEnd(); };
  };

  setupBtn('btnTouchSocLeft', () => keyHandler({ code: 'ArrowLeft' }, true), () => keyHandler({ code: 'ArrowLeft' }, false));
  setupBtn('btnTouchSocRight', () => keyHandler({ code: 'ArrowRight' }, true), () => keyHandler({ code: 'ArrowRight' }, false));
  setupBtn('btnTouchSocSprint', () => keyHandler({ code: 'ShiftLeft' }, true), () => keyHandler({ code: 'ShiftLeft' }, false));
  setupBtn('btnTouchSocJump', () => keyHandler({ code: 'ArrowUp' }, true), () => keyHandler({ code: 'ArrowUp' }, false));
  setupBtn('btnTouchSocKick', () => keyHandler({ code: 'KeyJ' }, true), () => keyHandler({ code: 'KeyJ' }, false));
  setupBtn('btnTouchSocLob', () => keyHandler({ code: 'KeyK' }, true), () => keyHandler({ code: 'KeyK' }, false));
  setupBtn('btnTouchSocPower', () => keyHandler({ code: 'KeyL' }, true), () => keyHandler({ code: 'KeyL' }, false));

  return function cleanup() {
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
  };
};

window.QNA = window.QNA || {};

// Single-function module: Manages keyboard and touch inputs for Super QNA platformer.
window.QNA.handleGameKeyboardControls = function handleGameKeyboardControls(onJumpPress) {
  const controls = { left: false, right: false, up: false, jump: false };

  function handleKey(e, isDown) {
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'Space', 'KeyA', 'KeyD', 'KeyW'].includes(e.code)) {
      // Prevent browser scrolling while playing
      e.preventDefault();
    }
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') controls.left = isDown;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') controls.right = isDown;
    if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') {
      if (isDown && !controls.jump && typeof onJumpPress === 'function') {
        onJumpPress();
      }
      controls.jump = isDown;
      controls.up = isDown;
    }
  }

  const onKeyDown = (e) => handleKey(e, true);
  const onKeyUp = (e) => handleKey(e, false);

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  return {
    controls,
    cleanup: function () {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    }
  };
};

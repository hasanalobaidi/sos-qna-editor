window.QNA = window.QNA || {};

// Single-function module: Updates player kinematic physics, jumping, gravity, and camera tracking.
window.QNA.updateGamePlayerPhysics = function updateGamePlayerPhysics(player, controls, canvasWidth, canvasHeight, cameraX) {
  const GRAVITY = 0.55;
  const RUN_ACCEL = 0.65;
  const MAX_SPEED = 5.2;
  const FRICTION = 0.82;
  const JUMP_FORCE = -12.5;

  if (!player || player.dead) return cameraX;

  // Horizontal acceleration
  if (controls.left) {
    player.vx -= RUN_ACCEL;
    player.facingRight = false;
  } else if (controls.right) {
    player.vx += RUN_ACCEL;
    player.facingRight = true;
  } else {
    player.vx *= FRICTION;
    if (Math.abs(player.vx) < 0.1) player.vx = 0;
  }

  // Clamp speed
  player.vx = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, player.vx));

  // Jump initiation
  if (controls.jump && player.onGround && !player.jumpHeld) {
    player.vy = JUMP_FORCE;
    player.onGround = false;
    player.jumpHeld = true;
    if (window.QNA && typeof window.QNA.playGameSynthSound === 'function') {
      window.QNA.playGameSynthSound('jump');
    }
  }
  if (!controls.jump) {
    player.jumpHeld = false;
  }

  // Variable jump height: releasing early cuts upward momentum
  if (!controls.jump && player.vy < -4) {
    player.vy *= 0.6;
  }

  // Apply gravity
  player.vy += GRAVITY;
  if (player.vy > 14) player.vy = 14;

  // Track running distance for footstep animation
  if (player.onGround && Math.abs(player.vx) > 0.2) {
    player.animDistance = (player.animDistance || 0) + Math.abs(player.vx);
  }

  // Preliminary position update (collision solver will adjust)
  player.x += player.vx;
  player.y += player.vy;

  // Left boundary
  if (player.x < 0) {
    player.x = 0;
    player.vx = 0;
  }

  // Pit fall death
  if (player.y > canvasHeight + 100) {
    player.dead = true;
    if (window.QNA && typeof window.QNA.playGameSynthSound === 'function') {
      window.QNA.playGameSynthSound('gameover');
    }
  }

  // Smooth camera following player
  const targetCamX = Math.max(0, player.x - canvasWidth * 0.32);
  return cameraX + (targetCamX - cameraX) * 0.12;
};

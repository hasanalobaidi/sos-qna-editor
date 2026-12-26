window.QNA = window.QNA || {};

// Single-function module: Implements intelligent autonomous FIFA AI for the Virtual Pro player (sprinting, slide tackles, power shots).
window.QNA.updateSoccerAi = function updateSoccerAi(state) {
  if (!state || !state.active || !state.isAiMatch) return;

  const ai = state.p2;
  const ball = state.ball;
  const pitch = state.pitch;

  state.ai.reactionTimer = (state.ai.reactionTimer || 0) - 1;
  if (state.ai.reactionTimer > 0) return;

  state.ai.reactionTimer = 3; // Refresh AI decisions every 3 frames

  // Distance from AI to ball
  const dx = ball.x - (ai.x + ai.width / 2);
  const dy = ball.y - (ai.y + ai.height / 2);

  // Sprint when chasing loose balls or when stamina allows
  ai.sprinting = Math.abs(dx) > 120 && ai.stamina > 30;
  const moveSpeed = ai.sprinting ? 6.8 : 4.8;

  // Ball is in AI's defensive half
  if (ball.x > 360) {
    if (dx < -15) {
      ai.vx = -moveSpeed;
    } else if (dx > 25) {
      ai.vx = moveSpeed;
    } else {
      ai.vx = 0;
    }

    // Header / Jump if ball is in air near AI
    if (ball.y < ai.y && Math.abs(dx) < 60 && ai.grounded) {
      ai.vy = -12.5;
      ai.grounded = false;
      if (window.QNA.playGameSynthSound) window.QNA.playGameSynthSound('whoosh');
    }

    // Slide tackle interception if ball is rolling quickly past
    if (Math.abs(dx) < 70 && Math.abs(dy) < 30 && ball.y > 380 && ai.sliding <= 0 && Math.random() < 0.25) {
      ai.sliding = 18;
      ai.vx = -9;
      ai.kickTimer = 16;
      ai.kickType = 'slide';
      if (window.QNA.playGameSynthSound) window.QNA.playGameSynthSound('whoosh');
    }

    // Shoot / Clear toward opponent's goal (leftward)
    if (Math.abs(dx) < 55 && Math.abs(dy) < 55 && ai.kickTimer <= 0) {
      ai.kickTimer = 14;
      const dice = Math.random();
      if (dice < 0.25 && ball.x > 450) {
        ai.kickType = 'power';
        ai.releasedPower = 85;
      } else if (dice < 0.6) {
        ai.kickType = 'lob';
      } else {
        ai.kickType = 'low';
      }
    }
  } else {
    // Ball is far in opponent half: hold midfield position around x=500
    const homeX = 500;
    if (ai.x > homeX + 25) {
      ai.vx = -3.8;
    } else if (ai.x < homeX - 25) {
      ai.vx = 3.8;
    } else {
      ai.vx = 0;
    }
  }

  // Prevent AI from running into its own net
  if (ai.x > pitch.rightGoalX - 10) {
    ai.x = pitch.rightGoalX - 10;
    ai.vx = 0;
  }
};

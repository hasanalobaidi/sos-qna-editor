window.QNA = window.QNA || {};

// Single-function module: Resolves collisions between player, blocks, enemies, coins, and goal.
window.QNA.checkGameCollisions = function checkGameCollisions(player, blocks, coins, enemies, scorePops, gameState) {
  if (!player || player.dead) return;

  player.onGround = false;

  // 1. Blocks & Platforms Collision
  for (const b of blocks) {
    // Check bounding box overlap
    const px = player.x;
    const py = player.y;
    const pw = player.w;
    const ph = player.h;

    if (px + pw > b.x && px < b.x + b.w && py + ph > b.y && py < b.y + b.h) {
      if (b.type === 'goal') {
        // Reached the Broadcast Tower!
        if (!gameState.won) {
          gameState.won = true;
          gameState.score += 1000;
          if (window.QNA && typeof window.QNA.playGameSynthSound === 'function') {
            window.QNA.playGameSynthSound('win');
          }
          scorePops.push({ x: b.x + 30, y: b.y + 40, text: '+1000 NEWS FLASH!', life: 60 });
        }
        continue;
      }

      // Determine penetration depths
      const overlapLeft = (px + pw) - b.x;
      const overlapRight = (b.x + b.w) - px;
      const overlapTop = (py + ph) - b.y;
      const overlapBottom = (b.y + b.h) - py;

      const minOverlap = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom);

      if (minOverlap === overlapTop && player.vy >= 0) {
        // Landing on top of block
        player.y = b.y - ph;
        player.vy = 0;
        player.onGround = true;
      } else if (minOverlap === overlapBottom && player.vy < 0) {
        // Hitting block from below
        player.y = b.y + b.h;
        player.vy = 1;
        b.bounceY = -8;
        setTimeout(() => { b.bounceY = 0; }, 120);

        if (b.type === 'question' && !b.hit) {
          b.hit = true;
          gameState.score += 100;
          gameState.coins += 1;
          scorePops.push({ x: b.x + 16, y: b.y - 12, text: '+100', life: 40 });
          if (window.QNA && typeof window.QNA.playGameSynthSound === 'function') {
            window.QNA.playGameSynthSound('coin');
          }
        } else {
          if (window.QNA && typeof window.QNA.playGameSynthSound === 'function') {
            window.QNA.playGameSynthSound('bump');
          }
        }
      } else if (minOverlap === overlapLeft && player.vx > 0) {
        // Right side wall hit
        player.x = b.x - pw;
        player.vx = 0;
      } else if (minOverlap === overlapRight && player.vx < 0) {
        // Left side wall hit
        player.x = b.x + b.w;
        player.vx = 0;
      }
    }
  }

  // 2. Loose Coins Collection
  for (const c of coins) {
    if (c.collected) continue;
    if (player.x + player.w > c.x && player.x < c.x + 18 && player.y + player.h > c.y && player.y < c.y + 24) {
      c.collected = true;
      gameState.score += 50;
      gameState.coins += 1;
      scorePops.push({ x: c.x + 9, y: c.y - 10, text: '+50', life: 35 });
      if (window.QNA && typeof window.QNA.playGameSynthSound === 'function') {
        window.QNA.playGameSynthSound('coin');
      }
    }
  }

  // 3. Enemies Collision
  for (const en of enemies) {
    if (en.dead) continue;
    // Move enemy left
    en.x -= en.speed || 1.1;

    // Check collision with player
    const ex = en.x;
    const ey = en.y;
    const ew = 28;
    const eh = 24;

    if (player.x + player.w > ex + 4 && player.x < ex + ew - 4 &&
        player.y + player.h > ey + 4 && player.y < ey + eh) {
      // Stomping from above
      if (player.vy > 0 && player.y + player.h - player.vy <= ey + 10) {
        en.dead = true;
        en.squishTimer = 30;
        player.vy = -8.5; // Stomp bounce
        gameState.score += 200;
        scorePops.push({ x: ex + 14, y: ey - 10, text: '+200', life: 40 });
        if (window.QNA && typeof window.QNA.playGameSynthSound === 'function') {
          window.QNA.playGameSynthSound('stomp');
        }
      } else {
        // Player touched enemy
        player.dead = true;
        if (window.QNA && typeof window.QNA.playGameSynthSound === 'function') {
          window.QNA.playGameSynthSound('gameover');
        }
      }
    }
  }
};

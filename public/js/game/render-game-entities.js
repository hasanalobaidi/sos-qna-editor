window.QNA = window.QNA || {};

// Single-function module: Draws player character, spinning coins, obstacles, and score popups with proportional logos.
window.QNA.renderGameEntities = function renderGameEntities(ctx, cameraX, player, coins, enemies, scorePops, tick, logos) {
  ctx.save();
  ctx.translate(-cameraX, 0);

  const drawLogo = (typeof window.QNA.drawProportionalLogo === 'function')
    ? window.QNA.drawProportionalLogo
    : null;

  // 1. Render Spinning Coins with Proportional Anabi QNA Logo
  for (const c of coins) {
    if (c.collected) continue;
    const spinCos = Math.cos(tick * 0.08 + c.x * 0.01);
    const spinWidth = Math.max(3, Math.abs(spinCos) * 20);
    ctx.fillStyle = '#f8e71c';
    ctx.beginPath();
    ctx.ellipse(c.x + 10, c.y + 12, spinWidth / 2, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d49b10';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Embed Proportional Anabi QNA Logo inside rotating coin
    if (logos && logos.anabi && logos.anabi.complete && spinWidth > 10) {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(c.x + 10, c.y + 12, (spinWidth / 2) * 0.85, 11, 0, 0, Math.PI * 2);
      ctx.clip();
      const maxLogoW = spinWidth * 0.8;
      const maxLogoH = 15;
      if (drawLogo) {
        drawLogo(ctx, logos.anabi, c.x + 10 - maxLogoW / 2, c.y + 12 - maxLogoH / 2, maxLogoW, maxLogoH, 'center');
      }
      ctx.restore();
    } else if (spinWidth > 8) {
      ctx.fillStyle = '#8A1538';
      ctx.fillRect(c.x + 9, c.y + 6, 2, 8);
    }
  }

  // 2. Render Enemies / Deadline Bugs
  for (const en of enemies) {
    if (en.dead && en.squishTimer <= 0) continue;
    ctx.save();
    ctx.translate(en.x, en.y);
    if (en.dead) {
      // Squished flat
      ctx.fillStyle = '#a02334';
      ctx.fillRect(0, 18, 28, 8);
      ctx.fillStyle = '#000';
      ctx.font = 'bold 9px sans-serif';
      ctx.fillText('xx', 6, 25);
    } else {
      // Crawling Deadline Clock Bug
      const legWiggle = Math.sin(tick * 0.2) * 3;
      // Body
      ctx.fillStyle = '#8A1538';
      ctx.beginPath();
      ctx.arc(14, 12, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      // Clock face / Eyes
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(14, 12, 8, 0, Math.PI * 2);
      ctx.fill();
      // Clock hands
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(14, 12);
      ctx.lineTo(14, 7);
      ctx.moveTo(14, 12);
      ctx.lineTo(18, 12);
      ctx.stroke();
      // Little running shoes
      ctx.fillStyle = '#333';
      ctx.fillRect(2, 22, 8, 4 + legWiggle);
      ctx.fillRect(18, 22, 8, 4 - legWiggle);
    }
    ctx.restore();
  }

  // 3. Render Player (Super QNA News Runner)
  if (player && !player.dead) {
    ctx.save();
    ctx.translate(player.x, player.y);

    const facingRight = player.facingRight;
    if (!facingRight) {
      ctx.scale(-1, 1);
      ctx.translate(-player.w, 0);
    }

    const isAirborne = !player.onGround;
    const runFrame = Math.floor((player.animDistance || 0) / 10) % 4;

    // Head / Face
    ctx.fillStyle = '#fcd0a1'; // Skin
    ctx.fillRect(8, 6, 16, 14);

    // Maroon QNA News Cap
    ctx.fillStyle = '#7A1F3D';
    ctx.fillRect(6, 2, 20, 7);
    ctx.fillRect(16, 6, 10, 3); // Cap visor pointing forward
    // Cap Logo: Proportional White QNA logo on Maroon Cap
    let capLogoDrawn = false;
    if (logos && logos.white && drawLogo) {
      capLogoDrawn = drawLogo(ctx, logos.white, 8, 2, 8, 6, 'center');
    }
    if (!capLogoDrawn) {
      ctx.fillStyle = '#fff';
      ctx.fillRect(11, 3, 3, 4);
    }

    // Eyes
    ctx.fillStyle = '#000';
    ctx.fillRect(18, 10, 3, 4);

    // Blue QNA Jacket
    ctx.fillStyle = '#101c42';
    ctx.fillRect(6, 18, 18, 16);

    // Gold Press ID Badge / Mic
    ctx.fillStyle = '#f8e71c';
    ctx.fillRect(8, 22, 4, 6);
    // News Microphone held in hand
    ctx.fillStyle = '#555';
    ctx.fillRect(23, 20, 3, 8);
    ctx.fillStyle = '#7A1F3D';
    ctx.beginPath();
    ctx.arc(24.5, 19, 3.5, 0, Math.PI * 2);
    ctx.fill();

    // Legs / Running animation
    ctx.fillStyle = '#34495e';
    if (isAirborne) {
      // Jump pose
      ctx.fillRect(4, 34, 8, 6);
      ctx.fillRect(18, 30, 8, 6);
      ctx.fillStyle = '#8A1538';
      ctx.fillRect(2, 38, 10, 4);
      ctx.fillRect(18, 34, 10, 4);
    } else if (Math.abs(player.vx) > 0.3) {
      // Stride animation
      if (runFrame === 0 || runFrame === 2) {
        ctx.fillRect(7, 34, 6, 8);
        ctx.fillRect(17, 34, 6, 8);
      } else if (runFrame === 1) {
        ctx.fillRect(3, 33, 6, 9);
        ctx.fillRect(21, 35, 6, 7);
      } else {
        ctx.fillRect(11, 34, 6, 8);
        ctx.fillRect(15, 34, 6, 8);
      }
      ctx.fillStyle = '#8A1538';
      ctx.fillRect(runFrame === 1 ? 1 : 5, 41, 9, 3);
      ctx.fillRect(runFrame === 1 ? 21 : 16, 41, 9, 3);
    } else {
      // Idle stand
      ctx.fillRect(7, 34, 6, 8);
      ctx.fillRect(17, 34, 6, 8);
      ctx.fillStyle = '#8A1538';
      ctx.fillRect(5, 41, 9, 3);
      ctx.fillRect(16, 41, 9, 3);
    }

    ctx.restore();
  }

  // 4. Render Floating Score Popups
  ctx.save();
  ctx.font = 'bold 14px monospace';
  for (const sp of scorePops) {
    if (sp.life <= 0) continue;
    ctx.fillStyle = sp.color || '#f8e71c';
    ctx.globalAlpha = Math.max(0, sp.life / 35);
    ctx.fillText(sp.text, sp.x, sp.y);
  }
  ctx.restore();

  ctx.restore();
};

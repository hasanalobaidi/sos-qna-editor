window.QNA = window.QNA || {};

// Single-function module: Renders the vector Doha landscape background, ground, bricks, mystery blocks, and finish tower with proportional QNA logos.
window.QNA.renderGameTilemap = function renderGameTilemap(ctx, cameraX, canvasWidth, canvasHeight, blocks, clouds, bgImage, logos) {
  // 1. Pure Vector Doha Landscape (Twilight Arabian Sky, West Bay Towers, Museum of Islamic Art, Gulf Waters, Palm Trees)
  if (typeof window.QNA.renderVectorDohaLandscape === 'function') {
    window.QNA.renderVectorDohaLandscape(ctx, cameraX, canvasWidth, canvasHeight);
  } else {
    // Elegant Vector Fallback Sky
    const skyGrad = ctx.createLinearGradient(0, 0, 0, canvasHeight);
    skyGrad.addColorStop(0, '#0d1527');
    skyGrad.addColorStop(0.5, '#4a1226');
    skyGrad.addColorStop(1, '#c25a2b');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);
  }

  // 2. Subtle Night Shimmer Overlay to ensure platforming gameplay visibility
  const overlay = ctx.createLinearGradient(0, 0, 0, canvasHeight);
  overlay.addColorStop(0, 'rgba(10, 15, 30, 0.25)');
  overlay.addColorStop(0.7, 'rgba(122, 31, 61, 0.15)');
  overlay.addColorStop(1, 'rgba(10, 15, 30, 0.35)');
  ctx.fillStyle = overlay;
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  // 3. Floating Clouds
  ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
  if (Array.isArray(clouds)) {
    for (const c of clouds) {
      const cx = c.x - cameraX * 0.4;
      if (cx > -100 && cx < canvasWidth + 100) {
        ctx.beginPath();
        ctx.arc(cx, c.y, c.size, 0, Math.PI * 2);
        ctx.arc(cx + c.size * 0.7, c.y - c.size * 0.2, c.size * 0.8, 0, Math.PI * 2);
        ctx.arc(cx + c.size * 1.4, c.y, c.size * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // 4. Render Blocks (Bricks, Mystery [?], Media Pipes, Goal Tower)
  ctx.save();
  ctx.translate(-cameraX, 0);

  const drawLogo = (typeof window.QNA.drawProportionalLogo === 'function')
    ? window.QNA.drawProportionalLogo
    : null;

  for (const b of blocks) {
    if (b.x + b.w < cameraX - 50 || b.x > cameraX + canvasWidth + 50) continue;

    if (b.type === 'ground') {
      // Maroon brick ground with gold top highlight
      ctx.fillStyle = '#7A1F3D';
      ctx.fillRect(b.x, b.y, b.w, b.h);
      ctx.fillStyle = '#C5A059';
      ctx.fillRect(b.x, b.y, b.w, 4);
      // Brick grid accents
      ctx.strokeStyle = 'rgba(0,0,0,0.18)';
      ctx.lineWidth = 2;
      for (let bx = b.x; bx < b.x + b.w; bx += 32) {
        ctx.strokeRect(bx, b.y + 4, 32, b.h - 4);
      }
    } else if (b.type === 'brick') {
      // Breakable brick
      const bounceY = b.bounceY || 0;
      ctx.fillStyle = '#9b2c30';
      ctx.fillRect(b.x, b.y + bounceY, b.w, b.h);
      ctx.strokeStyle = '#f3c68f';
      ctx.lineWidth = 2;
      ctx.strokeRect(b.x, b.y + bounceY, b.w, b.h);
      ctx.fillStyle = '#6e1d20';
      ctx.fillRect(b.x + 3, b.y + bounceY + 3, b.w - 6, b.h - 6);
    } else if (b.type === 'question') {
      // Golden [?] Mystery block
      const bounceY = b.bounceY || 0;
      ctx.fillStyle = b.hit ? '#8c7b6b' : '#f5a623';
      ctx.fillRect(b.x, b.y + bounceY, b.w, b.h);
      ctx.strokeStyle = b.hit ? '#5a4f44' : '#fff';
      ctx.lineWidth = 2;
      ctx.strokeRect(b.x, b.y + bounceY, b.w, b.h);
      ctx.fillStyle = b.hit ? '#55473a' : '#fff';
      ctx.font = 'bold 20px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(b.hit ? '•' : '?', b.x + b.w / 2, b.y + bounceY + b.h / 2);
    } else if (b.type === 'pipe') {
      // News Media Pillar / Pipe
      ctx.fillStyle = '#101c42';
      ctx.fillRect(b.x, b.y, b.w, b.h);
      ctx.fillStyle = '#22387a';
      ctx.fillRect(b.x - 4, b.y, b.w + 8, 22);
      ctx.strokeStyle = '#C5A059';
      ctx.lineWidth = 2;
      ctx.strokeRect(b.x - 4, b.y, b.w + 8, 22);

      // Proportional White QNA Logo on Pipe
      let drawn = false;
      if (logos && logos.white && drawLogo) {
        drawn = drawLogo(ctx, logos.white, b.x + 2, b.y + 3, b.w - 4, 16, 'center');
      }
      if (!drawn) {
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('QNA', b.x + b.w / 2, b.y + 15);
      }
    } else if (b.type === 'goal') {
      // QNA Broadcast Satellite Tower (Finish Flagpole)
      ctx.fillStyle = '#C5A059';
      ctx.fillRect(b.x + 18, b.y, 6, b.h);
      // Gold finial ball
      ctx.beginPath();
      ctx.arc(b.x + 21, b.y, 10, 0, Math.PI * 2);
      ctx.fill();
      // Satellite Dish
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(b.x + 21, b.y + 35, 22, Math.PI * 0.7, Math.PI * 1.8);
      ctx.fill();

      // Broadcast waving banner (Maroon background with White QNA Logo)
      ctx.fillStyle = '#7A1F3D';
      ctx.fillRect(b.x + 24, b.y + 15, 64, 40);
      ctx.strokeStyle = '#C5A059';
      ctx.lineWidth = 2;
      ctx.strokeRect(b.x + 24, b.y + 15, 64, 40);

      // Proportional White QNA Logo on Finish Banner
      let bannerLogoDrawn = false;
      if (logos && logos.white && drawLogo) {
        bannerLogoDrawn = drawLogo(ctx, logos.white, b.x + 26, b.y + 17, 60, 36, 'center');
      }
      if (!bannerLogoDrawn) {
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('QNA', b.x + 56, b.y + 39);
      }

      // Tower Base Plinth with Proportional Anabi QNA Logo
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(b.x + 2, b.y + b.h - 36, 38, 32);
      ctx.strokeStyle = '#C5A059';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(b.x + 2, b.y + b.h - 36, 38, 32);

      if (logos && logos.anabi && drawLogo) {
        drawLogo(ctx, logos.anabi, b.x + 4, b.y + b.h - 34, 34, 28, 'center');
      }
    }
  }

  ctx.restore();
};

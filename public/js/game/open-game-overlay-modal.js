window.QNA = window.QNA || {};

// Single-function module: Opens the Super QNA arcade modal, prepares level data, and coordinates 3D intro and 2D gameplay loop.
window.QNA.openGameOverlayModal = function openGameOverlayModal() {
  const modal = window.QNA.createGameOverlayModal();
  modal.style.display = 'flex';
  window.QNA_GAME_ACTIVE = true;

  const canvas = document.getElementById('qnaGameCanvas');
  const introContainer = document.getElementById('qnaGame3dIntro');
  const banner = document.getElementById('qnaGameStatusBanner');
  const bannerTitle = document.getElementById('qnaGameStatusTitle');
  const bannerSub = document.getElementById('qnaGameStatusSub');
  const restartBtn = document.getElementById('btnGameRestart');
  const closeBtn = document.getElementById('btnGameClose');

  const scoreEl = document.getElementById('qnaGameScoreVal');
  const coinsEl = document.getElementById('qnaGameCoinsVal');
  const hiScoreEl = document.getElementById('qnaGameHiScoreVal');

  if (banner) banner.style.display = 'none';

  // Update Hi-Score in HUD
  const hiScore = window.QNA.getGameHighScore();
  if (hiScoreEl) hiScoreEl.textContent = String(hiScore).padStart(5, '0');

  // Setup Canvas
  const canvasConfig = window.QNA.initGameCanvasContext(canvas, 960, 540);
  const ctx = canvasConfig.ctx;
  const canvasW = canvasConfig.width;
  const canvasH = canvasConfig.height;

  // Preload Doha Landscape & QNA Logos
  const dohaBgImg = new Image();
  dohaBgImg.src = '/sos-qna-editor/public/images/doha-landscape-optimized.png';

  const qnaWhiteImg = new Image();
  qnaWhiteImg.src = '/sos-qna-editor/public/qna-brand/qna-logo-white.png';

  const qnaAnabiImg = new Image();
  qnaAnabiImg.src = '/sos-qna-editor/public/qna-brand/qna-logo-anabi.png';

  const logos = { white: qnaWhiteImg, anabi: qnaAnabiImg };

  // Level Generator
  function createLevel() {
    const blocks = [];
    const coins = [];
    const enemies = [];
    const scorePops = [];

    // Ground segments (with pit at 1400..1540)
    blocks.push({ type: 'ground', x: 0, y: 470, w: 1400, h: 70 });
    blocks.push({ type: 'ground', x: 1540, y: 470, w: 1800, h: 70 });

    // Pipes (News Media Pillars)
    blocks.push({ type: 'pipe', x: 500, y: 410, w: 56, h: 60 });
    blocks.push({ type: 'pipe', x: 920, y: 380, w: 56, h: 90 });
    blocks.push({ type: 'pipe', x: 1800, y: 390, w: 56, h: 80 });
    blocks.push({ type: 'pipe', x: 2400, y: 400, w: 56, h: 70 });

    // Question & Brick Blocks
    const qPositions = [240, 300, 360, 720, 780, 1100, 1160, 1220, 1650, 1950, 2100, 2550, 2610];
    qPositions.forEach((qx, idx) => {
      blocks.push({
        type: idx % 2 === 0 ? 'question' : 'brick',
        x: qx,
        y: 330,
        w: 36,
        h: 36,
        hit: false,
        bounceY: 0
      });
    });

    // Elevated Stairs Blocks
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j <= i; j++) {
        blocks.push({ type: 'brick', x: 2750 + i * 36, y: 470 - (j + 1) * 36, w: 36, h: 36 });
      }
    }

    // Goal: Broadcast Satellite Tower
    blocks.push({ type: 'goal', x: 3120, y: 190, w: 60, h: 280 });

    // Floating Coins
    [180, 300, 420, 640, 780, 1160, 1700, 1950, 2250, 2600].forEach(cx => {
      coins.push({ x: cx, y: 270, collected: false });
    });

    // Deadline Bug Enemies
    [430, 800, 1250, 1900, 2200, 2500].forEach(ex => {
      enemies.push({ x: ex, y: 444, speed: 1.1, dead: false, squishTimer: 0 });
    });

    // Clouds
    const clouds = [];
    for (let c = 0; c < 24; c++) {
      clouds.push({
        x: c * 220 + Math.random() * 80,
        y: 40 + Math.random() * 110,
        size: 26 + Math.random() * 20
      });
    }

    return { blocks, coins, enemies, scorePops, clouds };
  }

  let levelData = createLevel();
  let player = {
    x: 60,
    y: 410,
    w: 32,
    h: 44,
    vx: 0,
    vy: 0,
    onGround: true,
    facingRight: true,
    animDistance: 0,
    dead: false
  };

  let gameState = { score: 0, coins: 0, won: false, gameOver: false };
  let cameraX = 0;
  let tick = 0;

  // Touch controls binding
  const btnTouchLeft = document.getElementById('btnTouchLeft');
  const btnTouchRight = document.getElementById('btnTouchRight');
  const btnTouchJump = document.getElementById('btnTouchJump');

  // Keyboard controls
  if (window.QNA_GAME_CONTROLS_CLEANUP) {
    window.QNA_GAME_CONTROLS_CLEANUP();
  }
  const keyboard = window.QNA.handleGameKeyboardControls();
  window.QNA_GAME_CONTROLS_CLEANUP = keyboard.cleanup;

  if (btnTouchLeft) {
    btnTouchLeft.ontouchstart = () => { keyboard.controls.left = true; };
    btnTouchLeft.ontouchend = () => { keyboard.controls.left = false; };
  }
  if (btnTouchRight) {
    btnTouchRight.ontouchstart = () => { keyboard.controls.right = true; };
    btnTouchRight.ontouchend = () => { keyboard.controls.right = false; };
  }
  if (btnTouchJump) {
    btnTouchJump.ontouchstart = () => { keyboard.controls.jump = true; };
    btnTouchJump.ontouchend = () => { keyboard.controls.jump = false; };
  }

  function start2dGameLoop() {
    if (window.QNA_GAME_RAF_ID) {
      cancelAnimationFrame(window.QNA_GAME_RAF_ID);
    }

    function loop() {
      if (!window.QNA_GAME_ACTIVE) return;
      tick++;

      // 1. Physics update
      cameraX = window.QNA.updateGamePlayerPhysics(player, keyboard.controls, canvasW, canvasH, cameraX);

      // 2. Collision resolution
      window.QNA.checkGameCollisions(player, levelData.blocks, levelData.coins, levelData.enemies, levelData.scorePops, gameState);

      // 3. Render World & Entities
      window.QNA.renderGameTilemap(ctx, cameraX, canvasW, canvasH, levelData.blocks, levelData.clouds, dohaBgImg, logos);
      window.QNA.renderGameEntities(ctx, cameraX, player, levelData.coins, levelData.enemies, levelData.scorePops, tick, logos);

      // Update Popups lifetime
      for (const sp of levelData.scorePops) {
        sp.y -= 0.8;
        sp.life--;
      }

      // Update Enemy Squish timer
      for (const en of levelData.enemies) {
        if (en.dead && en.squishTimer > 0) en.squishTimer--;
      }

      // 4. Update HUD
      if (scoreEl) scoreEl.textContent = String(gameState.score).padStart(5, '0');
      if (coinsEl) coinsEl.textContent = '×' + String(gameState.coins).padStart(2, '0');

      // 5. Game Over / Win handling
      if (player.dead && !gameState.gameOver) {
        gameState.gameOver = true;
        window.QNA.saveGameHighScore(gameState.score);
        setTimeout(() => {
          if (banner && window.QNA_GAME_ACTIVE) {
            bannerTitle.textContent = '💀 GAME OVER';
            bannerTitle.style.color = '#ff4d4f';
            bannerSub.textContent = `Score: ${gameState.score} · QNA Coins: ${gameState.coins}`;
            banner.style.display = 'flex';
          }
        }, 600);
      } else if (gameState.won && !gameState.gameOver) {
        gameState.gameOver = true;
        window.QNA.saveGameHighScore(gameState.score);
        setTimeout(() => {
          if (banner && window.QNA_GAME_ACTIVE) {
            bannerTitle.textContent = '🏆 BREAKING NEWS PUBLISHED!';
            bannerTitle.style.color = '#f8e71c';
            bannerSub.textContent = `Congratulations! Reached Broadcast Tower · Score: ${gameState.score} · Coins: ${gameState.coins}`;
            banner.style.display = 'flex';
          }
        }, 900);
      }

      window.QNA_GAME_RAF_ID = requestAnimationFrame(loop);
    }

    window.QNA_GAME_RAF_ID = requestAnimationFrame(loop);
  }

  // Close button listener
  if (closeBtn) {
    closeBtn.onclick = () => window.QNA.closeGameOverlayModal();
  }

  // Restart button listener
  if (restartBtn) {
    restartBtn.onclick = () => {
      if (banner) banner.style.display = 'none';
      levelData = createLevel();
      player = {
        x: 60,
        y: 410,
        w: 32,
        h: 44,
        vx: 0,
        vy: 0,
        onGround: true,
        facingRight: true,
        animDistance: 0,
        dead: false
      };
      gameState = { score: 0, coins: 0, won: false, gameOver: false };
      cameraX = 0;
      start2dGameLoop();
    };
  }

  // Start 3D Intro Sequence
  window.QNA.play3dIntroAnimation(introContainer, () => {
    start2dGameLoop();
  });
};

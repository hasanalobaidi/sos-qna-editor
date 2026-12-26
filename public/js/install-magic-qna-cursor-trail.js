// ============================================================================
// QNA Post Editor — Slow Swimming Magic QNA Logos (Black & White Page Blur)
// Single-function file: Installs a requestAnimationFrame canvas-based QNA logo
// swimming effect. Triggers after 5 minutes of idle time, or immediately from the
// sidebar button. Logos float and swim in slow motion upright (no rotation).
// Turns the editor page Black & White + Blurred while active, with a smooth 1-second
// fade-out + unblur transition on mouse movement.
// ============================================================================

(function installMagicQnaCursorTrail() {
  if (window.QNA_MAGIC_TRAIL_INSTALLED) return;
  window.QNA_MAGIC_TRAIL_INSTALLED = true;

  // 1. Create fixed full-screen particle canvas overlay
  const canvas = document.createElement('canvas');
  canvas.id = 'qnaMagicCanvas';
  canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:99999;display:block;';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let dpr = window.devicePixelRatio || 1;

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });

  // 2. Preload transparent QNA emblem image
  const logoImg = new Image();
  logoImg.src = '/sos-qna-editor/public/qna-magic-logo-ui.png'; // v3.13.42: 160 px copy (drawn at 18–72 px); was the 1024 px / 128 KB original
  let logoLoaded = false;
  logoImg.onload = () => { logoLoaded = true; };

  // 3. Particle Pool & Configuration Parameters
  const particles = [];
  let mouseX = -100;
  let mouseY = -100;
  let idleTimer = null;
  let isIdleMagicActive = false;
  let fadeOutStartTime = 0;
  let isFadingOut = false;
  let isAnimationRunning = false;
  let spawnIntervalId = null;
  let dismissAllowedAt = 0;

  const IDLE_DELAY_MS = 300000;        // 5 minutes idle trigger
  const FADE_OUT_DURATION_MS = 1000;    // 1 second smooth fade out on mouse move
  // When the effect is started from the sidebar button the pointer is by definition
  // moving, so the very next mousemove would fade it out before a single logo was
  // visible. This grace period lets the effect actually play before any dismissal.
  const MANUAL_TRIGGER_GRACE_MS = 1500;
  const MAX_ACCUMULATED_PARTICLES = 100; // Capped strictly at 100 logos max

  // Spawn slow swimming particle directly from cursor location (upright logo angle, continuous motion)
  function spawnCursorSwimmingLogo(originX, originY) {
    if (particles.length >= MAX_ACCUMULATED_PARTICLES) return;

    const sizes = [18, 24, 32, 44, 58, 72];
    const size = sizes[Math.floor(Math.random() * sizes.length)];
    
    // Position: directly around mouse cursor location
    const spawnX = originX + (Math.random() - 0.5) * 80;
    const spawnY = originY + (Math.random() - 0.5) * 40;

    particles.push({
      x: spawnX,
      y: spawnY,
      swimSpeedY: Math.random() * 0.6 + 0.3,       // Slow gentle downward float speed
      swayAmp: Math.random() * 1.4 + 0.6,          // Amplitude of swimming sway
      sineOffset: Math.random() * Math.PI * 2,     // Unique swimming phase
      size: size,
      rotation: 0,                                 // Upright angle (no rotation or twisting)
      scale: 0.1,
      targetScale: 1.0 + (Math.random() - 0.5) * 0.2,
      sparkleHue: Math.random() < 0.35 ? 'gold' : 'maroon'
    });
  }

  // 4. 60fps Continuous Swimming Physics & Render Loop
  function renderLoop() {
    if (particles.length === 0 && !isIdleMagicActive) {
      ctx.clearRect(0, 0, width, height);
      isAnimationRunning = false;
      return;
    }

    ctx.clearRect(0, 0, width, height);

    // Calculate global 1-second fade out factor on mouse movement
    let globalFadeFactor = 1.0;
    if (isFadingOut) {
      const elapsed = Date.now() - fadeOutStartTime;
      globalFadeFactor = Math.max(0, 1 - (elapsed / FADE_OUT_DURATION_MS));
      if (elapsed >= FADE_OUT_DURATION_MS) {
        isFadingOut = false;
        isIdleMagicActive = false;
        particles.length = 0; // Clear all logos after 1s fade out
        document.body.classList.remove('qna-space-flight-active');
        if (spawnIntervalId) {
          clearInterval(spawnIntervalId);
          spawnIntervalId = null;
        }
      }
    }

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      // Smooth scale up on spawn
      if (p.scale < p.targetScale) {
        p.scale += (p.targetScale - p.scale) * 0.1;
      }

      // Continuous non-stop swimming motion
      p.y += p.swimSpeedY;
      p.x += Math.sin((p.y * 0.015) + p.sineOffset) * p.swayAmp;

      // Wrap around when swimming off the bottom of the screen (non-stop floating loop)
      if (p.y > height + p.size) {
        p.y = -p.size;
        p.x = Math.random() * width;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      // Maintained upright in original angle (0° rotation)
      ctx.globalAlpha = globalFadeFactor;

      const drawWidth = p.size * p.scale;
      const drawHeight = p.size * p.scale;

      if (logoLoaded) {
        ctx.shadowColor = p.sparkleHue === 'gold' ? '#f0d7a8' : '#8a1538';
        ctx.shadowBlur = 8;
        ctx.drawImage(logoImg, -drawWidth / 2, -drawHeight / 2, drawWidth, drawHeight);
      } else {
        ctx.fillStyle = p.sparkleHue === 'gold' ? '#f0d7a8' : '#8a1538';
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(0, 0, drawWidth / 2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    requestAnimationFrame(renderLoop);
  }

  function startAnimationLoop() {
    if (!isAnimationRunning) {
      isAnimationRunning = true;
      requestAnimationFrame(renderLoop);
    }
  }

  // 5. Start Slow Swimming Magic Mode (with Black & White + Blur editor page filter)
  function startIdleMagicMode() {
    if (isIdleMagicActive && !isFadingOut) return;
    isIdleMagicActive = true;
    isFadingOut = false;

    // Apply Black & White + Blur filter to editor page
    document.body.classList.add('qna-space-flight-active');

    // Spawn loop: logos spawn from cursor location and swim non-stop across screen
    if (spawnIntervalId) clearInterval(spawnIntervalId);
    spawnIntervalId = setInterval(() => {
      if (isIdleMagicActive && !isFadingOut && particles.length < MAX_ACCUMULATED_PARTICLES) {
        const posX = mouseX > 0 ? mouseX : width / 2;
        const posY = mouseY > 0 ? mouseY : height / 2;

        spawnCursorSwimmingLogo(posX, posY);
        spawnCursorSwimmingLogo(posX, posY);
        startAnimationLoop();
      }
    }, 200);
  }

  // v3.14.93 (Hasan, 2026-12-01): during the National Day dates (10–20 Dec) the 5-minute idle screen is the
  // National Day splash instead of the swimming logos (outside the dates, or no splash: logos as before).
  const startIdleScreen = () => {
    // v3.14.165 (Hasan: the splash showed again after switching to an archive): a hidden tab is not «idle» — the timer
    // ran on while the user worked in an archive tab, so the splash / logos were waiting on return. Wait, re-arm instead.
    if (document.hidden) { if (idleTimer) clearTimeout(idleTimer); idleTimer = setTimeout(startIdleScreen, IDLE_DELAY_MS); return; }
    if (window.QNA && window.QNA.showNationalDaySplash && window.QNA.showNationalDaySplash('idle')) return;
    startIdleMagicMode();
  };

  // 6. Reset Idle Timer & 1-Second Smooth Disappear + Unblur on Mouse Movement
  function resetIdleTimer(e) {
    if (e && e.clientX) {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }

    // If swimming logos are active, start 1-second smooth fade out + unblur on mouse move
    if (isIdleMagicActive && !isFadingOut && Date.now() >= dismissAllowedAt) {
      isFadingOut = true;
      fadeOutStartTime = Date.now();
      document.body.classList.remove('qna-space-flight-active'); // Triggers CSS 1s smooth unblur & color restoral
    }

    // Reset 30-second idle timer
    if (idleTimer) clearTimeout(idleTimer);
    idleTimer = setTimeout(startIdleScreen, IDLE_DELAY_MS);
  }

  window.addEventListener('mousemove', resetIdleTimer, { passive: true });
  window.addEventListener('scroll', resetIdleTimer, { passive: true });
  window.addEventListener('keydown', resetIdleTimer, { passive: true });
  // v3.14.165 — coming back to the editor tab starts a fresh 5-minute idle wait.
  document.addEventListener('visibilitychange', () => { if (!document.hidden) resetIdleTimer(); });

  // Initial 30s idle timer kick-off
  idleTimer = setTimeout(startIdleScreen, IDLE_DELAY_MS);

  // 7. Manual Button Trigger
  // Both entry points open a short grace window first, otherwise the mousemove
  // that accompanies the click would immediately fade the effect back out.
  window.QNA = window.QNA || {};
  window.QNA.triggerMagicQnaTrail = function() {
    dismissAllowedAt = Date.now() + MANUAL_TRIGGER_GRACE_MS;
    startIdleMagicMode();
  };

  document.addEventListener('DOMContentLoaded', () => {
    const magicBtn = document.getElementById('btnQnaMagicTrail');
    if (magicBtn) {
      magicBtn.addEventListener('click', () => {
        // v3.14.93 (Hasan, 2026-12-01): «QND 2026» button shows the National Day splash; logos only as fallback
        if (window.QNA.showNationalDaySplash && window.QNA.showNationalDaySplash('button')) return;
        window.QNA.triggerMagicQnaTrail();
      });
    }
  });
})();

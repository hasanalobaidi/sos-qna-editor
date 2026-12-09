// Waits for `count` animation frames on `win` when the editor tab is visible,
// while falling back cleanly (synchronous layout flush + unthrottled MessageChannel
// task turn) whenever the tab is in the background (`document.hidden`) or becomes
// hidden/occluded mid-export — preventing Chrome's 0-fps background `requestAnimationFrame`
// suspension from freezing multi-image exports when staff switch tabs.
window.QNA = window.QNA || {};

window.QNA.waitExportAnimationFrames = function waitExportAnimationFrames(win, count = 2) {
  const targetWin = (win && typeof win === 'object') ? win : window;
  const frames = Math.max(0, Math.floor(Number(count) || 0));
  if (frames <= 0) return Promise.resolve();

  const topDoc = (typeof document !== 'undefined' && document) ? document : null;
  let frameDoc = null;
  try {
    frameDoc = (targetWin && targetWin.document) ? targetWin.document : null;
  } catch (_) {
    frameDoc = null;
  }

  const isHiddenNow = () => Boolean(
    (topDoc && (topDoc.hidden || topDoc.visibilityState === 'hidden'))
    || (frameDoc && (frameDoc.hidden || frameDoc.visibilityState === 'hidden'))
  );

  const flushLayout = () => {
    try {
      if (frameDoc && frameDoc.documentElement) void frameDoc.documentElement.offsetHeight;
      const canvasEl = frameDoc && frameDoc.getElementById && frameDoc.getElementById('canvas');
      if (canvasEl) void canvasEl.offsetHeight;
      if (topDoc && topDoc.documentElement) void topDoc.documentElement.offsetHeight;
    } catch (_) {}
  };

  const yieldTaskTurn = (cb) => {
    if (typeof MessageChannel === 'function') {
      try {
        const channel = new MessageChannel();
        channel.port1.onmessage = () => {
          channel.port1.onmessage = null;
          cb();
        };
        channel.port2.postMessage(0);
        return;
      } catch (_) {}
    }
    setTimeout(cb, 0);
  };

  const finishHidden = (remainingTurns, done) => {
    flushLayout();
    const nextTurn = (left) => {
      if (left <= 0) {
        flushLayout();
        done();
        return;
      }
      yieldTaskTurn(() => {
        flushLayout();
        nextTurn(left - 1);
      });
    };
    nextTurn(Math.max(1, remainingTurns));
  };

  if (isHiddenNow()) {
    return new Promise((resolve) => {
      finishHidden(frames, resolve);
    });
  }

  return new Promise((resolve) => {
    let settled = false;
    let rafId = null;
    let rafOwner = targetWin;
    let fallbackTimer = null;
    let remainingFrames = frames;

    const cancelPendingRaf = () => {
      if (rafId === null) return;
      try {
        const caf = (rafOwner && typeof rafOwner.cancelAnimationFrame === 'function')
          ? rafOwner.cancelAnimationFrame.bind(rafOwner)
          : (typeof cancelAnimationFrame === 'function' ? cancelAnimationFrame : null);
        if (caf) caf(rafId);
      } catch (_) {}
      rafId = null;
    };

    const cleanup = () => {
      cancelPendingRaf();
      if (fallbackTimer !== null) {
        clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }
      if (topDoc && typeof topDoc.removeEventListener === 'function') {
        topDoc.removeEventListener('visibilitychange', onVisibilityChange);
      }
    };

    const settle = () => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve();
    };

    const onVisibilityChange = () => {
      if (settled || !isHiddenNow()) return;
      cancelPendingRaf();
      if (fallbackTimer !== null) {
        clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }
      finishHidden(remainingFrames, settle);
    };

    if (topDoc && typeof topDoc.addEventListener === 'function') {
      topDoc.addEventListener('visibilitychange', onVisibilityChange);
    }

    // Also guard against OS window minimization / occlusion where Chrome pauses RAF
    // without toggling document.hidden: normal 2 frames take ~33ms, so 180ms+ never fires on normal visible tabs.
    fallbackTimer = setTimeout(() => {
      if (settled) return;
      cancelPendingRaf();
      finishHidden(1, settle);
    }, Math.max(180, frames * 90));

    const scheduleRaf = (cb) => {
      try {
        if (targetWin && typeof targetWin.requestAnimationFrame === 'function') {
          rafOwner = targetWin;
          return targetWin.requestAnimationFrame(cb);
        }
      } catch (_) {}
      if (typeof requestAnimationFrame === 'function') {
        rafOwner = window;
        return requestAnimationFrame(cb);
      }
      return null;
    };

    const step = () => {
      if (settled) return;
      if (isHiddenNow()) {
        finishHidden(remainingFrames, settle);
        return;
      }
      if (remainingFrames <= 0) {
        settle();
        return;
      }
      rafId = scheduleRaf(() => {
        rafId = null;
        remainingFrames -= 1;
        step();
      });
      if (rafId === null) {
        finishHidden(remainingFrames, settle);
      }
    };

    step();
  });
};

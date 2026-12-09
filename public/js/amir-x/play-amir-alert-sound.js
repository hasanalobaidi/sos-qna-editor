window.QNA = window.QNA || {};

// A short two-tone chime, synthesised rather than loaded from a file: no asset to ship, no
// request to fail, and nothing to go missing from the cloud build.
//
// Browsers refuse to make sound until the user has interacted with the page. That refusal is
// caught and ignored - an alert that cannot be heard must still be SEEN, so the banner never
// depends on this succeeding.
window.QNA.playAmirAlertSound = function playAmirAlertSound() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return false;
    const ctx = new Ctx();
    if (ctx.state === 'suspended' && typeof ctx.resume === 'function') ctx.resume();

    [[880, 0], [1174, 0.16]].forEach(([freq, at]) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      // Eased down rather than cut, because an abruptly stopped tone clicks.
      gain.gain.setValueAtTime(0.0001, ctx.currentTime + at);
      gain.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + at + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + at + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + at);
      osc.stop(ctx.currentTime + at + 0.24);
    });

    setTimeout(() => { try { ctx.close(); } catch (_) { /* already closed */ } }, 1200);
    return true;
  } catch (_) {
    return false;
  }
};

window.QNA = window.QNA || {};

// Short two-tone chime for an incoming chat message, synthesized with WebAudio
// so no audio asset is needed. A single AudioContext is reused. Browsers may
// block audio until the user has interacted with the page; failures are ignored.
window.QNA.playChatNotificationSound = function playChatNotificationSound() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!window.QNA._chatAudioCtx) window.QNA._chatAudioCtx = new Ctx();
    const ctx = window.QNA._chatAudioCtx;
    if (ctx.state === 'suspended' && ctx.resume) ctx.resume();
    const now = ctx.currentTime;
    [880, 1174].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t = now + i * 0.14;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.14);
    });
  } catch (err) {
    // audio is best-effort
  }
};

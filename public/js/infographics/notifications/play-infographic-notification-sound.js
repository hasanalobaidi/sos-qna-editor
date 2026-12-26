window.QNA = window.QNA || {};

// Plays a soft 3-tone chime for an incoming infographic archive addition.
// Synthesized via Web Audio API so no external audio asset is required and failures are caught quietly.
window.QNA.playInfographicNotificationSound = function playInfographicNotificationSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    if (!window.QNA._infographicAudioCtx) {
      window.QNA._infographicAudioCtx = new AudioCtx();
    }
    const ctx = window.QNA._infographicAudioCtx;
    if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    // Ascending melodic triad: C5 (523Hz), E5 (659Hz), G5 (784Hz)
    const notes = [
      { freq: 523.25, time: 0, dur: 0.16 },
      { freq: 659.25, time: 0.11, dur: 0.16 },
      { freq: 783.99, time: 0.22, dur: 0.26 }
    ];

    notes.forEach(note => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, now + note.time);

      const start = now + note.time;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.22, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + note.dur);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + note.dur + 0.02);
    });

    return true;
  } catch (_) {
    return false;
  }
};

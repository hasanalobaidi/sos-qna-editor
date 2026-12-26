// v3.10.84 — Progress inside the generator preview while an image is being made (Hasan: show progress
// with a timer). Covers the preview with a spinner, the elapsed time (m:ss) and the current step:
// checking official sources → generating → finishing, estimated from the elapsed time because the
// server answers once at the end. Returns { stop() } — stop removes the overlay and the timer.
// options: { container (the preview box), checkingSources (boolean), expectedSeconds?, workingText? (v3.14.211) }
function startAiBackgroundProgress(options) {
  const opts = options || {};
  const container = opts.container;
  if (!container) { console.warn('[QNA] ai-background progress: preview missing'); return { stop() {} }; }
  const expected = Math.max(20, Number(opts.expectedSeconds) || (opts.checkingSources ? 75 : 45));
  const overlay = document.createElement('div');
  overlay.className = 'ai-bg-gen__progress';
  overlay.id = 'aiBgProgress';
  const spinner = document.createElement('div');
  spinner.className = 'ai-bg-gen__progress-spinner';
  const time = document.createElement('div');
  time.className = 'ai-bg-gen__progress-time';
  time.id = 'aiBgProgressTime';
  const step = document.createElement('div');
  step.className = 'ai-bg-gen__progress-step';
  const bar = document.createElement('div');
  bar.className = 'ai-bg-gen__progress-bar';
  const fill = document.createElement('span');
  bar.appendChild(fill);
  overlay.append(spinner, time, step, bar);
  container.appendChild(overlay);
  const started = Date.now();
  const tick = () => {
    const seconds = Math.floor((Date.now() - started) / 1000);
    time.textContent = `⏳ ${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
    let text = opts.workingText || 'جارٍ توليد الصورة…';
    if (opts.checkingSources && seconds < 15) text = 'التحقق من المصادر الرسمية والصور الرسمية…';
    else if (seconds > expected) text = 'يستغرق أطول من المعتاد — ما زال العمل جارياً…';
    else if (seconds > expected * 0.75) text = 'اللمسات الأخيرة…';
    step.textContent = text;
    // Eases towards 95 % and never claims to be finished before the answer arrives.
    fill.style.width = `${Math.min(95, Math.round(95 * (1 - Math.exp(-seconds / (expected / 2)))))}%`;
  };
  tick();
  const timer = setInterval(tick, 500);
  return {
    stop() {
      clearInterval(timer);
      overlay.remove();
    }
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.startAiBackgroundProgress = startAiBackgroundProgress;
}
if (typeof module !== 'undefined' && module.exports) module.exports = startAiBackgroundProgress;

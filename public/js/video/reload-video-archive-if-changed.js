window.QNA = window.QNA || {};

// v3.13.39 — The video archive page used to rebuild every video player every 60 s. Each rebuild made the browser
// ask the server for every MP4 again (≈10 MB files, Render bandwidth bill — Hasan, 3 Nov 2026). Now the 60 s
// tick downloads only the small list (≈3 KB) and rebuilds the page ONLY when the list really changed (a new,
// deleted, approved or re-rendered video, a changed notification state…). Same result on screen, same timing.
// On any error it falls back to the old behaviour (rebuild), so the page never gets stuck.
// One function per file (QNA rule).
window.QNA.reloadVideoArchiveIfChanged = async function reloadVideoArchiveIfChanged(url, reload) {
  if (typeof reload !== 'function') { console.warn('[QNA video] reloadVideoArchiveIfChanged: reload missing'); return false; }
  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) { reload(); return true; }
    const data = await res.json();
    // remainingMs changes every second (trash countdown) — it is not a change of the list itself.
    const signature = url + '|' + JSON.stringify(data, (key, value) => (key === 'remainingMs' ? undefined : value));
    const previous = window.QNA.videoArchiveListSignature;
    window.QNA.videoArchiveListSignature = signature;
    if (previous === signature) return false;
    reload();
    return true;
  } catch (_) {
    reload();
    return true;
  }
};

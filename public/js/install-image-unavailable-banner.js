window.QNA = window.QNA || {};

// Keeps the "الصورة غير متوفرة" (#imageUnavailableMsg) banner in sync with the photo
// thumbnail (#thumb) with permanent listeners, replacing the old one-shot onerror/onload
// handlers in load-archived-post.js that leaked: after a successful load the stale onerror
// stayed attached, so any later `thumb.src = ''` (reset, remove, image switch) fired it and
// the banner stuck visible in every state.
// Rules:
// - every successful thumbnail load hides the banner;
// - a load error shows it ONLY while a real image URL is active (state.imageUrl set) —
//   errors from clearing the src are ignored, so the explicit "purged archive image"
//   banner set by load-archived-post.js is not overridden either.
window.QNA.installImageUnavailableBanner = function installImageUnavailableBanner() {
  const thumb = document.getElementById('thumb');
  const msg = document.getElementById('imageUnavailableMsg');
  if (!thumb || !msg) return;

  thumb.addEventListener('load', () => {
    msg.hidden = true;
  });

  thumb.addEventListener('error', () => {
    const hasActiveImage = !!(window.state && window.state.imageUrl);
    if (!hasActiveImage) return; // src was cleared programmatically — not a missing image
    thumb.style.display = 'none';
    msg.hidden = false;
  });
};

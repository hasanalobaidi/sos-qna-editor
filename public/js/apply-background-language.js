// Swaps in an English background asset on templates whose QNA mark is baked
// into the background image.
//
// Six templates (post, amir-post, amir-post-grey, amir-call-post,
// excellency-call-post, phone-call-post) have no logo element at all — the mark
// is painted into background.png. There is nothing for CSS to move, so English
// needs its own artwork with the mark already on the left.
//
// The swap is probe-then-apply, never apply-then-hope: the English file is
// loaded into a detached Image first and the visible background is only
// repointed once that load succeeds. A template with no English asset yet keeps
// its Arabic background and renders exactly as it does today, so this can ship
// before any artwork exists and each file starts working the moment it is
// dropped in. A failed probe is remembered so a missing asset is not re-fetched
// on every language flip.
//
// Naming convention for the artwork: alongside `background.png`, add
// `background-en.png` in the same folder (same size, same everything, mark
// mirrored). The extension is taken from whatever the template already uses.
const englishBackgroundProbes = {};

function applyBackgroundLanguage(contentLang) {
  const canvasBackgrounds = document.querySelectorAll('.canvas-bg');
  if (!canvasBackgrounds.length) return;

  canvasBackgrounds.forEach(img => {
    // Remember the authored source once, so Arabic can always be restored
    // exactly rather than reconstructed.
    if (!img.dataset.bgDefault) img.dataset.bgDefault = img.getAttribute('src') || '';
    const original = img.dataset.bgDefault;
    if (!original) return;

    if (!window.QNA.isLtrContent(contentLang)) {
      if (img.getAttribute('src') !== original) img.setAttribute('src', original);
      return;
    }

    const englishSource = original.replace(/(\.[a-z0-9]+)(\?.*)?$/i, '-en$1$2');
    if (englishBackgroundProbes[englishSource] === false) return;   // known missing
    if (englishBackgroundProbes[englishSource] === true) {
      img.setAttribute('src', englishSource);
      return;
    }

    const probe = new Image();
    probe.onload = () => {
      englishBackgroundProbes[englishSource] = true;
      if (window.QNA.isLtrContent(window.QNA.contentLang)) {
        img.setAttribute('src', englishSource);
      }
    };
    probe.onerror = () => {
      // No English artwork for this template yet — keep the Arabic background.
      englishBackgroundProbes[englishSource] = false;
    };
    probe.src = englishSource;
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyBackgroundLanguage = applyBackgroundLanguage;
}

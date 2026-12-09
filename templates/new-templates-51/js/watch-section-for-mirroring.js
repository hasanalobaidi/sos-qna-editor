// Section changes (colored <-> gray) rewrite the QNA mark's offset and size, so
// a mirror calculated for one section is wrong for the other.
//
// Rather than adding a call into set-section.js - which would mean editing an
// existing function to serve a new concern - this watches the canvas class list
// and re-mirrors whenever it changes. set-section.js stays unaware that
// mirroring exists.
window.QNA.watchSectionForMirroring = function watchSectionForMirroring() {
  const canvas = document.getElementById('canvas');
  if (!canvas || typeof MutationObserver !== 'function') return;

  const observer = new MutationObserver(() => {
    if (window.QNA.isLtrContent(window.QNA.contentLang)) {
      window.QNA.applyMirroredQnaLogo(window.QNA.contentLang);
    }
  });

  observer.observe(canvas, { attributes: true, attributeFilter: ['class'] });
};

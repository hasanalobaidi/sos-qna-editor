window.QNA = window.QNA || {};

// v3.10.48 — keeps «اختيار» in the «الانفوجرافيك» menu while the Post section is active.
// Waits for the menu (drawn by installInfographicsDropdown), then re-checks on menu/template
// changes and every 700 ms (templates can also change from the archive, Amir X, etc.).
window.QNA.installInfographicsSectionPlaceholder = function installInfographicsSectionPlaceholder() {
  if (window.QNA.infographicsSectionPlaceholderInstalled) return;
  if (typeof window.QNA.syncInfographicsSectionPlaceholder !== 'function') {
    console.warn('[QNA] syncInfographicsSectionPlaceholder missing');
    return;
  }
  let tries = 0;
  const wire = () => {
    const select = document.getElementById('infographicSectionSelect');
    if (!select) {
      tries += 1;
      if (tries === 80) console.warn('[QNA] #infographicSectionSelect not found — «اختيار» placeholder not installed');
      if (tries < 80) setTimeout(wire, 250);
      return;
    }
    window.QNA.infographicsSectionPlaceholderInstalled = true;
    const sync = () => window.QNA.syncInfographicsSectionPlaceholder();
    let lastTemplate = (window.state && window.state.template) || '';
    // «الرياضة» opens a competition menu without loading a template yet, so it must stay shown.
    // The other sections load a template at once (or show «قيد التجهيز»), so no flag is needed.
    select.addEventListener('change', () => {
      if (select.value === 'sports') select.dataset.qnaSectionChosen = '1';
      else delete select.dataset.qnaSectionChosen;
    });
    select.addEventListener('blur', () => setTimeout(sync, 0));
    const templateSelect = document.getElementById('templateSelect');
    if (templateSelect) {
      templateSelect.addEventListener('change', () => {
        delete select.dataset.qnaSectionChosen;
        setTimeout(sync, 0);
      });
    }
    setInterval(() => {
      const template = (window.state && window.state.template) || '';
      // Leaving the infographics for a post (archive, Amir X, …) forgets the last section.
      if (template !== lastTemplate && lastTemplate.indexOf('infographic-') === 0 &&
          template.indexOf('infographic-') !== 0) {
        delete select.dataset.qnaSectionChosen;
      }
      lastTemplate = template;
      sync();
    }, 700);
    sync();
  };
  wire();
};

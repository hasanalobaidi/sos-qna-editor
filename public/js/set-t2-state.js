function setT2State(text, opts = {}) {
  // What the T2 box should show while the editor types (null = show state.t2).
  let typedValue = null;
  if (window.QNA && typeof window.QNA.isUnTemplateName === 'function' && window.QNA.isUnTemplateName(state && state.template)) {
    // UN: the post uses trimmed text, but the box must keep a space just typed at the end.
    if (opts.user && typeof window.QNA.filterUnTypingText === 'function') {
      typedValue = window.QNA.filterUnTypingText(text);
    }
    if (typeof window.QNA.filterUnText === 'function') {
      text = window.QNA.filterUnText(text);
    }
  }
  const defaults = ['التمهيدي', 'Preliminary', 'Préliminaire', 'Vorläufig', 'Preliminar', 'Предварительно'];
  const cleaned = String(text || '').trim();

  if (!opts.user && defaults.includes(cleaned)) {
    state.t2 = '';
  } else {
    state.t2 = text || '';
  }

  const input = document.getElementById('t2Input');
  if (input) {
    if (defaults.includes(cleaned) || (!opts.user && state.t2 === '')) {
      input.value = '';
    } else {
      const shown = typedValue !== null ? typedValue : state.t2;
      if (input.value !== shown) input.value = shown;
    }
  }
  syncPreview();
  // opts.user marks a real user edit (typing in the T2 input); programmatic calls
  // (reset, archive load, template transitions) are tagged auto so the admin
  // Telegram alerts only show user edits. Everything still goes to the activity log.
  logActivity('t2_changed', { t2: state.t2, template: state.template, ...(opts.user ? {} : { auto: true }) }, { debounce: 1500, ...(opts.user ? { user: true } : {}) });
}

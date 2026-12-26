// v3.14.270 — Small window «في أي قسم؟»: resolves to { section, name } (name may be ''), or null when closed.
// v3.14.271: with an optional name for the post.
// One function per file (QNA rule).
window.QNA = window.QNA || {};

window.QNA.askWebsiteFixedSection = function askWebsiteFixedSection(uiLang) {
  const en = uiLang === 'en';
  return new Promise((resolve) => {
    const overlay = document.createElement('div');
    overlay.className = 'website-fixed-dialog';
    const box = document.createElement('div');
    box.className = 'website-fixed-dialog__box';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    const title = document.createElement('h2');
    title.textContent = en ? 'Add to which section?' : 'إضافة إلى أي قسم؟';
    box.setAttribute('aria-label', title.textContent);
    box.appendChild(title);
    const name = document.createElement('input');
    name.type = 'text';
    name.maxLength = 80;
    name.dir = 'auto';
    name.className = 'website-fixed-dialog__name';
    name.placeholder = en ? 'Post name (optional)' : 'اسم المنشور (اختياري)';
    name.setAttribute('aria-label', name.placeholder);
    box.appendChild(name);
    const onKey = (event) => { if (event.key === 'Escape') done(null); };
    const done = (id) => { document.removeEventListener('keydown', onKey); overlay.remove(); resolve(id); };
    window.QNA.getWebsiteFixedSections().forEach((section) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'website-fixed-dialog__section';
      b.dataset.section = section.id;
      const parent = window.QNA.getWebsiteFixedSections().find((s) => s.id === section.parent); // v3.14.279: «قطر › الوزارات»
      b.textContent = (parent ? `${en ? parent.en : parent.ar} › ` : '') + (en ? section.en : section.ar);
      b.addEventListener('click', () => done({ section: section.id, name: name.value.trim() }));
      box.appendChild(b);
    });
    const cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.className = 'website-fixed-dialog__cancel';
    cancel.textContent = en ? 'Cancel' : 'إلغاء';
    cancel.addEventListener('click', () => done(null));
    box.appendChild(cancel);
    overlay.appendChild(box);
    overlay.addEventListener('click', (event) => { if (event.target === overlay) done(null); });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(overlay);
    name.focus();
  });
};

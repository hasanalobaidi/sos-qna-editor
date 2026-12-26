// v3.14.271 — Small window for the name of a «ثوابت الموقع» post. Resolves to the text ('' = no name), or null when closed.
// One function per file (QNA rule).
window.QNA = window.QNA || {};

window.QNA.askWebsiteFixedName = function askWebsiteFixedName(currentName, uiLang) {
  const en = uiLang === 'en';
  return new Promise((resolve) => {
    const overlay = document.createElement('div');
    overlay.className = 'website-fixed-dialog';
    const box = document.createElement('form');
    box.className = 'website-fixed-dialog__box';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    const title = document.createElement('h2');
    title.textContent = en ? 'Post name' : 'اسم المنشور';
    box.setAttribute('aria-label', title.textContent);
    const input = document.createElement('input');
    input.type = 'text';
    input.maxLength = 80;
    input.dir = 'auto';
    input.value = currentName || '';
    input.className = 'website-fixed-dialog__name';
    input.setAttribute('aria-label', title.textContent);
    const save = document.createElement('button');
    save.type = 'submit';
    save.className = 'website-fixed-dialog__section';
    save.textContent = en ? 'Save' : 'حفظ';
    const cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.className = 'website-fixed-dialog__cancel';
    cancel.textContent = en ? 'Cancel' : 'إلغاء';
    const onKey = (event) => { if (event.key === 'Escape') done(null); };
    const done = (value) => { document.removeEventListener('keydown', onKey); overlay.remove(); resolve(value); };
    box.addEventListener('submit', (event) => { event.preventDefault(); done(input.value.trim()); });
    cancel.addEventListener('click', () => done(null));
    overlay.addEventListener('click', (event) => { if (event.target === overlay) done(null); });
    document.addEventListener('keydown', onKey);
    box.append(title, input, save, cancel);
    overlay.appendChild(box);
    document.body.appendChild(overlay);
    input.focus();
    input.select();
  });
};

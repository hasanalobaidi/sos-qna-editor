// v3.14.211 — «✏️ تعديل الصورة» right under the generated picture (Hasan, 2026-12-22): a text box, quick requests, an optional
// marked area, and «تعديل». The original stays; every edit comes back as a new version in the row of small pictures.
// options: { preview, getImage() → selected image | null, isBusy(), run({ instruction, area }) → Promise<boolean> }
// Returns { element, refresh() } — refresh() after the selected picture changed (drops the marked area) or busy changed.
function createAiBackgroundEditPanel(options) {
  const opts = options || {};
  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    if (tag === 'button') node.type = 'button';
    return node;
  };
  const panel = make('section', 'ai-bg-gen__edit');
  panel.id = 'aiBgEditPanel';
  panel.hidden = true;
  const title = make('label', 'ai-bg-gen__label', '✏️ تعديل الصورة — Nano Banana 3');
  title.htmlFor = 'aiBgEditText';
  const text = make('textarea', 'ai-bg-gen__input ai-bg-gen__edit-text');
  text.id = 'aiBgEditText';
  text.rows = 2;
  text.maxLength = 1000;
  text.placeholder = 'مثال: أضف قوارب شراعية أمام الأبراج';
  const quick = make('div', 'ai-bg-gen__chips');
  quick.id = 'aiBgEditQuick';
  [
    ['إزالة عنصر', 'احذف '],
    ['تغيير الإضاءة', 'غيّر الإضاءة إلى ساعة ذهبية هادئة'],
    ['تبسيط الخلفية', 'بسّط الخلفية واحذف التفاصيل الصغيرة المشتتة'],
    ['تفتيح مساحة النص', 'اجعل المساحة المخصصة للنص أفتح وأنظف']
  ].forEach(([label, request]) => {
    const chip = make('button', 'ai-bg-gen__chip', label);
    chip.addEventListener('click', () => {
      text.value = label === 'إزالة عنصر' && area ? 'احذف العنصر الموجود في المنطقة المحددة' : request;
      text.focus();
      text.setSelectionRange(text.value.length, text.value.length);
      update();
    });
    quick.appendChild(chip);
  });
  const row = make('div', 'ai-bg-gen__edit-row');
  const mark = make('button', 'ai-bg-gen__btn ai-bg-gen__btn--ghost');
  mark.id = 'aiBgEditMark';
  const send = make('button', 'ai-bg-gen__btn ai-bg-gen__btn--primary', '✏️ تعديل');
  send.id = 'aiBgEditSend';
  row.append(mark, send);
  const hint = make('div', 'ai-bg-gen__hint', 'الأصل يبقى محفوظاً، وكل تعديل يظهر كنسخة جديدة. بدون تحديد يُطبَّق التعديل على الصورة كاملة.');
  panel.append(title, text, quick, row, hint);

  let area = null;
  let picker = null;
  let shown = null;
  const clearArea = () => { if (picker) picker.stop(); picker = null; area = null; };
  const update = () => {
    const busy = Boolean(opts.isBusy && opts.isBusy());
    mark.textContent = picker ? '✕ إلغاء التحديد' : '⬚ تحديد منطقة';
    mark.classList.toggle('is-active', Boolean(picker));
    mark.disabled = busy;
    text.disabled = busy;
    quick.querySelectorAll('button').forEach((chip) => { chip.disabled = busy; });
    send.disabled = busy || text.value.trim().length < 3;
    send.textContent = area ? '✏️ تعديل المنطقة المحددة' : '✏️ تعديل';
  };
  mark.addEventListener('click', () => {
    const image = opts.getImage && opts.getImage();
    if (picker) clearArea();
    else if (image && window.QNA.pickAiBackgroundEditArea) {
      picker = window.QNA.pickAiBackgroundEditArea({ container: opts.preview, src: image.url, onChange: (next) => { area = next; update(); } });
    }
    update();
  });
  text.addEventListener('input', update);
  send.addEventListener('click', async () => {
    const instruction = text.value.trim();
    if (send.disabled || instruction.length < 3) return;
    const done = await opts.run({ instruction, area });
    if (done) { text.value = ''; clearArea(); }
    update();
  });
  const refresh = () => {
    const image = opts.getImage ? opts.getImage() : null;
    panel.hidden = !image;
    if (image !== shown) { shown = image; clearArea(); }
    update();
  };
  // Hidden and idle until the window calls refresh() with its first picture (its state does not exist yet here).
  mark.textContent = '⬚ تحديد منطقة';
  send.disabled = true;
  return { element: panel, refresh };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.createAiBackgroundEditPanel = createAiBackgroundEditPanel;
}
if (typeof module !== 'undefined' && module.exports) module.exports = createAiBackgroundEditPanel;

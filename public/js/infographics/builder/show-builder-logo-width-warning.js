// v3.11.66 — The warning shown when a logo was NOT added because the header would be wider than the infographic
// (with its protection margins). Inside the logos box, red frame, stays 12 s (or until the next warning).
function showBuilderLogoWidthWarning() {
  const box = document.getElementById('infographicBuilderLogoBox') || document.getElementById('infographicBuilderExtraLogos');
  if (!box) { console.warn('[QNA] logo width warning: logos box missing'); window.alert('لا يتسع رأس الإنفوجرافيك لهذا الشعار — لم يُضف.'); return null; }
  let note = document.getElementById('qnaLogoWidthWarning');
  if (!note) {
    note = document.createElement('div');
    note.id = 'qnaLogoWidthWarning';
    note.setAttribute('role', 'alert');
    note.dir = 'rtl';
    note.style.cssText = 'margin:8px 0 0;padding:10px 12px;border:1px solid #c62828;border-radius:8px;background:#fdecea;color:#b71c1c;font-weight:700;font-size:13px;line-height:1.6;';
  }
  note.textContent = '⚠️ لم يُضف الشعار: مجموع عرض الشعارات يتجاوز عرض الإنفوجرافيك مع هوامش الحماية. احذف شعاراً أو اختر شعاراً أضيق.';
  box.append(note);
  clearTimeout(showBuilderLogoWidthWarning.timer);
  showBuilderLogoWidthWarning.timer = setTimeout(() => note.remove(), 12000);
  return note;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.showBuilderLogoWidthWarning = showBuilderLogoWidthWarning;
}
if (typeof module !== 'undefined' && module.exports) module.exports = showBuilderLogoWidthWarning;

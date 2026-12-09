// v3.14.113 (Hasan, 5 Dec 2026: «block any psd upload by any user») — refuses Photoshop (.psd / .psb) files picked in
// ANY file input of the page, dropped or pasted on it (capture phase, before the editor's own handlers), with a clear Arabic
// notice. Converting a big PSD on the server took ~850 MB and crashed stable (512 MB) on 4 + 5 Dec 2026; the server
// refuses PSD too (server/reject-psd-upload.js). Registers window.QNA.installPsdUploadBlock. One function per file.
(function () {
  window.QNA = window.QNA || {};
  window.QNA.installPsdUploadBlock = function installPsdUploadBlock() {
    if (window.__qnaPsdUploadBlock) return;
    window.__qnaPsdUploadBlock = true;
    const isPsd = (f) => /\.(psd|psb)$/i.test(f && f.name || '') || /photoshop|x-psd/i.test(f && f.type || '');
    const warn = (files, all) => {
      const box = document.createElement('div');
      box.setAttribute('role', 'alert');
      box.dir = 'rtl';
      const others = all > files.length ? ' — لم يُرفع أي ملف من هذه المجموعة، أعد اختيار الصور بدون ملف الفوتوشوب' : '';
      box.textContent = `⚠️ ملفات فوتوشوب (PSD) غير مسموح برفعها — يرجى حفظ التصميم كصورة PNG أو JPG ثم رفعه. الملف: ${files.map((f) => f.name).join('، ')}${others}`;
      box.style.cssText = 'position:fixed;top:24px;left:50%;transform:translateX(-50%);z-index:999999;background:#8A1538;color:#fff;padding:12px 18px;border-radius:10px;font:600 15px/1.5 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.25);max-width:90vw';
      document.body.appendChild(box);
      setTimeout(() => box.remove(), 8000);
    };
    document.addEventListener('change', (event) => {
      const input = event.target;
      if (!input || input.tagName !== 'INPUT' || input.type !== 'file' || !input.files || !input.files.length) return;
      const picked = Array.from(input.files);
      const psd = picked.filter(isPsd);
      if (!psd.length) return;
      event.stopImmediatePropagation();
      input.value = '';
      warn(psd, picked.length);
    }, true);
    document.addEventListener('paste', (event) => { // the editor uploads pasted images too
      const files = event.clipboardData && event.clipboardData.files ? Array.from(event.clipboardData.files) : [];
      const psd = files.filter(isPsd);
      if (!psd.length) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      warn(psd, files.length);
    }, true);
    document.addEventListener('drop', (event) => {
      const files = event.dataTransfer && event.dataTransfer.files ? Array.from(event.dataTransfer.files) : [];
      const psd = files.filter(isPsd);
      if (!psd.length) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      warn(psd, files.length);
    }, true);
  };
  window.QNA.installPsdUploadBlock();
})();

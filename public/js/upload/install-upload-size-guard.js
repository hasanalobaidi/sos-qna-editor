// v3.13.65 (Hasan, 5 Nov 2026) — one photo may be at most 30 MB. Checks the files picked in ANY file input of the
// page (capture phase, before the editor's own handler): an image over 30 MB is refused with a clear Arabic notice
// instead of the generic «upload failed» from the server's 413. v3.14.113: PDF / AI / EPS are limited to 30 MB too (they
// crashed stable's memory when converted). Registers window.QNA.installUploadSizeGuard. One function per file (QNA rule).
(function () {
  window.QNA = window.QNA || {};
  window.QNA.installUploadSizeGuard = function installUploadSizeGuard() {
    if (window.__qnaUploadSizeGuard) return;
    window.__qnaUploadSizeGuard = true;
    const MAX = 30 * 1024 * 1024;
    document.addEventListener('change', (event) => {
      const input = event.target;
      if (!input || input.tagName !== 'INPUT' || input.type !== 'file' || !input.files || !input.files.length) return;
      const tooBig = Array.from(input.files).filter((f) => f.size > MAX); // v3.14.113 (Hasan): PDF / AI / EPS ≤ 30 MB too
      if (!tooBig.length) return;
      event.stopImmediatePropagation();
      input.value = '';
      const names = tooBig.map((f) => `${f.name} (${Math.round(f.size / 1048576)} MB)`).join('، ');
      const box = document.createElement('div');
      box.setAttribute('role', 'alert');
      box.dir = 'rtl';
      box.textContent = `⚠️ الحد الأقصى لحجم الملف 30 ميغابايت — لم يُرفع: ${names}`;
      box.style.cssText = 'position:fixed;top:24px;left:50%;transform:translateX(-50%);z-index:999999;background:#8A1538;color:#fff;padding:12px 18px;border-radius:10px;font:600 15px/1.5 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.25);max-width:90vw';
      document.body.appendChild(box);
      setTimeout(() => box.remove(), 7000);
    }, true);
    // v3.14.113 (Carbon review): drag-and-drop and paste upload too — refuse files over 30 MB there as well
    const refuseDropped = (event, files) => {
      const big = files.filter((f) => f.size > MAX);
      if (!big.length) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      const box = document.createElement('div');
      box.setAttribute('role', 'alert');
      box.dir = 'rtl';
      box.textContent = `⚠️ الحد الأقصى لحجم الملف 30 ميغابايت — لم يُرفع: ${big.map((f) => `${f.name} (${Math.round(f.size / 1048576)} MB)`).join('، ')}`;
      box.style.cssText = 'position:fixed;top:24px;left:50%;transform:translateX(-50%);z-index:999999;background:#8A1538;color:#fff;padding:12px 18px;border-radius:10px;font:600 15px/1.5 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.25);max-width:90vw';
      document.body.appendChild(box);
      setTimeout(() => box.remove(), 7000);
    };
    document.addEventListener('drop', (event) => refuseDropped(event, event.dataTransfer && event.dataTransfer.files ? Array.from(event.dataTransfer.files) : []), true);
    document.addEventListener('paste', (event) => refuseDropped(event, event.clipboardData && event.clipboardData.files ? Array.from(event.clipboardData.files) : []), true);
  };
  window.QNA.installUploadSizeGuard();
})();

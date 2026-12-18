// v3.14.115 (Hasan, 6 Dec 2026: «block eps also … allow jpg, jpeg, png, pdf … webp», «ok, block AI») — the photo
// uploads take ONLY JPG / JPEG, PNG, WEBP and PDF. Takes a list of File objects and returns the allowed ones; for the
// refused ones (EPS, AI, PSD, HEIC, TIFF, GIF, BMP, SVG, AVIF …) it shows one Anabi notice in Arabic that says what to
// save them as. Allow-list: any other file (RAW photos, Word …) is refused with the same notice.
// The server checks the file's real bytes again (reject-disallowed-upload-type.js). Registers
// window.QNA.filterAllowedUploadTypes. One function per file (QNA rule).
(function () {
  window.QNA = window.QNA || {};
  window.QNA.filterAllowedUploadTypes = function filterAllowedUploadTypes(files) {
    const list = Array.from(files || []).filter(Boolean);
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/pjpeg', 'image/jfif', 'image/x-citrix-jpeg', 'image/x-citrix-pjpeg', 'image/png', 'image/x-png', 'image/webp', 'application/pdf'];
    const allowedExt = ['jpg', 'jpeg', 'jpe', 'jfif', 'png', 'webp', 'pdf'];
    const blockedExt = ['ai', 'ait', 'eps', 'epsf', 'ps', 'psd', 'psb', 'heic', 'heif', 'tif', 'tiff', 'gif', 'bmp', 'svg', 'svgz', 'avif', 'ico', 'raw', 'cr2', 'nef', 'dng'];
    const refused = [];
    const allowed = list.filter((file) => {
      const type = String(file.type || '').toLowerCase();
      const ext = ((/\.([a-z0-9]{1,12})$/i.exec(String(file.name || '')) || [])[1] || '').toLowerCase();
      // allow-list (Carbon review): a known type, or no / generic type with an allowed extension (a pasted «image.png» …)
      const ok = !blockedExt.includes(ext) && (allowedTypes.includes(type)
        || ((!type || type === 'application/octet-stream') && (allowedExt.includes(ext) || !ext)));
      const bad = !ok;
      if (bad) refused.push(file);
      return !bad;
    });
    if (refused.length) {
      const exts = refused.map((f) => ((/\.([a-z0-9]{1,12})$/i.exec(String(f.name || '')) || [])[1] || '').toLowerCase());
      const hint = exts.some((e) => e === 'ai' || e === 'ait') ? 'احفظ ملف Illustrator بصيغة PDF أو PNG ثم ارفعه'
        : exts.some((e) => e === 'heic' || e === 'heif') ? 'احفظ صورة الآيفون بصيغة JPG ثم ارفعها'
          : 'احفظ الملف بصيغة JPG أو PNG أو WEBP أو PDF ثم ارفعه';
      const box = document.createElement('div');
      box.setAttribute('role', 'alert');
      box.dir = 'rtl';
      box.className = 'qna-upload-type-refused';
      box.textContent = `⚠️ يُقبل فقط JPG أو PNG أو WEBP أو PDF — لم يُرفع: ${refused.map((f) => f.name || 'ملف').join('، ')}. ${hint}`;
      box.style.cssText = 'position:fixed;top:24px;left:50%;transform:translateX(-50%);z-index:999999;background:#8A1538;color:#fff;padding:12px 18px;border-radius:10px;font:600 15px/1.5 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.25);max-width:90vw';
      document.body.appendChild(box);
      setTimeout(() => box.remove(), 8000);
    }
    return allowed;
  };
})();

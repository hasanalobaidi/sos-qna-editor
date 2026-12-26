window.QNA = window.QNA || {};

// v3.11.07 — toast for an Amir X post the server made BY ITSELF and saved in أرشيف المنشورات
// (Hasan 2026-10-17): users know it is done automatically, where to find it, and that it must be
// checked before publishing. Age line «… منذ ١٥ دقيقة» like the infographic toast. Stays 30
// minutes (× closes it at once); a newer one replaces it. v3.11.12: big — about a quarter of the
// screen (46 % of the width, up to 680 px; Hasan 2026-10-17). Own markup and inline styles — Post
// section code, no infographics CSS. Text goes in with textContent (post text is never HTML).
window.QNA.showAmirXArchiveToast = function showAmirXArchiveToast(item) {
  if (!item || !document.body) {
    console.warn('[QNA] Amir X archive toast: nothing to show or no <body>');
    return null;
  }
  const old = document.getElementById('qnaAmirXArchiveToast');
  if (old) old.remove();

  const toast = document.createElement('div');
  toast.id = 'qnaAmirXArchiveToast';
  toast.dir = 'rtl';
  toast.setAttribute('role', 'alert');
  toast.style.cssText = ['position:fixed', 'top:84px', 'right:18px', 'z-index:2147483400', 'width:clamp(360px, 46vw, 680px)', 'max-width:calc(100vw - 36px)', 'max-height:calc(100vh - 100px)', 'overflow:auto',
    'box-sizing:border-box', 'padding:18px 22px', 'border-radius:16px', 'background:#8A1538', 'color:#fff',
    'box-shadow:0 10px 30px rgba(0,0,0,.35)', 'font-size:16px', 'line-height:1.75', 'font-family:inherit'].join(';');
  toast.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-weight:800;font-size:21px">
      <span>🤖 <span data-f="headline"></span> — في أرشيف المنشورات</span>
      <button type="button" data-f="close" aria-label="إغلاق" style="background:none;border:0;color:#fff;font-size:30px;cursor:pointer;line-height:1">&times;</button>
    </div>
    <div style="display:flex;gap:16px;margin-top:14px">
      <img data-f="thumb" alt="" style="width:clamp(120px, 14vw, 200px);aspect-ratio:4 / 5;height:auto;object-fit:cover;border-radius:10px;background:rgba(255,255,255,.12);flex:none">
      <div style="min-width:0">
        <div data-f="note" style="font-weight:800;font-size:17px;background:rgba(255,255,255,.16);border-radius:8px;padding:4px 10px;display:inline-block"></div>
        <div data-f="excerpt" style="margin-top:8px;opacity:.95;max-height:8.75em;overflow:hidden"></div>
        <div data-f="age" style="margin-top:8px;font-size:15px;font-weight:700;opacity:.9"></div>
      </div>
    </div>
    <div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap">
      <a data-f="download" style="flex:1;text-align:center;background:#fff;color:#8A1538;border-radius:10px;padding:10px 12px;font-size:17px;font-weight:800;text-decoration:none">⬇️ تنزيل للنشر</a>
      <a data-f="edit" style="flex:1;text-align:center;border:1px solid rgba(255,255,255,.7);color:#fff;border-radius:10px;padding:10px 12px;font-size:17px;font-weight:800;text-decoration:none">✏️ تعديل</a>
      <a href="/archive" style="flex:1;text-align:center;border:1px solid rgba(255,255,255,.7);color:#fff;border-radius:10px;padding:10px 12px;font-size:17px;font-weight:800;text-decoration:none">📂 أرشيف المنشورات</a>
    </div>`;
  toast.querySelector('[data-f="headline"]').textContent = item.headline || 'تغريدة الأمير';
  toast.querySelector('[data-f="note"]').textContent = item.note || 'تم التنفيذ آلياً، يرجى المراجعة قبل النشر';
  toast.querySelector('[data-f="excerpt"]').textContent = item.excerpt || '';
  const thumb = toast.querySelector('[data-f="thumb"]');
  if (item.imageUrl) thumb.src = item.imageUrl; else thumb.style.display = 'none';
  thumb.onerror = function () { thumb.style.display = 'none'; };
  toast.querySelector('[data-f="edit"]').href = item.editUrl || '/archive';
  // v3.11.11 — the post is ready: after checking it, the user downloads it and publishes, no
  // template needed (Hasan 2026-10-17). ✏️ تعديل only when something must change.
  const download = toast.querySelector('[data-f="download"]');
  if (item.imageUrl) {
    download.href = item.imageUrl;
    download.setAttribute('download', item.fileName || 'amir-x-post.png');
  } else {
    download.style.display = 'none';
  }
  // v3.11.15 — 30 minutes from when the post was SAVED (a late opener sees it for the time left);
  // × remembers this post so a reload doesn't bring it back.
  const savedAt = Date.parse(item.ts || '');
  const left = Number.isNaN(savedAt) ? 30 * 60 * 1000 : Math.max(60 * 1000, 30 * 60 * 1000 - (Date.now() - savedAt));
  const autoClose = setTimeout(function () { toast.remove(); }, left);
  toast.querySelector('[data-f="close"]').addEventListener('click', function () {
    clearTimeout(autoClose);
    toast.remove();
    try { localStorage.setItem('qnaAmirXToastClosed', String(item.id || '')); } catch (_) {}
  });

  document.body.appendChild(toast);
  if (typeof window.QNA.startNotificationAgeTimer === 'function') {
    window.QNA.startNotificationAgeTimer(toast.querySelector('[data-f="age"]'), item.ts,
      'في أرشيف المنشورات', 'تم الحفظ في أرشيف المنشورات الآن');
  }
  return toast;
};

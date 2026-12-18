// v3.10.34 — The window shown before saving/exporting ANY infographic (never posts) — Hasan 2026-10-01.
//   1 «تمت المراجعة والاعتماد / إرسال تنبيه للمحرر / مسؤول النشر»  → 'approved' (notification, per Admin panel settings)
//   2 «الحفظ لأغراض التدريب والاختبار / غير معتمد»                 → 'training' (no notification; archive badge)
//   3 «إلغاء»                                                        → null (nothing is saved)
// Returns a Promise. Esc / clicking outside = cancel. One function per file (QNA rule).

function askInfographicExportApproval() {
  return new Promise(function (resolve) {
    var old = document.getElementById('qnaInfoApprovalModal');
    if (old) old.remove();
    var overlay = document.createElement('div');
    overlay.id = 'qnaInfoApprovalModal';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.dir = 'rtl';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:100002;background:rgba(10,12,20,.55);display:flex;align-items:center;justify-content:center;padding:16px';
    var box = document.createElement('div');
    box.style.cssText = 'background:#fff;color:#1b1b1f;border-radius:14px;max-width:560px;width:100%;padding:20px;box-shadow:0 18px 50px rgba(0,0,0,.3);font-weight:600;font-size:15px;line-height:1.6;font-family:inherit;';
    var title = document.createElement('div');
    title.textContent = 'حفظ / تصدير الإنفوجرافيك';
    title.style.cssText = 'font-size:15px;font-weight:700;color:#8A1538;margin-bottom:10px;opacity:.9';
    box.appendChild(title);
    var done = function (value) {
      document.removeEventListener('keydown', onKey, true);
      overlay.remove();
      resolve(value);
    };
    var onKey = function (e) { if (e.key === 'Escape') { e.preventDefault(); done(null); } };
    var addButton = function (text, sub, bg, fg, value) {
      var b = document.createElement('button');
      b.type = 'button';
      b.style.cssText = 'display:block;width:100%;text-align:right;margin:8px 0;padding:12px 14px;border-radius:10px;cursor:pointer;font-weight:700;font-size:15px;line-height:1.5;font-family:inherit;' +
        'background:' + bg + ';color:' + fg + ';border:' + (bg === '#fff' ? '1px solid #cfd3dc' : '0');
      // v3.10.36 (Hasan): the first line of each choice bigger and bold; the explanation smaller.
      var main = document.createElement('div');
      main.textContent = text;
      main.style.cssText = 'font-size:' + (value ? '18px' : '16px') + ';font-weight:' + (value ? '800' : '700') + ';line-height:1.5';
      b.appendChild(main);
      if (sub) {
        var s = document.createElement('div');
        s.textContent = sub;
        s.style.cssText = 'font-weight:500;font-size:13px;line-height:1.5;opacity:.85;margin-top:3px';
        b.appendChild(s);
      }
      b.onclick = function () { done(value); };
      box.appendChild(b);
      return b;
    };
    var first = addButton('✅ تمت المراجعة والاعتماد .. ارسال تنبيه للمحرر / مسؤول النشر', 'يُحفظ في أرشيف الإنفوجرافيك بشارة خضراء «معتمد» ويُرسل تنبيه بوصول إنفوجرافيك جديد', '#8A1538', '#fff', 'approved');
    addButton('🧪 الحفظ لأغراض التدريب والاختبار / غير معتمد', 'يُحفظ في الأرشيف بشارة صفراء «غير معتمد / للتدريب» دون أي تنبيه', '#eef0f4', '#1b1b1f', 'training');
    addButton('إلغاء', '', '#fff', '#555', null);
    overlay.appendChild(box);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) done(null); });
    document.addEventListener('keydown', onKey, true);
    document.body.appendChild(overlay);
    try { first.focus(); } catch (_) {}
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.askInfographicExportApproval = askInfographicExportApproval;
}
if (typeof module !== 'undefined' && module.exports) module.exports = askInfographicExportApproval;

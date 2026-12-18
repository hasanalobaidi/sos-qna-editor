// v3.10.32 — The update banner at the top of the editor (Hasan 2026-10-01).
//   'prewarn'    maroon: the admin's message (default «يرجى حفظ التصميم الحالي .. سيتم تحديث البرنامج خلال ٣ دقائق»)
//   'restarting' maroon: «⏳ جاري التحديث .. يرجى الانتظار» + «تحديث الصفحة» button — exporting is paused
//                        (v3.10.37: also shown when the connection is lost for ANY reason — watch-editor-connection.js)
//   'back'       green : «✅ تم التحديث» + «إعادة التحميل» button — the editor reloads when THEY choose
//                        (never forced: the editor has no draft autosave).
//   'reconnected' green: «✅ عاد الاتصال» — hides itself after 5 s (v3.10.37)
// One function per file (QNA rule).

function showServerUpdateBanner(state, options) {
  var opts = options || {};
  var old = document.getElementById('qnaServerUpdateBanner');
  if (state === 'hide') { if (old) old.remove(); return null; }
  var box = old || document.createElement('div');
  box.id = 'qnaServerUpdateBanner';
  box.setAttribute('role', 'status');
  box.dir = 'rtl';
  var green = state === 'back' || state === 'reconnected';
  box.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:100001;padding:12px 16px;text-align:center;' +
    'font-weight:700;font-size:15px;line-height:1.6;font-family:inherit;color:#fff;box-shadow:0 3px 14px rgba(0,0,0,.25);' +
    'background:' + (green ? '#0e703c' : '#8A1538') + ';';
  var text = state === 'prewarn'
    ? '⚠️ ' + (opts.message || 'يرجى حفظ التصميم الحالي .. سيتم تحديث البرنامج خلال ٣ دقائق')
    : state === 'restarting'
      ? '⏳ جاري التحديث .. يرجى الانتظار — لا تغلق الصفحة؛ عملك باقٍ فيها. التصدير متوقف مؤقتاً.'
      : state === 'reconnected'
        ? '✅ عاد الاتصال'
        : '✅ تم التحديث' + (opts.version ? ' (الإصدار ' + opts.version + ')' : '') + ' — احفظ عملك ثم أعد تحميل الصفحة متى شئت.';
  box.textContent = text;
  if (state === 'restarting') {
    // v3.10.37 — «تحديث الصفحة»: the editor may reload whenever they want (Hasan).
    var refresh = document.createElement('button');
    refresh.type = 'button';
    refresh.textContent = 'تحديث الصفحة';
    refresh.style.cssText = 'margin-inline-start:12px;padding:4px 14px;border-radius:8px;border:0;background:#fff;color:#8A1538;font-weight:700;cursor:pointer';
    refresh.onclick = function () { window.location.reload(); };
    box.appendChild(refresh);
  }
  if (state === 'reconnected') {
    setTimeout(function () {
      var cur = document.getElementById('qnaServerUpdateBanner');
      if (cur && cur.dataset.state === 'reconnected') cur.remove();
    }, 5000);
  }
  box.dataset.state = state;
  if (state === 'back') {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = 'إعادة التحميل';
    btn.style.cssText = 'margin-inline-start:12px;padding:4px 14px;border-radius:8px;border:0;background:#fff;color:#0e703c;font-weight:700;cursor:pointer';
    btn.onclick = function () { window.location.reload(); };
    box.appendChild(btn);
  }
  if (state !== 'restarting') {
    var close = document.createElement('button');
    close.type = 'button';
    close.textContent = '×';
    close.setAttribute('aria-label', 'إغلاق');
    close.style.cssText = 'position:absolute;top:6px;left:12px;border:0;background:transparent;color:#fff;font-size:20px;cursor:pointer';
    close.onclick = function () { box.remove(); };
    box.appendChild(close);
  }
  if (!old) document.body.appendChild(box);
  return box;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.showServerUpdateBanner = showServerUpdateBanner;
}
if (typeof module !== 'undefined' && module.exports) module.exports = showServerUpdateBanner;

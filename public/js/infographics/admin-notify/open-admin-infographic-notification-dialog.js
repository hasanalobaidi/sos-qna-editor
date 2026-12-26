// v3.11.38 — The admin window for «📣 إرسال تنبيه»: picture + title of the infographic, a custom message,
// who gets it (all editors / editors picked by name (v3.11.40) / only me to try it), «إرسال» and «إلغاء».
// details = { file, url, title }.
// One function per file (QNA rule).
function openAdminInfographicNotificationDialog(details) {
  const d = details || {};
  const old = document.getElementById('qnaAdminNotifyDialog');
  if (old) old.remove();
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const overlay = document.createElement('div');
  overlay.id = 'qnaAdminNotifyDialog';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.style.cssText = 'position:fixed;inset:0;z-index:10050;background:rgba(17,24,39,.66);display:flex;align-items:center;justify-content:center;padding:16px';
  overlay.innerHTML = `
    <div dir="rtl" style="width:min(460px,94vw);background:#fff;border-radius:10px;box-shadow:0 24px 80px rgba(0,0,0,.35);padding:20px;font-family:inherit;color:#111">
      <div style="font-weight:800;font-size:17px;color:#8A1538;margin-bottom:12px">📣 إرسال تنبيه «إنفوجرافيك جديد في الأرشيف»</div>
      <div style="display:flex;gap:12px;align-items:center;margin-bottom:12px">
        ${d.url ? `<img src="${esc(d.url)}" alt="" style="width:72px;height:90px;object-fit:cover;border-radius:6px;border:1px solid #ddd">` : ''}
        <div style="font-weight:700;font-size:14px;line-height:1.5">${esc(d.title || d.file || '')}</div>
      </div>
      <label style="display:block;font-size:13px;font-weight:700;margin-bottom:6px" for="qnaAdminNotifyMessage">رسالة مخصّصة (تظهر داخل التنبيه)</label>
      <textarea id="qnaAdminNotifyMessage" rows="3" maxlength="500" placeholder="مثال: يرجى نشر هذا الإنفوجرافيك الآن" style="width:100%;box-sizing:border-box;border:1px solid #ccc;border-radius:6px;padding:8px;font:inherit;resize:vertical"></textarea>
      <label style="display:block;font-size:13px;font-weight:700;margin:10px 0 6px" for="qnaAdminNotifyAudience">إلى</label>
      <select id="qnaAdminNotifyAudience" style="width:100%;border:1px solid #ccc;border-radius:6px;padding:7px;font:inherit">
        <option value="all">جميع المستخدمين المتصلين</option>
        <option value="users">مستخدمون أختارهم بالاسم…</option>
        <option value="admin">أنا فقط (تجربة)</option>
      </select>
      <div id="qnaAdminNotifyUsers" style="display:none;margin-top:8px"></div>
      <div id="qnaAdminNotifyStatus" style="min-height:20px;font-size:13px;margin-top:10px"></div>
      <div style="display:flex;gap:10px;justify-content:flex-start;margin-top:8px">
        <button type="button" id="qnaAdminNotifySend" style="background:#8A1538;color:#fff;border:0;border-radius:6px;padding:9px 18px;font:inherit;font-weight:700;cursor:pointer">📣 إرسال</button>
        <button type="button" id="qnaAdminNotifyCancel" style="background:#eee;color:#111;border:0;border-radius:6px;padding:9px 18px;font:inherit;cursor:pointer">إلغاء</button>
      </div>
    </div>`;
  const close = () => overlay.remove();
  overlay.addEventListener('click', (event) => { if (event.target === overlay) close(); });
  overlay.querySelector('#qnaAdminNotifyCancel').addEventListener('click', close);
  // v3.11.40 — «مستخدمون أختارهم بالاسم…» shows the name picker (render-notify-user-picker.js).
  const audienceSelect = overlay.querySelector('#qnaAdminNotifyAudience');
  const usersBox = overlay.querySelector('#qnaAdminNotifyUsers');
  audienceSelect.addEventListener('change', () => {
    const show = audienceSelect.value === 'users';
    usersBox.style.display = show ? 'block' : 'none';
    if (show && !usersBox.dataset.loaded && typeof window.QNA.renderNotifyUserPicker === 'function') {
      usersBox.dataset.loaded = '1';
      window.QNA.renderNotifyUserPicker(usersBox);
    }
  });
  const sendBtn = overlay.querySelector('#qnaAdminNotifySend');
  const status = overlay.querySelector('#qnaAdminNotifyStatus');
  sendBtn.addEventListener('click', async () => {
    if (typeof window.QNA.sendAdminInfographicNotification !== 'function') { status.textContent = 'تعذّر الإرسال (ملف ناقص)'; return; }
    const pickedEmails = Array.from(usersBox.querySelectorAll('input[name="qnaNotifyUser"]:checked')).map((box) => box.value);
    if (audienceSelect.value === 'users' && !pickedEmails.length) {
      status.style.color = '#b00020';
      status.textContent = 'اختر مستخدماً واحداً على الأقل';
      return;
    }
    sendBtn.disabled = true;
    status.style.color = '#555';
    status.textContent = '⏳ جاري الإرسال…';
    try {
      const result = await window.QNA.sendAdminInfographicNotification(
        d.file,
        overlay.querySelector('#qnaAdminNotifyMessage').value,
        audienceSelect.value,
        pickedEmails
      );
      status.style.color = '#0a7a32';
      const offline = Array.isArray(result.offline) ? result.offline.length : 0;
      status.textContent = result.audience === 'users'
        ? `✅ تم الإرسال إلى ${(result.reached || []).length} من ${pickedEmails.length}${offline ? ` — ${offline} غير متصل لم يصلهم` : ''}`
        : `✅ تم الإرسال — وصل إلى ${result.people != null ? result.people : result.delivered} ${result.audience === 'admin' ? '(الأدمن فقط)' : 'مستخدم متصل'}`; // v3.11.41: people, not pages
      setTimeout(close, offline ? 4000 : 1800);
    } catch (error) {
      status.style.color = '#b00020';
      status.textContent = `❌ لم يُرسل: ${error.message}`;
      sendBtn.disabled = false;
    }
  });
  document.body.appendChild(overlay);
  overlay.querySelector('#qnaAdminNotifyMessage').focus();
  return overlay;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.openAdminInfographicNotificationDialog = openAdminInfographicNotificationDialog;
}
if (typeof module !== 'undefined' && module.exports) module.exports = openAdminInfographicNotificationDialog;

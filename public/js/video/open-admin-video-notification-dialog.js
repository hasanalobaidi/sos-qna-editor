// Admin-only modal dialog to send a «فيديو جديد في أرشيف الفيديو» notification for a chosen clip
// with a custom message and recipient selection ('all' | 'users' | 'admin').
// One function per file (QNA rule).
function openAdminVideoNotificationDialog(details) {
  if (!details || (!details.id && !details.file) || typeof document === 'undefined') return null;
  const old = document.getElementById('qnaAdminNotifyDialog');
  if (old) old.remove();
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const wrap = document.createElement('div');
  wrap.id = 'qnaAdminNotifyDialog';
  wrap.setAttribute('role', 'dialog');
  wrap.setAttribute('aria-modal', 'true');
  wrap.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.72);z-index:20000;display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl;font-family:inherit';
  const mediaHtml = details.posterUrl
    ? `<img src="${esc(details.posterUrl)}" alt="" style="width:58px;height:72px;object-fit:cover;border-radius:8px;border:1px solid rgba(255,255,255,.15)">`
    : (details.videoUrl
      ? `<video src="${esc(details.videoUrl)}" muted playsinline preload="metadata" style="width:58px;height:72px;object-fit:cover;border-radius:8px;border:1px solid rgba(255,255,255,.15);background:#000"></video>`
      : '');
  const metaFn = typeof window !== 'undefined' && window.QNA && window.QNA.describeVideoNotificationMeta;
  const meta = typeof metaFn === 'function' ? metaFn({ id: details.id, filename: details.file, clipVariant: details.clipVariant, lang: details.lang, headline: details.title }) : null;
  const dialogArchiveName = (meta && meta.archivePageName) || (/-insta-(fr|de|es)\b/i.test(String(details.id || '') + ' ' + String(details.file || '')) ? 'ارشيف فيديوهات اللغات' : 'أرشيف الفيديو (العربي والإنجليزي)');
  wrap.innerHTML = `<div style="background:#1c1f26;color:#f3f4f6;border:2px solid #8A1538;border-radius:14px;max-width:480px;width:100%;padding:20px;box-shadow:0 20px 60px rgba(0,0,0,.6)">
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px">
      ${mediaHtml}
      <div style="min-width:0;flex:1">
        <div style="font-weight:800;font-size:15px;color:#fff">📣 إرسال تنبيه «فيديو جديد في ${esc(dialogArchiveName)}»</div>
        <div style="font-size:12.5px;color:#cbd5e1;margin-top:4px;line-height:1.4;word-break:break-word">${esc(details.title || details.file || details.id)}</div>
        ${details.formatBadge ? `<div style="font-size:11.5px;color:#f9a8d4;margin-top:3px;font-weight:700">${esc(details.formatBadge)}</div>` : ''}
      </div>
    </div>
    <label style="display:block;font-size:12.5px;font-weight:700;margin-bottom:6px;color:#e5e7eb">رسالة مخصّصة (تظهر داخل التنبيه)</label>
    <textarea id="qnaAdminNotifyMessage" rows="3" maxlength="600" placeholder="مثال: يرجى مراجعة الفيديو ونشره الآن…" style="width:100%;box-sizing:border-box;background:#111318;color:#fff;border:1px solid rgba(255,255,255,.18);border-radius:8px;padding:10px;font:inherit;font-size:13.5px;resize:vertical"></textarea>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:12px;font-size:12.5px">
      <label style="display:flex;align-items:center;gap:6px;margin:0;flex-direction:row;color:#e5e7eb">إلى:
        <select id="qnaAdminNotifyAudience" style="background:#111318;color:#fff;border:1px solid rgba(255,255,255,.2);border-radius:6px;padding:5px 8px;font:inherit">
          <option value="all">جميع المستخدمين المتصلين</option>
          <option value="users">مستخدمون أختارهم بالاسم…</option>
          <option value="admin">أنا فقط (تجربة)</option>
        </select>
      </label>
      <span id="qnaAdminNotifyStatus" style="color:#cbd5e1;font-size:12px"></span>
    </div>
    <div id="qnaAdminNotifyUsers" style="display:none;margin-top:10px"></div>
    <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:16px">
      <button type="button" id="qnaAdminNotifyCancel" style="background:rgba(255,255,255,.08);color:#f3f4f6;border:1px solid rgba(255,255,255,.15);border-radius:8px;padding:8px 16px;font:inherit;font-weight:700;cursor:pointer">إلغاء</button>
      <button type="button" id="qnaAdminNotifySend" style="background:#8A1538;color:#fff;border:1px solid #a91d47;border-radius:8px;padding:8px 18px;font:inherit;font-weight:800;cursor:pointer">📣 إرسال</button>
    </div>
  </div>`;
  document.body.appendChild(wrap);
  const msg = wrap.querySelector('#qnaAdminNotifyMessage');
  const aud = wrap.querySelector('#qnaAdminNotifyAudience');
  const usersBox = wrap.querySelector('#qnaAdminNotifyUsers');
  const status = wrap.querySelector('#qnaAdminNotifyStatus');
  const sendBtn = wrap.querySelector('#qnaAdminNotifySend');
  if (msg) msg.focus();
  aud.onchange = () => {
    const pick = aud.value === 'users';
    usersBox.style.display = pick ? 'block' : 'none';
    if (pick && !usersBox.dataset.loaded && window.QNA && typeof window.QNA.renderNotifyUserPicker === 'function') {
      usersBox.dataset.loaded = '1';
      window.QNA.renderNotifyUserPicker(usersBox);
    }
  };
  wrap.querySelector('#qnaAdminNotifyCancel').onclick = () => wrap.remove();
  wrap.onclick = (e) => { if (e.target === wrap) wrap.remove(); };
  sendBtn.onclick = async () => {
    const emails = aud.value === 'users'
      ? [...usersBox.querySelectorAll('input[name="qnaNotifyUser"]:checked')].map((x) => x.value)
      : [];
    if (aud.value === 'users' && !emails.length) {
      status.style.color = '#fca5a5';
      status.textContent = 'اختر مستخدماً واحداً على الأقل';
      return;
    }
    sendBtn.disabled = true;
    status.style.color = '#cbd5e1';
    status.textContent = 'جارٍ الإرسال…';
    const send = window.QNA && window.QNA.sendAdminVideoNotification;
    const out = typeof send === 'function'
      ? await send({ id: details.id, file: details.file }, msg.value, aud.value, emails)
      : { status: 0 };
    if (out && out.status === 200 && out.body && out.body.ok) {
      const n = typeof out.body.people === 'number' ? out.body.people : out.body.delivered;
      const off = (out.body.offline || []).length;
      status.style.color = '#86efac';
      status.textContent = `✅ تم الإرسال — وصل إلى ${n} مستخدم متصل${off ? ` (${off} غير متصل حاليًا — سيظهر لهم عند الفتح خلال ٣ ساعات)` : ''}`;
      setTimeout(() => wrap.remove(), 1100);
    } else {
      sendBtn.disabled = false;
      status.style.color = '#fca5a5';
      status.textContent = (out && out.body && out.body.error) || 'تعذّر الإرسال';
    }
  };
  return wrap;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.openAdminVideoNotificationDialog = openAdminVideoNotificationDialog;
}
if (typeof module !== 'undefined' && module.exports) module.exports = openAdminVideoNotificationDialog;

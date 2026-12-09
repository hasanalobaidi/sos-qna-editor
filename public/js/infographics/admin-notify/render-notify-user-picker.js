// v3.11.40 — Hasan: choose one or more users BY NAME to receive the 📣 notification. Fills `container` with a
// name search, a counter, and one checkbox per editor (🟢 = has the editor open now, ⚪ = not connected —
// they will not get it). The ticked boxes are read with `input[name="qnaNotifyUser"]:checked` (value = email).
// One function per file (QNA rule).
async function renderNotifyUserPicker(container) {
  if (!container) { console.warn('[QNA] notify user picker container missing'); return; }
  container.innerHTML = '<div style="font-size:13px;color:#555">⏳ جاري تحميل أسماء المستخدمين…</div>';
  let list = [];
  try {
    list = await window.QNA.fetchNotifyRecipients();
  } catch (error) {
    container.innerHTML = `<div style="font-size:13px;color:#b00020">تعذّر تحميل المستخدمين: ${String(error.message || error)}</div>`;
    return;
  }
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const onlineCount = list.filter((u) => u.online).length;
  container.innerHTML = `
    <input type="search" class="qna-notify-user-search" placeholder="ابحث بالاسم…" style="width:100%;box-sizing:border-box;border:1px solid #ccc;border-radius:6px;padding:7px;font:inherit;margin-bottom:6px">
    <div class="qna-notify-user-count" style="font-size:12px;color:#555;margin-bottom:4px">لم يُختر أحد · متصل الآن: ${onlineCount} من ${list.length}</div>
    <div class="qna-notify-user-list" style="max-height:190px;overflow-y:auto;border:1px solid #e3e3e3;border-radius:6px;padding:4px 6px">
      ${list.map((u) => `
        <label class="qna-notify-user-row" data-name="${esc(String(u.name).toLowerCase())} ${esc(u.email)}" style="display:flex;align-items:center;gap:8px;padding:5px 2px;cursor:pointer;font-size:13px;border-bottom:1px solid #f1f1f1">
          <input type="checkbox" name="qnaNotifyUser" value="${esc(u.email)}" style="accent-color:#8A1538;width:16px;height:16px">
          <span title="${u.online ? 'متصل الآن' : 'غير متصل'}">${u.online ? '🟢' : '⚪'}</span>
          <span style="font-weight:700">${esc(u.name)}</span>
          <span style="color:#888;font-size:11px;margin-inline-start:auto;direction:ltr">${esc(u.email)}</span>
        </label>`).join('') || '<div style="font-size:13px;color:#555;padding:6px">لا يوجد مستخدمون</div>'}
    </div>`;
  const count = container.querySelector('.qna-notify-user-count');
  const update = () => {
    const picked = Array.from(container.querySelectorAll('input[name="qnaNotifyUser"]:checked'));
    const off = picked.filter((box) => box.parentElement.textContent.includes('⚪')).length;
    count.textContent = picked.length
      ? `تم اختيار ${picked.length}${off ? ` (منهم ${off} غير متصل — لن يصلهم التنبيه)` : ''}`
      : `لم يُختر أحد · متصل الآن: ${onlineCount} من ${list.length}`;
  };
  container.addEventListener('change', update);
  container.querySelector('.qna-notify-user-search').addEventListener('input', (event) => {
    const q = String(event.target.value || '').trim().toLowerCase();
    container.querySelectorAll('.qna-notify-user-row').forEach((row) => {
      row.style.display = !q || row.dataset.name.includes(q) ? 'flex' : 'none';
    });
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderNotifyUserPicker = renderNotifyUserPicker;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderNotifyUserPicker;

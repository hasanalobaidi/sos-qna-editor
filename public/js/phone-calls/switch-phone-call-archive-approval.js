(function () {
  window.QNA = window.QNA || {};

  // Admin-only helper on `/archive` to switch a phone-call post's approval state
  // between the yellow badge (`غير معتمد ، يرجى المراجعة`) and the green badge (`معتمد`).
  // Regular users never see the button and receive HTTP 403 from the server endpoint.
  // One function per file (AGENTS.md A1).
  window.QNA.switchPhoneCallArchiveApproval = async function switchPhoneCallArchiveApproval(filename, approval, button, onReload) {
    if (!filename || (approval !== 'approved' && approval !== 'review')) {
      console.warn('[QNA] switchPhoneCallArchiveApproval: invalid arguments', filename, approval);
      return { ok: false };
    }
    const prevText = button ? button.textContent : '';
    if (button) {
      button.disabled = true;
      button.textContent = '⏳ ...';
    }
    try {
      const response = await fetch('/api/admin/phone-calls/archive-approval', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filename, approval })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data || !data.ok) {
        console.warn('[QNA] switchPhoneCallArchiveApproval failed:', response.status, data && data.error);
        if (button) {
          button.disabled = false;
          button.textContent = prevText;
        }
        window.alert((data && data.error) || 'تعذر تغيير حالة الاعتماد (متاح للمسؤول فقط)');
        return { ok: false, status: response.status, error: data && data.error };
      }
      if (typeof onReload === 'function') {
        await onReload();
      }
      return data;
    } catch (err) {
      console.warn('[QNA] switchPhoneCallArchiveApproval network error:', err);
      if (button) {
        button.disabled = false;
        button.textContent = prevText;
      }
      window.alert('تعذر الاتصال بالخادم لتغيير حالة الاعتماد');
      return { ok: false, error: err && err.message };
    }
  };
})();

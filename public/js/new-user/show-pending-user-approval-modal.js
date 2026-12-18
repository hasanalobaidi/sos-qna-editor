window.QNA = window.QNA || {};

window.QNA.showPendingUserApprovalModal = function showPendingUserApprovalModal(messageText) {
  const errorEl = document.getElementById('newUserError');
  if (!errorEl) return;

  const text = messageText || 'تم إرسال طلب تسجيلك لمدير النظام بانتظار الموافقة. يرجى التواصل مع مسؤول البرنامج: h.hussein@qna.org.qa (حسن العبيدي)';

  errorEl.innerHTML = `
    <div style="background: #fff8e1; border: 1.5px solid #ffa000; border-radius: 10px; padding: 14px 16px; margin-top: 12px; text-align: right; color: #5d4037; font-size: 13.5px; line-height: 1.6;">
      <div style="font-weight: bold; font-size: 15px; color: #b71c1c; margin-bottom: 6px; display: flex; align-items: center; justify-content: flex-end; gap: 6px;">
        ⏳ بانتظار موافقة مدير النظام
      </div>
      <div>${text}</div>
    </div>
  `;
  errorEl.style.display = 'block';
};

window.QNA = window.QNA || {};

window.QNA.submitNewUserRegistrationForm = async function submitNewUserRegistrationForm(e) {
  if (e) e.preventDefault();
  const nameInput = document.getElementById('newUserNameAr');
  const emailInput = document.getElementById('newUserEmail');
  const errorEl = document.getElementById('newUserError');

  const name = String(nameInput ? nameInput.value : '').trim();
  const email = String(emailInput ? emailInput.value : '').trim();

  if (errorEl) {
    errorEl.textContent = '';
    errorEl.style.display = 'none';
  }

  if (!window.QNA.validateNewUserArabicName(name)) {
    if (errorEl) {
      errorEl.textContent = 'يرجى كتابة الاسم الثلاثي أو الثنائي باللغة العربية بشكل صحيح.';
      errorEl.style.display = 'block';
    }
    return;
  }

  if (!window.QNA.validateNewUserQnaEmail(email)) {
    if (errorEl) {
      errorEl.textContent = 'عذراً، يُقبل فقط البريد الإلكتروني الرسمي المنتهي بـ @qna.org.qa';
      errorEl.style.display = 'block';
    }
    return;
  }

  try {
    const res = await fetch('/api/editor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name,
        email: email,
        isNewUserRegistration: true
      })
    });

    const data = await res.json();
    if (data.pending) {
      if (window.QNA && typeof window.QNA.showPendingUserApprovalModal === 'function') {
        window.QNA.showPendingUserApprovalModal(data.error);
      } else if (errorEl) {
        errorEl.textContent = data.error || 'تم إرسال طلب تسجيلك لمدير النظام بانتظار الموافقة. يرجى التواصل مع مسؤول البرنامج: h.hussein@qna.org.qa (حسن العبيدي)';
        errorEl.style.display = 'block';
      }
      return;
    }

    if (!res.ok || data.error) {
      if (errorEl) {
        errorEl.textContent = data.error || 'فشل تسجيل المستخدم الجديد. يرجى المحاولة لاحقاً.';
        errorEl.style.display = 'block';
      }
      return;
    }

    if (window.QNA && typeof window.QNA.onNewUserRegistrationSuccess === 'function') {
      window.QNA.onNewUserRegistrationSuccess(data);
    }
  } catch (err) {
    if (errorEl) {
      errorEl.textContent = 'حدث خطأ في الاتصال بالخادم. يرجى المحاولة لاحقاً.';
      errorEl.style.display = 'block';
    }
  }
};

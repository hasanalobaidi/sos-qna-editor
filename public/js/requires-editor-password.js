window.QNA = window.QNA || {};

window.QNA.requiresEditorPassword = (name, email) => {
  const normName = String(name || '').replace(/\s+/g, ' ').trim();
  const cleanEmail = String(email || '').replace(/[\r\n\t\s<>]+/g, '').trim().toLowerCase();
  if (normName === 'Admin TEST' || cleanEmail === 'admintest@qna.org.qa') return false;
  return cleanEmail === 'h.hussein@qna.org.qa' || normName === 'ADMIN حسن العبيدي' || normName === 'حسن العبيدي' || normName === 'حسن قاسم العبيدي';
};

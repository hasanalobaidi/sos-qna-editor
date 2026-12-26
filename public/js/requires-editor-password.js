window.QNA = window.QNA || {};

window.QNA.requiresEditorPassword = (name, email) => {
  const normName = String(name || '').replace(/\s+/g, ' ').trim();
  const cleanEmail = String(email || '').replace(/[\r\n\t\s<>]+/g, '').trim().toLowerCase();
  // v3.14.246: on the cloud «Admin TEST» opens with the admin's password (its e-mail is no secret); local server: as before
  if (normName === 'Admin TEST' || cleanEmail === 'admintest@qna.org.qa') {
    return Boolean(window.QNA.isCloudServer) || (typeof location !== 'undefined' && /(^|\.)onrender\.com$/.test(String(location.hostname || '')));
  }
  return cleanEmail === 'h.hussein@qna.org.qa' || normName === 'ADMIN حسن العبيدي' || normName === 'حسن العبيدي' || normName === 'حسن قاسم العبيدي';
};

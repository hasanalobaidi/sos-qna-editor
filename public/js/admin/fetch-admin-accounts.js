window.QNA = window.QNA || {};

// Reads the account list for the admin panel. Admin-only server side; a 403 here means the page
// is open without an admin session, which is worth saying plainly rather than showing an empty
// list that looks like "no accounts exist".
window.QNA.fetchAdminAccounts = async function fetchAdminAccounts() {
  const res = await fetch('/api/admin/accounts', { credentials: 'same-origin' });
  if (res.status === 403) throw new Error('هذه الصفحة متاحة لمدير النظام فقط.');
  if (!res.ok) throw new Error(`تعذر تحميل قائمة الحسابات (${res.status})`);
  const data = await res.json();
  return Array.isArray(data.accounts) ? data.accounts : [];
};

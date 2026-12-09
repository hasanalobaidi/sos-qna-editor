async function fetchAdminTemplateAvailability() {
  try {
    const res = await fetch('/api/admin/template-availability');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return data.matrix || {};
  } catch (err) {
    console.error('Failed to fetch admin template availability:', err);
    return {};
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.fetchAdminTemplateAvailability = fetchAdminTemplateAvailability;
}

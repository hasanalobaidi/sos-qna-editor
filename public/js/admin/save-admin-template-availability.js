async function saveAdminTemplateAvailability(templateIdOrPayload, langCode, enabled) {
  try {
    let payload = {};
    if (typeof templateIdOrPayload === 'object' && templateIdOrPayload !== null) {
      payload = templateIdOrPayload;
    } else {
      payload = {
        templateId: templateIdOrPayload,
        langCode: langCode,
        enabled: !!enabled
      };
    }
    const res = await fetch('/api/admin/template-availability', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return data.success === true ? (data.matrix || true) : false;
  } catch (err) {
    console.error('Failed to save admin template availability:', err);
    return false;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.saveAdminTemplateAvailability = saveAdminTemplateAvailability;
}

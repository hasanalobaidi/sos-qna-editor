// v3.10.63 — the protection-area note at the top of the infographic text fields.
// Asks the preview template which texts are too close to another text or box
// (window.QNA.findSafeAreaCollisions inside the frame — only templates that have a protection
// area define it) and lists them in red. No list, or a template without the check → no note.
// Nothing in the design is changed here.
function refreshInfographicSafeAreaWarning() {
  const section = document.getElementById('weeklyBriefingInputsSection');
  if (!section) return;
  let note = document.getElementById('info_safe_area_warning');
  const api = document.getElementById('previewFrame')?.contentWindow?.QNA;
  const id = window.state && window.state.template;
  let list = [];
  if (id && id.startsWith('infographic-') && api && typeof api.findSafeAreaCollisions === 'function') {
    try { list = api.findSafeAreaCollisions() || []; } catch (err) { console.warn('[QNA] safe-area check failed', err); list = []; }
  }
  if (!list.length) { if (note) note.remove(); return; }

  if (!note) {
    note = document.createElement('div');
    note.id = 'info_safe_area_warning';
    note.className = 'infographic-safe-area-warning';
    note.style.cssText = 'margin:0 0 10px;padding:8px 10px;border:1px solid #f1b4bf;border-radius:8px;background:#fdecef;color:#b00020;font-size:12.5px;line-height:1.5';
  }
  if (note.parentNode !== section || section.firstChild !== note) section.prepend(note);
  const en = document.getElementById('previewFrame')?.contentDocument?.documentElement?.lang?.startsWith('en');
  note.dir = en ? 'ltr' : 'rtl';
  note.replaceChildren();
  const title = document.createElement('div');
  title.style.fontWeight = 'bold';
  title.textContent = en ? '🛡️ Protection area — shorten or move these texts:' : '🛡️ منطقة الحماية — اختصر أو حرّك هذه النصوص:';
  note.append(title);
  for (const item of list) {
    const line = document.createElement('div');
    line.textContent = '• ' + item.text;
    note.append(line);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.refreshInfographicSafeAreaWarning = refreshInfographicSafeAreaWarning;
}

// v3.13.92/93 (Hasan) — On every server (stable, beta, local), «📞 معالجة منشور الاتصال» is disabled while Google Vertex is signed out on the server,
// with the reason under the button. Asks /api/phone-calls/vertex-ready once when the button is shown and again when the
// tab regains focus while it is disabled (no polling). The button turns GREY and inactive.
window.QNA = window.QNA || {};
window.QNA.applyPhoneCallVertexReadiness = async function applyPhoneCallVertexReadiness() {
  const btn = document.getElementById('btnCompletePhoneCallPost');
  const status = document.getElementById('phoneCallCompleteStatus');
  if (!btn) return null;
  let state = null;
  try {
    const res = await fetch('/api/phone-calls/vertex-ready', { credentials: 'same-origin', cache: 'no-cache' });
    if (res.ok) state = await res.json();
  } catch (error) {
    console.warn('[QNA] vertex-ready check failed:', error && error.message);
  }
  const blocked = Boolean(state && state.enforced && state.ready === false);
  if (blocked) {
    btn.disabled = true;
    btn.dataset.vertexBlocked = '1';
    // grey and inactive (Hasan 8 Nov) — not a dimmed maroon
    btn.style.background = '#9ca3af';
    btn.style.borderColor = '#9ca3af';
    btn.style.color = '#f3f4f6';
    btn.style.boxShadow = 'none';
    btn.style.opacity = '1';
    btn.style.cursor = 'not-allowed';
    btn.title = state.message || '';
    if (status) { status.textContent = state.message || ''; status.style.display = 'block'; status.dataset.vertexMessage = '1'; }
  } else if (btn.dataset.vertexBlocked === '1') {
    btn.disabled = false;
    delete btn.dataset.vertexBlocked;
    btn.style.background = '#8A1538';
    btn.style.borderColor = '#8A1538';
    btn.style.color = '';
    btn.style.boxShadow = '';
    btn.style.opacity = '';
    btn.style.cursor = '';
    btn.title = '';
    if (status && status.dataset.vertexMessage === '1') { status.textContent = ''; status.style.display = 'none'; delete status.dataset.vertexMessage; }
  }
  if (!window.QNA._phoneCallVertexFocusBound) {
    window.QNA._phoneCallVertexFocusBound = true;
    window.addEventListener('focus', () => {
      const b = document.getElementById('btnCompletePhoneCallPost');
      if (b && b.dataset.vertexBlocked === '1') window.QNA.applyPhoneCallVertexReadiness();
    });
  }
  return state;
};

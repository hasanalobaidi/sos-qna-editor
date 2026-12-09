window.QNA = window.QNA || {};

// Testing convenience: a small floating control to switch between fixed editor
// names without typing an email. Picking a name calls /api/quick-switch and
// reloads. The admin identity is excluded (it still needs a password).
window.QNA.installUserSwitcher = function installUserSwitcher() {
  if (document.getElementById('userSwitcher')) return;

  const ADMIN_NAMES = ['حسن العبيدي'];
  const all = Array.isArray(window.QNA.fixedEditorNames) ? window.QNA.fixedEditorNames : [];
  const names = all.filter(n => ADMIN_NAMES.indexOf(String(n).trim()) === -1);
  if (!names.length) return;

  const current = (window.QNA.editorProfile && window.QNA.editorProfile.name) || '';

  const wrap = document.createElement('div');
  wrap.id = 'userSwitcher';
  wrap.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:10000;background:#fff;border:1px solid #d1d5db;border-radius:10px;box-shadow:0 4px 16px rgba(0,0,0,0.14);padding:6px 8px;display:flex;align-items:center;gap:6px;font-size:12px;font-family:inherit;';

  const label = document.createElement('span');
  label.textContent = 'تبديل المستخدم (اختبار):';
  label.style.cssText = 'color:#6b7280;white-space:nowrap;';

  const select = document.createElement('select');
  select.style.cssText = 'font-size:12px;padding:3px 6px;border:1px solid #d1d5db;border-radius:6px;max-width:160px;';
  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = current ? `أنت: ${current}` : 'اختر اسماً...';
  select.appendChild(placeholder);
  names.forEach(n => {
    const opt = document.createElement('option');
    opt.value = n;
    opt.textContent = n;
    select.appendChild(opt);
  });

  select.addEventListener('change', async () => {
    const name = select.value;
    if (!name) return;
    select.disabled = true;
    try {
      const res = await fetch('/api/quick-switch', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name })
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        alert(data.error || 'تعذّر تبديل المستخدم');
        select.disabled = false;
        select.value = '';
        return;
      }
      window.location.reload();
    } catch (err) {
      alert('تعذّر تبديل المستخدم');
      select.disabled = false;
    }
  });

  wrap.appendChild(label);
  wrap.appendChild(select);
  document.body.appendChild(wrap);
};

window.QNA.installUserSwitcher();

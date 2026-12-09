window.QNA = window.QNA || {};

// Greys out (or restores) the topbar «الإنفوجرافيك» dropdown. Disabled = still visible, not usable.
// Remembers the state so a dropdown drawn later can be brought in line. Returns false if not drawn yet.
window.QNA.applyInfographicsDropdownEnabled = function applyInfographicsDropdownEnabled(enabled) {
  window.QNA.infographicsEnabled = enabled !== false;
  const isOn = window.QNA.infographicsEnabled;
  const wrap = document.getElementById('infographicsPickerWrap');
  const select = document.getElementById('infographicSectionSelect');
  if (!wrap || !select) return false;

  select.disabled = !isOn;
  if (!isOn) select.value = '';
  wrap.classList.toggle('is-infographics-disabled', !isOn);
  wrap.setAttribute('aria-disabled', String(!isOn));
  wrap.title = isOn ? '' : 'قسم الإنفوجرافيك غير مفعّل حالياً من لوحة الإدارة';
  return true;
};

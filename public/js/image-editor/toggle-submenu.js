export function toggleSubmenu(submenuEl, forceOpen = null) {
  if (!submenuEl) return;
  const isCurrentlyOpen = submenuEl.classList.contains('is-open');
  const targetState = forceOpen !== null ? forceOpen : !isCurrentlyOpen;

  if (targetState) {
    submenuEl.classList.add('is-open');
  } else {
    submenuEl.classList.remove('is-open');
  }
}

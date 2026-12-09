import { toggleSubmenu } from './toggle-submenu.js';

export function initSubmenus() {
  const headers = document.querySelectorAll('.sidebar-submenu-header');
  headers.forEach(header => {
    header.addEventListener('click', () => {
      const parent = header.closest('.sidebar-submenu');
      if (parent) {
        toggleSubmenu(parent);
      }
    });
  });
}

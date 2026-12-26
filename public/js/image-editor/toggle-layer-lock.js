import { state } from './state.js';
import { renderLayersList } from './render-layers-list.js';

export function toggleLayerLock(layerId) {
  const layer = state.layers.find(l => l.id === layerId);
  if (!layer) return;

  layer.isLocked = !layer.isLocked;

  if (layer.el) {
    if (layer.isLocked) {
      layer.el.classList.add('is-locked');
      layer.el.setAttribute('data-locked', 'true');
    } else {
      layer.el.classList.remove('is-locked');
      layer.el.removeAttribute('data-locked');
    }
  }

  // Update Lock button in right panel
  const btnLock = document.getElementById('btnToggleLock');
  if (btnLock && state.selectedLayerId === layerId) {
    btnLock.classList.toggle('is-active', !!layer.isLocked);
    const lockText = btnLock.querySelector('[data-i18n]');
    if (lockText) {
      if (layer.isLocked) {
        lockText.setAttribute('data-i18n', 'unlockLayer');
        lockText.innerHTML = state.lang === 'ar' ? '🔓 إلغاء القفل' : '🔓 Unlock';
      } else {
        lockText.setAttribute('data-i18n', 'lockLayer');
        lockText.innerHTML = state.lang === 'ar' ? '🔒 قفل العنصر' : '🔒 Lock';
      }
    }
  }

  renderLayersList();
}

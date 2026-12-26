import { state } from './state.js';
import { selectLayer } from './select-layer.js';
import { removeLayer } from './remove-layer.js';
import { toggleLayerLock } from './toggle-layer-lock.js';
import { getLayerKind } from './get-layer-kind.js';

// The layers list is grouped by object kind so a busy canvas stays readable: all
// text together, all imported images together, all drawn objects together.
// Order within a group still follows z-order (topmost first), and the group order
// itself is fixed so a layer does not appear to jump around as kinds come and go.
const GROUPS = [
  { kind: 'text',  ar: '🔠 النصوص',            en: '🔠 Text layers' },
  { kind: 'image', ar: '🖼️ الصور والشعارات',   en: '🖼️ Images & logos' },
  { kind: 'shape', ar: '⬛ الأشكال المرسومة',   en: '⬛ Drawn objects' }
];

export function renderLayersList() {
  const container = document.getElementById('layersList');
  if (!container) return;
  
  container.innerHTML = '';
  
  if (state.layers.length === 0) {
    const emptyEl = document.createElement('div');
    emptyEl.className = 'empty-layers-message';
    emptyEl.style.textAlign = 'center';
    emptyEl.style.color = '#777';
    emptyEl.style.fontSize = '12px';
    emptyEl.style.padding = '20px 0';
    emptyEl.textContent = state.lang === 'ar' ? 'لا توجد طبقات حالياً' : 'No layers active';
    container.appendChild(emptyEl);
    return;
  }
  
  // Render in reverse so top layer shows on top of list
  const reversedLayers = [...state.layers].reverse();

  // Grouped by kind; a group with no layers is not drawn at all, so the list never
  // shows an empty heading.
  const buckets = new Map(GROUPS.map(g => [g.kind, []]));
  for (const layer of reversedLayers) {
    const bucket = buckets.get(getLayerKind(layer));
    if (bucket) bucket.push(layer);
  }

  GROUPS.forEach(group => {
    const layersInGroup = buckets.get(group.kind) || [];
    if (!layersInGroup.length) return;

    const heading = document.createElement('div');
    heading.className = 'layers-group-heading';
    heading.style.cssText = 'font-size:11px; font-weight:700; color:#9a9a9a; letter-spacing:.02em;'
      + ' padding:10px 2px 4px; border-top:1px solid #333; margin-top:4px;';
    heading.textContent = `${state.lang === 'en' ? group.en : group.ar}  (${layersInGroup.length})`;
    container.appendChild(heading);

    layersInGroup.forEach(layer => {
    const itemEl = document.createElement('div');
    itemEl.className = `layer-item ${layer.isLocked ? 'is-locked' : ''}`;
    if (state.selectedLayerId === layer.id) {
      itemEl.classList.add('is-active');
    }
    itemEl.dataset.layerId = layer.id;
    
    // Thumbnail
    const thumbEl = document.createElement('div');
    thumbEl.className = 'layer-item-thumb';
    if (layer.type === 'text') {
      // A text layer has no src; a bare <img> would render as a broken-image icon.
      thumbEl.textContent = 'A';
      thumbEl.style.color = '#333';
      thumbEl.style.fontWeight = '700';
    } else if (layer.type === 'shape') {
      thumbEl.style.background = layer.fillColor || '#8a1538';
    } else {
      const thumbImg = document.createElement('img');
      thumbImg.src = layer.src;
      thumbEl.appendChild(thumbImg);
    }
    itemEl.appendChild(thumbEl);
    
    // Title
    const titleEl = document.createElement('div');
    titleEl.className = 'layer-item-title';
    titleEl.textContent = layer.name + (layer.isLocked ? ' 🔒' : '');
    itemEl.appendChild(titleEl);

    // Actions Wrapper
    const actionsWrapper = document.createElement('div');
    actionsWrapper.style.display = 'flex';
    actionsWrapper.style.alignItems = 'center';
    actionsWrapper.style.gap = '4px';

    // Lock Button
    const lockBtn = document.createElement('button');
    lockBtn.className = `btn-layer-action-mini ${layer.isLocked ? 'is-locked' : ''}`;
    lockBtn.innerHTML = layer.isLocked ? '🔒' : '🔓';
    lockBtn.title = layer.isLocked ? (state.lang === 'ar' ? 'إلغاء القفل' : 'Unlock Layer') : (state.lang === 'ar' ? 'قفل الطبقة' : 'Lock Layer');
    lockBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleLayerLock(layer.id);
    });
    actionsWrapper.appendChild(lockBtn);
    
    // Delete Button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn-layer-delete';
    deleteBtn.innerHTML = `
      <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
        <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
      </svg>
    `;
    deleteBtn.title = state.lang === 'ar' ? 'حذف الطبقة' : 'Delete Layer';
    deleteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      removeLayer(layer.id);
    });
    actionsWrapper.appendChild(deleteBtn);

    itemEl.appendChild(actionsWrapper);
    
    // Select click
    itemEl.addEventListener('click', () => {
      selectLayer(layer.id);
    });
    
    container.appendChild(itemEl);
    });
  });
}

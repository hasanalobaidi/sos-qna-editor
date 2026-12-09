import { state } from './state.js';
import { getSelectedLayer } from './get-selected-layer.js';
import { addImage } from './add-image.js';
import { addShapeLayer } from './add-shape-layer.js';
import { addTextLayer } from './add-text-layer.js';
import { bindTextLayerEditing } from './bind-text-layer-editing.js';
import { applyTextLayerStyles } from './apply-text-layer-styles.js';
import { installTextPanel } from './install-text-panel.js';
import { installPagesPanel } from './install-pages-panel.js';
import { installGuidesControl } from './install-guides-control.js';
import { installAlignTools } from './install-align-tools.js';
import { installIconLibrary } from './install-icon-library.js';
import { installQnaBrandPanel } from './install-qna-brand-panel.js';
import { installGovLogosPanel } from './install-gov-logos-panel.js';
import { installEffectsPanel } from './install-effects-panel.js';
import { installLinePanel } from './install-line-panel.js';
import { installFramePanel } from './install-frame-panel.js';
import { addImageFrameLayer } from './add-image-frame-layer.js';
import { addLineLayer } from './add-line-layer.js';
import { installHistoryTracking } from './install-history-tracking.js';
import { installUndoRedoShortcuts } from './install-undo-redo-shortcuts.js';
import { updateIconColor } from './update-icon-color.js';
import { toggleLayerInSelection } from './toggle-layer-in-selection.js';
import { restoreDesignFromArchive } from './restore-design-from-archive.js';
import { syncTextPanelFromLayer } from './sync-text-panel-from-layer.js';
import { setCanvasSize } from './set-canvas-size.js';
import { initSubmenus } from './init-submenus.js';
import { updateLayerTransform } from './update-layer-transform.js';
import { updateLayerSize } from './update-layer-size.js';
import { updateLayerCrop } from './update-layer-crop.js';
import { updateLayerFeather } from './update-layer-feather.js';
import { setFeatherLength } from './set-feather-length.js';
import { setUniformFeather } from './set-uniform-feather.js';
import { toggleLayerFlip } from './toggle-layer-flip.js';
import { toggleLayerLock } from './toggle-layer-lock.js';
import { removeLayer } from './remove-layer.js';
import { updateLayerBorderRadius } from './update-layer-border-radius.js';
import { updateLayerStroke } from './update-layer-stroke.js';
import { updateLayerFill } from './update-layer-fill.js';
import { updateLayerShadow } from './update-layer-shadow.js';
import { updateLayerFilters } from './update-layer-filters.js';
import { duplicateLayer } from './duplicate-layer.js';
import { resetLayerAdjustments } from './reset-layer-adjustments.js';
import { changeLayerDepth } from './change-layer-depth.js';
import { selectLayer } from './select-layer.js';
import { exportCanvas } from './export-canvas.js';
import { clearCanvas } from './clear-canvas.js';
import { translatePage } from './translate-page.js';
import { getLogoEditorStartLanguage } from './get-logo-editor-start-language.js';
import { useInPost } from './use-in-post.js';
import { installTemplateConverterLink } from './install-template-converter-link.js';
import { installCornerRadiusControls } from './install-corner-radius-controls.js';
import { installPlainTextPaste } from './install-plain-text-paste.js';
import { installKashidaEditGuard } from './install-kashida-edit-guard.js';

// Setup upload interactions
const uploadZone = document.getElementById('uploadZone');
const fileInput = document.getElementById('fileInput');

uploadZone.addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', (e) => {
  const files = Array.from(e.target.files);
  files.forEach(file => {
    if (file.type.startsWith('image/')) {
      addImage(file);
    }
  });
  fileInput.value = '';
});

uploadZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  uploadZone.classList.add('dragover');
});

uploadZone.addEventListener('dragleave', () => {
  uploadZone.classList.remove('dragover');
});

uploadZone.addEventListener('drop', (e) => {
  e.preventDefault();
  uploadZone.classList.remove('dragover');
  const files = Array.from(e.dataTransfer.files);
  files.forEach(file => {
    if (file.type.startsWith('image/')) {
      addImage(file);
    }
  });
});

// Workspace drag & drop compatibility
const workspace = document.getElementById('workspace');
workspace.addEventListener('dragover', (e) => e.preventDefault());
workspace.addEventListener('drop', (e) => {
  e.preventDefault();
  const files = Array.from(e.dataTransfer.files);
  files.forEach(file => {
    if (file.type.startsWith('image/')) {
      addImage(file);
    }
  });
});

// Workspace canvas click-out to deselect
const canvasContainer = document.getElementById('canvasContainer');
canvasContainer.addEventListener('mousedown', (e) => {
  if (e.target === canvasContainer) {
    selectLayer(null);
  }
});
canvasContainer.addEventListener('touchstart', (e) => {
  if (e.target === canvasContainer) {
    selectLayer(null);
  }
});

// Helper for slider + number inputs
function bindNumericInput(sliderId, inputId, onUpdate) {
  const slider = document.getElementById(sliderId);
  const input = document.getElementById(inputId);
  if (!slider || !input) return;
  const handler = (val) => {
    const selected = getSelectedLayer();
    if (!selected) return;
    const num = parseFloat(val);
    if (!isNaN(num)) onUpdate(selected.id, num);
  };
  slider.addEventListener('input', (e) => handler(e.target.value));
  input.addEventListener('input', (e) => handler(e.target.value));
}

// Helper for Hex color text inputs with validation & two-way sync
function bindHexColorInput(hexInputId, colorPickerId, onUpdate) {
  const hexInput = document.getElementById(hexInputId);
  const colorPicker = document.getElementById(colorPickerId);
  if (!hexInput) return;

  const applyHex = (val) => {
    const selected = getSelectedLayer();
    if (!selected) return;
    let cleanHex = (val || '').trim();
    if (!cleanHex.startsWith('#')) cleanHex = '#' + cleanHex;
    if (/^#[0-9A-Fa-f]{6}$/.test(cleanHex)) {
      if (colorPicker) colorPicker.value = cleanHex;
      onUpdate(selected.id, cleanHex);
    }
  };

  hexInput.addEventListener('input', (e) => applyHex(e.target.value));
  hexInput.addEventListener('change', (e) => applyHex(e.target.value));
}

// Bind transform controls
bindNumericInput('sliderX', 'inputX', (id, val) => updateLayerTransform(id, { x: val }));
bindNumericInput('sliderY', 'inputY', (id, val) => updateLayerTransform(id, { y: val }));
bindNumericInput('sliderWidth', 'inputWidth', (id, val) => updateLayerSize(id, { width: val }));
bindNumericInput('sliderHeight', 'inputHeight', (id, val) => updateLayerSize(id, { height: val }));
bindNumericInput('sliderScale', 'inputScale', (id, val) => updateLayerTransform(id, { scale: val }));
bindNumericInput('sliderRotate', 'inputRotate', (id, val) => updateLayerTransform(id, { rotate: val }));
bindNumericInput('sliderOpacity', 'inputOpacity', (id, val) => updateLayerTransform(id, { opacity: val }));

// Bind Flips
document.getElementById('btnFlipX')?.addEventListener('click', () => {
  const selected = getSelectedLayer();
  if (selected) toggleLayerFlip(selected.id, 'x');
});
document.getElementById('btnFlipY')?.addEventListener('click', () => {
  const selected = getSelectedLayer();
  if (selected) toggleLayerFlip(selected.id, 'y');
});

// Bind Shape Fill Controls
document.getElementById('inputFillColor')?.addEventListener('input', (e) => {
  const selected = getSelectedLayer();
  if (selected) updateLayerFill(selected.id, { color: e.target.value });
});
bindHexColorInput('inputFillColorHex', 'inputFillColor', (id, hex) => updateLayerFill(id, { color: hex }));
bindNumericInput('sliderFillOpacity', 'inputFillOpacity', (id, val) => updateLayerFill(id, { opacity: val }));

// Bind Stroke Controls
bindNumericInput('sliderStrokeWidth', 'inputStrokeWidth', (id, val) => updateLayerStroke(id, { width: val }));
document.getElementById('inputStrokeColor')?.addEventListener('input', (e) => {
  const selected = getSelectedLayer();
  if (selected) updateLayerStroke(selected.id, { color: e.target.value });
});
bindHexColorInput('inputStrokeColorHex', 'inputStrokeColor', (id, hex) => updateLayerStroke(id, { color: hex }));
bindNumericInput('sliderStrokeRoundness', 'inputStrokeRoundness', (id, val) => updateLayerStroke(id, { roundness: val }));

// Bind Corner Radius
bindNumericInput('sliderRadius', 'inputRadius', (id, val) => updateLayerBorderRadius(id, val));

// Bind Crop controls
bindNumericInput('sliderCropTop', 'inputCropTop', (id, val) => updateLayerCrop(id, { cropTop: val }));
bindNumericInput('sliderCropBottom', 'inputCropBottom', (id, val) => updateLayerCrop(id, { cropBottom: val }));
bindNumericInput('sliderCropLeft', 'inputCropLeft', (id, val) => updateLayerCrop(id, { cropLeft: val }));
bindNumericInput('sliderCropRight', 'inputCropRight', (id, val) => updateLayerCrop(id, { cropRight: val }));

// Bind Feather controls
bindNumericInput('sliderUniformFeather', 'inputUniformFeather', (id, val) => setUniformFeather(id, val));
bindNumericInput('sliderFeatherLength', 'inputFeatherLength', (id, val) => setFeatherLength(id, val));
bindNumericInput('sliderFeatherRadial', 'inputFeatherRadial', (id, val) => updateLayerFeather(id, { featherRadial: val }));
bindNumericInput('sliderFeatherTop', 'inputFeatherTop', (id, val) => updateLayerFeather(id, { featherTop: val }));
bindNumericInput('sliderFeatherBottom', 'inputFeatherBottom', (id, val) => updateLayerFeather(id, { featherBottom: val }));
bindNumericInput('sliderFeatherLeft', 'inputFeatherLeft', (id, val) => updateLayerFeather(id, { featherLeft: val }));
bindNumericInput('sliderFeatherRight', 'inputFeatherRight', (id, val) => updateLayerFeather(id, { featherRight: val }));

// Bind Shadow controls
bindNumericInput('sliderShadowBlur', 'inputShadowBlur', (id, val) => updateLayerShadow(id, { blur: val }));
document.getElementById('inputShadowColor')?.addEventListener('input', (e) => {
  const selected = getSelectedLayer();
  if (selected) updateLayerShadow(selected.id, { color: e.target.value });
});
bindHexColorInput('inputShadowColorHex', 'inputShadowColor', (id, hex) => updateLayerShadow(id, { color: hex }));
bindNumericInput('sliderShadowOpacity', 'inputShadowOpacity', (id, val) => updateLayerShadow(id, { opacity: val }));
bindNumericInput('sliderShadowX', 'inputShadowX', (id, val) => updateLayerShadow(id, { x: val }));
bindNumericInput('sliderShadowY', 'inputShadowY', (id, val) => updateLayerShadow(id, { y: val }));

// Bind Filter controls
bindNumericInput('sliderInvert', 'inputInvert', (id, val) => updateLayerFilters(id, { invert: val }));
bindNumericInput('sliderBrightness', 'inputBrightness', (id, val) => updateLayerFilters(id, { brightness: val }));
bindNumericInput('sliderContrast', 'inputContrast', (id, val) => updateLayerFilters(id, { contrast: val }));
bindNumericInput('sliderGrayscale', 'inputGrayscale', (id, val) => updateLayerFilters(id, { grayscale: val }));

// Bind Quick Action buttons
document.getElementById('btnDuplicateLayer')?.addEventListener('click', () => {
  const selected = getSelectedLayer();
  if (selected) duplicateLayer(selected.id);
});
document.getElementById('btnToggleLock')?.addEventListener('click', () => {
  const selected = getSelectedLayer();
  if (selected) toggleLayerLock(selected.id);
});
document.getElementById('btnResetLayer')?.addEventListener('click', () => {
  const selected = getSelectedLayer();
  if (selected) resetLayerAdjustments(selected.id);
});
document.getElementById('btnDeleteLayer')?.addEventListener('click', () => {
  const selected = getSelectedLayer();
  if (selected) removeLayer(selected.id);
});

// Keyboard Shortcut: Delete / Backspace removes selected layer
window.addEventListener('keydown', (e) => {
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
  if (e.key === 'Delete' || e.key === 'Backspace') {
    const selected = getSelectedLayer();
    if (selected && !selected.isLocked) {
      removeLayer(selected.id);
    }
  }
});

// Bind Add Shapes
document.getElementById('btnAddSquare')?.addEventListener('click', () => addShapeLayer('square'));
document.getElementById('btnAddRectangle')?.addEventListener('click', () => addShapeLayer('rectangle'));
document.getElementById('btnAddCircle')?.addEventListener('click', () => addShapeLayer('circle'));
document.getElementById('btnAddText')?.addEventListener('click', () => {
  const layer = addTextLayer('');
  applyTextLayerStyles(layer);
  bindTextLayerEditing(layer);
  // Adding a text box is the moment you want size and colour, so the Character
  // panel opens itself rather than making you hunt for it in the accordion.
  document.getElementById('sectionTextCharacter')?.classList.add('is-open');
});

// Bound once at start-up; the controls read the selected layer from state.
installTextPanel();
installPagesPanel();
installGuidesControl();
installAlignTools();
installIconLibrary();
installQnaBrandPanel();
installGovLogosPanel();
installEffectsPanel();
installLinePanel();
installFramePanel();
document.getElementById('btnAddFrame')?.addEventListener('click', () => addImageFrameLayer());
// The same constructor, told to start round: one path builds a frame, so a circular one drags,
// crops, feathers, exports and archives with no code of its own. Two builders would drift the
// first time either gained a field, which is the mistake behind v2.40 and v2.50.
document.getElementById('btnAddCircleFrame')?.addEventListener('click', () => addImageFrameLayer('circle'));
document.getElementById('btnAddLine')?.addEventListener('click', () => addLineLayer());
installUndoRedoShortcuts();
installHistoryTracking();
installTemplateConverterLink();
// Bound once; the delegated listener reads the selection at edit time, so it also covers any
// panel that declares the same attributes later.
installCornerRadiusControls();
// Delegated once: pasted web text must never bring its own font, colour or size.
installPlainTextPaste();
// Typing happens on the plain text; the justified form returns when the box is left.
installKashidaEditGuard();

// Recolour a placed icon: rebuilds its SVG, since CSS cannot restyle inside an <img>.
(() => {
  const picker = document.getElementById('iconLayerColor');
  const hex = document.getElementById('iconLayerColorHex');
  const apply = (value) => {
    if (!/^#[0-9a-fA-F]{6}$/.test(value)) return;
    updateIconColor(state.selectedLayerId, value);
    if (picker) picker.value = value;
    if (hex) hex.value = value;
  };
  picker?.addEventListener('input', () => apply(picker.value));
  hex?.addEventListener('input', () => apply(hex.value));
})();

// Shift-click a layer to add or remove it from the multi-selection. Bound on the
// canvas rather than per layer, so layers added later are covered automatically.
document.getElementById('canvasContainer')?.addEventListener('mousedown', (e) => {
  if (!e.shiftKey) return;
  const el = e.target.closest('.layer-element');
  if (!el) return;
  e.preventDefault();
  e.stopPropagation();
  toggleLayerInSelection(el.id.replace('layer-el-', ''));
}, true);

// Bind ordering actions
document.getElementById('btnBringToFront')?.addEventListener('click', () => {
  const selected = getSelectedLayer();
  if (selected) changeLayerDepth(selected.id, 'bringToFront');
});
document.getElementById('btnMoveUp')?.addEventListener('click', () => {
  const selected = getSelectedLayer();
  if (selected) changeLayerDepth(selected.id, 'moveUp');
});
document.getElementById('btnMoveDown')?.addEventListener('click', () => {
  const selected = getSelectedLayer();
  if (selected) changeLayerDepth(selected.id, 'moveDown');
});
document.getElementById('btnSendToBack')?.addEventListener('click', () => {
  const selected = getSelectedLayer();
  if (selected) changeLayerDepth(selected.id, 'sendToBack');
});

// Bind Canvas / Page Size Selection
const selectCanvasSize = document.getElementById('selectCanvasSize');
if (selectCanvasSize) {
  selectCanvasSize.addEventListener('change', (e) => {
    const val = e.target.value;
    if (val === 'custom') {
      const w = document.getElementById('inputCustomWidth')?.value || 1200;
      const h = document.getElementById('inputCustomHeight')?.value || 800;
      setCanvasSize('custom', w, h);
    } else {
      setCanvasSize(val);
    }
  });
}

document.getElementById('btnApplyCustomSize')?.addEventListener('click', () => {
  const w = document.getElementById('inputCustomWidth')?.value || 1200;
  const h = document.getElementById('inputCustomHeight')?.value || 800;
  setCanvasSize('custom', w, h);
});

// Bind page actions
document.getElementById('btnClear')?.addEventListener('click', clearCanvas);
document.getElementById('btnExport')?.addEventListener('click', exportCanvas);
document.getElementById('btnUseInPost')?.addEventListener('click', useInPost);

// Bind languages switcher
document.querySelectorAll('[data-lang-btn]').forEach(btn => {
  btn.addEventListener('click', () => {
    translatePage(btn.dataset.langBtn);
  });
});

// Init
initSubmenus();
setCanvasSize('4:3');
selectLayer(null);
translatePage(getLogoEditorStartLanguage());

// Reopening an archived design: /image-editor?design=<filename>
(async () => {
  const name = new URLSearchParams(location.search).get('design');
  if (!name) return;
  try {
    const res = await fetch(`/api/design-archive/load?name=${encodeURIComponent(name)}`);
    if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || 'load failed');
    const restored = await restoreDesignFromArchive(await res.json());
    console.log(`Design restored from archive: ${restored} layer(s)`);
  } catch (err) {
    console.warn('Could not reopen this design:', err);
  }
})();

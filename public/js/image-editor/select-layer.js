import { state } from './state.js';
import { syncTextPanelFromLayer } from './sync-text-panel-from-layer.js';
import { syncIconPanelFromLayer } from './sync-icon-panel-from-layer.js';
import { syncEffectsPanelFromLayer } from './sync-effects-panel-from-layer.js';
import { syncLinePanelFromLayer } from './sync-line-panel-from-layer.js';
import { syncFramePanelFromLayer } from './sync-frame-panel-from-layer.js';
import { syncCornerRadiusControls } from './sync-corner-radius-controls.js';
import { applyPanelVisibilityForLayer } from './apply-panel-visibility-for-layer.js';

export function selectLayer(layerId) {
  // A plain click replaces the selection; shift-click (toggleLayerInSelection)
  // is what extends it. Without this reset a multi-selection would silently
  // persist and the next align would move layers the editor thought were free.
  state.selectedLayerIds = layerId ? [layerId] : [];
  for (const l of state.layers) {
    if (l.el) l.el.classList.toggle('is-multi-selected', l.id === layerId);
  }

  state.selectedLayerId = layerId;
  
  // Highlight layer inside the workspace canvas
  state.layers.forEach(l => {
    if (l.id === layerId) {
      l.el.classList.add('is-active');
    } else {
      l.el.classList.remove('is-active');
    }
  });
  
  // Highlight item in left layers panel list
  const listItems = document.querySelectorAll('.layer-item');
  listItems.forEach(item => {
    if (item.dataset.layerId === layerId) {
      item.classList.add('is-active');
    } else {
      item.classList.remove('is-active');
    }
  });
  
  // Standard Transform Controls
  const sliderX = document.getElementById('sliderX');
  const inputX = document.getElementById('inputX');
  const valX = document.getElementById('valX');
  
  const sliderY = document.getElementById('sliderY');
  const inputY = document.getElementById('inputY');
  const valY = document.getElementById('valY');

  const sliderWidth = document.getElementById('sliderWidth');
  const inputWidth = document.getElementById('inputWidth');
  const valWidth = document.getElementById('valWidth');

  const sliderHeight = document.getElementById('sliderHeight');
  const inputHeight = document.getElementById('inputHeight');
  const valHeight = document.getElementById('valHeight');
  
  const sliderScale = document.getElementById('sliderScale');
  const inputScale = document.getElementById('inputScale');
  const valScale = document.getElementById('valScale');
  
  const sliderRotate = document.getElementById('sliderRotate');
  const inputRotate = document.getElementById('inputRotate');
  const valRotate = document.getElementById('valRotate');
  
  const sliderOpacity = document.getElementById('sliderOpacity');
  const inputOpacity = document.getElementById('inputOpacity');
  const valOpacity = document.getElementById('valOpacity');

  // Flip Buttons
  const btnFlipX = document.getElementById('btnFlipX');
  const btnFlipY = document.getElementById('btnFlipY');

  // Shape Fill Controls
  const sectionShapeFill = document.getElementById('sectionShapeFill');
  const inputFillColor = document.getElementById('inputFillColor');
  const inputFillColorHex = document.getElementById('inputFillColorHex');
  const sliderFillOpacity = document.getElementById('sliderFillOpacity');
  const inputFillOpacity = document.getElementById('inputFillOpacity');
  const valFillOpacity = document.getElementById('valFillOpacity');

  // Stroke Controls
  const sliderStrokeWidth = document.getElementById('sliderStrokeWidth');
  const inputStrokeWidth = document.getElementById('inputStrokeWidth');
  const valStrokeWidth = document.getElementById('valStrokeWidth');
  const inputStrokeColor = document.getElementById('inputStrokeColor');
  const inputStrokeColorHex = document.getElementById('inputStrokeColorHex');
  const sliderStrokeRoundness = document.getElementById('sliderStrokeRoundness');
  const inputStrokeRoundness = document.getElementById('inputStrokeRoundness');
  const valStrokeRoundness = document.getElementById('valStrokeRoundness');

  // Corner Radius Control
  const sliderRadius = document.getElementById('sliderRadius');
  const inputRadius = document.getElementById('inputRadius');
  const valRadius = document.getElementById('valRadius');

  // Crop Controls
  const sliderCropTop = document.getElementById('sliderCropTop');
  const inputCropTop = document.getElementById('inputCropTop');
  const valCropTop = document.getElementById('valCropTop');

  const sliderCropBottom = document.getElementById('sliderCropBottom');
  const inputCropBottom = document.getElementById('inputCropBottom');
  const valCropBottom = document.getElementById('valCropBottom');

  const sliderCropLeft = document.getElementById('sliderCropLeft');
  const inputCropLeft = document.getElementById('inputCropLeft');
  const valCropLeft = document.getElementById('valCropLeft');

  const sliderCropRight = document.getElementById('sliderCropRight');
  const inputCropRight = document.getElementById('inputCropRight');
  const valCropRight = document.getElementById('valCropRight');

  // Feather Controls
  const sliderUniformFeather = document.getElementById('sliderUniformFeather');
  const inputUniformFeather = document.getElementById('inputUniformFeather');
  const valUniformFeather = document.getElementById('valUniformFeather');

  const sliderFeatherLength = document.getElementById('sliderFeatherLength');
  const inputFeatherLength = document.getElementById('inputFeatherLength');
  const valFeatherLength = document.getElementById('valFeatherLength');

  const sliderFeatherRadial = document.getElementById('sliderFeatherRadial');
  const inputFeatherRadial = document.getElementById('inputFeatherRadial');
  const valFeatherRadial = document.getElementById('valFeatherRadial');

  const sliderFeatherTop = document.getElementById('sliderFeatherTop');
  const inputFeatherTop = document.getElementById('inputFeatherTop');
  const valFeatherTop = document.getElementById('valFeatherTop');

  const sliderFeatherBottom = document.getElementById('sliderFeatherBottom');
  const inputFeatherBottom = document.getElementById('inputFeatherBottom');
  const valFeatherBottom = document.getElementById('valFeatherBottom');

  const sliderFeatherLeft = document.getElementById('sliderFeatherLeft');
  const inputFeatherLeft = document.getElementById('inputFeatherLeft');
  const valFeatherLeft = document.getElementById('valFeatherLeft');

  const sliderFeatherRight = document.getElementById('sliderFeatherRight');
  const inputFeatherRight = document.getElementById('inputFeatherRight');
  const valFeatherRight = document.getElementById('valFeatherRight');

  // Shadow Controls
  const sliderShadowBlur = document.getElementById('sliderShadowBlur');
  const inputShadowBlur = document.getElementById('inputShadowBlur');
  const valShadowBlur = document.getElementById('valShadowBlur');
  const inputShadowColor = document.getElementById('inputShadowColor');
  const inputShadowColorHex = document.getElementById('inputShadowColorHex');
  const sliderShadowOpacity = document.getElementById('sliderShadowOpacity');
  const inputShadowOpacity = document.getElementById('inputShadowOpacity');
  const valShadowOpacity = document.getElementById('valShadowOpacity');
  const sliderShadowX = document.getElementById('sliderShadowX');
  const inputShadowX = document.getElementById('inputShadowX');
  const valShadowX = document.getElementById('valShadowX');
  const sliderShadowY = document.getElementById('sliderShadowY');
  const inputShadowY = document.getElementById('inputShadowY');
  const valShadowY = document.getElementById('valShadowY');

  // Filters Controls
  const sliderInvert = document.getElementById('sliderInvert');
  const inputInvert = document.getElementById('inputInvert');
  const valInvert = document.getElementById('valInvert');
  const sliderBrightness = document.getElementById('sliderBrightness');
  const inputBrightness = document.getElementById('inputBrightness');
  const valBrightness = document.getElementById('valBrightness');
  const sliderContrast = document.getElementById('sliderContrast');
  const inputContrast = document.getElementById('inputContrast');
  const valContrast = document.getElementById('valContrast');
  const sliderGrayscale = document.getElementById('sliderGrayscale');
  const inputGrayscale = document.getElementById('inputGrayscale');
  const valGrayscale = document.getElementById('valGrayscale');

  // Layer Ordering & Action Buttons
  const btnBringToFront = document.getElementById('btnBringToFront');
  const btnMoveUp = document.getElementById('btnMoveUp');
  const btnMoveDown = document.getElementById('btnMoveDown');
  const btnSendToBack = document.getElementById('btnSendToBack');
  const btnDuplicateLayer = document.getElementById('btnDuplicateLayer');
  const btnToggleLock = document.getElementById('btnToggleLock');
  const btnResetLayer = document.getElementById('btnResetLayer');
  const btnDeleteLayer = document.getElementById('btnDeleteLayer');
  
  const allControls = [
    sliderX, inputX, sliderY, inputY,
    sliderWidth, inputWidth, sliderHeight, inputHeight,
    sliderScale, inputScale, sliderRotate, inputRotate, sliderOpacity, inputOpacity,
    btnFlipX, btnFlipY,
    inputFillColor, inputFillColorHex, sliderFillOpacity, inputFillOpacity,
    sliderStrokeWidth, inputStrokeWidth, inputStrokeColor, inputStrokeColorHex, sliderStrokeRoundness, inputStrokeRoundness,
    sliderRadius, inputRadius,
    sliderCropTop, inputCropTop, sliderCropBottom, inputCropBottom, sliderCropLeft, inputCropLeft, sliderCropRight, inputCropRight,
    sliderUniformFeather, inputUniformFeather, sliderFeatherLength, inputFeatherLength, sliderFeatherRadial, inputFeatherRadial,
    sliderFeatherTop, inputFeatherTop, sliderFeatherBottom, inputFeatherBottom, sliderFeatherLeft, inputFeatherLeft, sliderFeatherRight, inputFeatherRight,
    sliderShadowBlur, inputShadowBlur, inputShadowColor, inputShadowColorHex, sliderShadowOpacity, inputShadowOpacity, sliderShadowX, inputShadowX, sliderShadowY, inputShadowY,
    sliderInvert, inputInvert, sliderBrightness, inputBrightness, sliderContrast, inputContrast, sliderGrayscale, inputGrayscale,
    btnBringToFront, btnMoveUp, btnMoveDown, btnSendToBack, btnDuplicateLayer, btnToggleLock, btnResetLayer, btnDeleteLayer
  ];

  const selected = state.layers.find(l => l.id === layerId);
  
  if (selected) {
    // Enable all controls
    allControls.forEach(el => {
      if (el) el.disabled = false;
    });

    // One mechanism decides which property panels apply to this kind of object,
    // driven by each panel's data-layer-types. The text sync below only FILLS
    // values — it no longer also decides visibility.
    applyPanelVisibilityForLayer(selected);
    syncTextPanelFromLayer(selected);
    syncIconPanelFromLayer(selected);
    syncEffectsPanelFromLayer(selected);
    syncLinePanelFromLayer(selected);
    syncFramePanelFromLayer(selected);
    // The per-corner rounding belongs to whichever type is selected, so it is refilled beside
    // the panels it lives in rather than remembering the previous layer's numbers.
    syncCornerRadiusControls(selected);
    
    // Set Transform Values
    if (sliderX) sliderX.value = selected.x;
    if (inputX) inputX.value = selected.x;
    if (valX) valX.textContent = `${selected.x} px`;
    
    if (sliderY) sliderY.value = selected.y;
    if (inputY) inputY.value = selected.y;
    if (valY) valY.textContent = `${selected.y} px`;

    if (sliderWidth) sliderWidth.value = selected.width;
    if (inputWidth) inputWidth.value = selected.width;
    if (valWidth) valWidth.textContent = `${selected.width} px`;

    if (sliderHeight) sliderHeight.value = selected.height;
    if (inputHeight) inputHeight.value = selected.height;
    if (valHeight) valHeight.textContent = `${selected.height} px`;
    
    if (sliderScale) sliderScale.value = selected.scale;
    if (inputScale) inputScale.value = selected.scale;
    if (valScale) valScale.textContent = `${selected.scale} %`;
    
    if (sliderRotate) sliderRotate.value = selected.rotate;
    if (inputRotate) inputRotate.value = selected.rotate;
    if (valRotate) valRotate.textContent = `${selected.rotate}°`;
    
    if (sliderOpacity) sliderOpacity.value = selected.opacity;
    if (inputOpacity) inputOpacity.value = selected.opacity;
    if (valOpacity) valOpacity.textContent = `${selected.opacity} %`;

    // Flips
    if (btnFlipX) btnFlipX.classList.toggle('is-active', !!selected.flipX);
    if (btnFlipY) btnFlipY.classList.toggle('is-active', !!selected.flipY);

    // Shape Fill
    const fColor = selected.fillColor || '#8a1538';
    const fOp = selected.fillOpacity !== undefined ? selected.fillOpacity : 100;
    if (inputFillColor) inputFillColor.value = fColor;
    if (inputFillColorHex) inputFillColorHex.value = fColor;
    if (sliderFillOpacity) sliderFillOpacity.value = fOp;
    if (inputFillOpacity) inputFillOpacity.value = fOp;
    if (valFillOpacity) valFillOpacity.textContent = `${fOp} %`;

    // Stroke
    const sW = selected.strokeWidth || 0;
    const sC = selected.strokeColor || '#8a1538';
    const sR = selected.strokeRoundness || selected.borderRadius || 0;
    if (sliderStrokeWidth) sliderStrokeWidth.value = sW;
    if (inputStrokeWidth) inputStrokeWidth.value = sW;
    if (valStrokeWidth) valStrokeWidth.textContent = `${sW} px`;
    if (inputStrokeColor) inputStrokeColor.value = sC;
    if (inputStrokeColorHex) inputStrokeColorHex.value = sC;
    if (sliderStrokeRoundness) sliderStrokeRoundness.value = sR;
    if (inputStrokeRoundness) inputStrokeRoundness.value = sR;
    if (valStrokeRoundness) valStrokeRoundness.textContent = `${sR} %`;

    // Corner Radius
    const bRad = selected.borderRadius || 0;
    if (sliderRadius) sliderRadius.value = bRad;
    if (inputRadius) inputRadius.value = bRad;
    if (valRadius) valRadius.textContent = `${bRad} %`;

    // Crop values
    const cT = selected.cropTop || 0;
    const cB = selected.cropBottom || 0;
    const cL = selected.cropLeft || 0;
    const cR = selected.cropRight || 0;
    if (sliderCropTop) sliderCropTop.value = cT;
    if (inputCropTop) inputCropTop.value = cT;
    if (valCropTop) valCropTop.textContent = `${cT} %`;
    if (sliderCropBottom) sliderCropBottom.value = cB;
    if (inputCropBottom) inputCropBottom.value = cB;
    if (valCropBottom) valCropBottom.textContent = `${cB} %`;
    if (sliderCropLeft) sliderCropLeft.value = cL;
    if (inputCropLeft) inputCropLeft.value = cL;
    if (valCropLeft) valCropLeft.textContent = `${cL} %`;
    if (sliderCropRight) sliderCropRight.value = cR;
    if (inputCropRight) inputCropRight.value = cR;
    if (valCropRight) valCropRight.textContent = `${cR} %`;

    // Feather values
    const fT = selected.featherTop || 0;
    const fB = selected.featherBottom || 0;
    const fL = selected.featherLeft || 0;
    const fR = selected.featherRight || 0;
    const fRad = selected.featherRadial || 0;
    const avgF = Math.round((fT + fB + fL + fR) / 4);

    if (sliderUniformFeather) sliderUniformFeather.value = avgF;
    if (inputUniformFeather) inputUniformFeather.value = avgF;
    if (valUniformFeather) valUniformFeather.textContent = `${avgF} %`;

    const fLen = selected.featherLength !== undefined ? selected.featherLength : 100;
    if (sliderFeatherLength) sliderFeatherLength.value = fLen;
    if (inputFeatherLength) inputFeatherLength.value = fLen;
    if (valFeatherLength) valFeatherLength.textContent = `${fLen} %`;

    if (sliderFeatherRadial) sliderFeatherRadial.value = fRad;
    if (inputFeatherRadial) inputFeatherRadial.value = fRad;
    if (valFeatherRadial) valFeatherRadial.textContent = `${fRad} %`;

    if (sliderFeatherTop) sliderFeatherTop.value = fT;
    if (inputFeatherTop) inputFeatherTop.value = fT;
    if (valFeatherTop) valFeatherTop.textContent = `${fT} %`;
    if (sliderFeatherBottom) sliderFeatherBottom.value = fB;
    if (inputFeatherBottom) inputFeatherBottom.value = fB;
    if (valFeatherBottom) valFeatherBottom.textContent = `${fB} %`;
    if (sliderFeatherLeft) sliderFeatherLeft.value = fL;
    if (inputFeatherLeft) inputFeatherLeft.value = fL;
    if (valFeatherLeft) valFeatherLeft.textContent = `${fL} %`;
    if (sliderFeatherRight) sliderFeatherRight.value = fR;
    if (inputFeatherRight) inputFeatherRight.value = fR;
    if (valFeatherRight) valFeatherRight.textContent = `${fR} %`;

    // Shadow values
    const shBlur = selected.shadowBlur || 0;
    const shColor = selected.shadowColor || '#000000';
    const shOp = selected.shadowOpacity !== undefined ? selected.shadowOpacity : 50;
    const shX = selected.shadowX || 0;
    const shY = selected.shadowY !== undefined ? selected.shadowY : 4;
    if (sliderShadowBlur) sliderShadowBlur.value = shBlur;
    if (inputShadowBlur) inputShadowBlur.value = shBlur;
    if (valShadowBlur) valShadowBlur.textContent = `${shBlur} px`;
    if (inputShadowColor) inputShadowColor.value = shColor;
    if (inputShadowColorHex) inputShadowColorHex.value = shColor;
    if (sliderShadowOpacity) sliderShadowOpacity.value = shOp;
    if (inputShadowOpacity) inputShadowOpacity.value = shOp;
    if (valShadowOpacity) valShadowOpacity.textContent = `${shOp} %`;
    if (sliderShadowX) sliderShadowX.value = shX;
    if (inputShadowX) inputShadowX.value = shX;
    if (valShadowX) valShadowX.textContent = `${shX} px`;
    if (sliderShadowY) sliderShadowY.value = shY;
    if (inputShadowY) inputShadowY.value = shY;
    if (valShadowY) valShadowY.textContent = `${shY} px`;

    // Filters values
    const inv = selected.invert || 0;
    const br = selected.brightness !== undefined ? selected.brightness : 100;
    const ct = selected.contrast !== undefined ? selected.contrast : 100;
    const gs = selected.grayscale || 0;
    if (sliderInvert) sliderInvert.value = inv;
    if (inputInvert) inputInvert.value = inv;
    if (valInvert) valInvert.textContent = `${inv} %`;
    if (sliderBrightness) sliderBrightness.value = br;
    if (inputBrightness) inputBrightness.value = br;
    if (valBrightness) valBrightness.textContent = `${br} %`;
    if (sliderContrast) sliderContrast.value = ct;
    if (inputContrast) inputContrast.value = ct;
    if (valContrast) valContrast.textContent = `${ct} %`;
    if (sliderGrayscale) sliderGrayscale.value = gs;
    if (inputGrayscale) inputGrayscale.value = gs;
    if (valGrayscale) valGrayscale.textContent = `${gs} %`;

    if (btnToggleLock) {
      btnToggleLock.classList.toggle('is-active', !!selected.isLocked);
      const lockText = btnToggleLock.querySelector('[data-i18n]');
      if (lockText) {
        if (selected.isLocked) {
          lockText.setAttribute('data-i18n', 'unlockLayer');
          lockText.innerHTML = state.lang === 'ar' ? '🔓 إلغاء القفل' : '🔓 Unlock';
        } else {
          lockText.setAttribute('data-i18n', 'lockLayer');
          lockText.innerHTML = state.lang === 'ar' ? '🔒 قفل' : '🔒 Lock';
        }
      }
    }
    
  } else {
    // Disable inputs
    allControls.forEach(el => {
      if (el) el.disabled = true;
    });

    if (btnFlipX) btnFlipX.classList.remove('is-active');
    if (btnFlipY) btnFlipY.classList.remove('is-active');
    if (btnToggleLock) {
      btnToggleLock.classList.remove('is-active');
      const lockText = btnToggleLock.querySelector('[data-i18n]');
      if (lockText) {
        lockText.setAttribute('data-i18n', 'lockLayer');
        lockText.innerHTML = state.lang === 'ar' ? '🔒 قفل' : '🔒 Lock';
      }
    }

    // Nothing selected: every type-specific panel hides.
    applyPanelVisibilityForLayer(null);
    syncTextPanelFromLayer(null);
    syncCornerRadiusControls(null);
    syncIconPanelFromLayer(null);
    syncEffectsPanelFromLayer(null);
    syncLinePanelFromLayer(null);
    syncFramePanelFromLayer(null);
    
    // Clear displays
    if (valX) valX.textContent = '0 px';
    if (valY) valY.textContent = '0 px';
    if (valScale) valScale.textContent = '100 %';
    if (valRotate) valRotate.textContent = '0°';
    if (valOpacity) valOpacity.textContent = '100 %';
    if (valFillOpacity) valFillOpacity.textContent = '100 %';
    if (valStrokeWidth) valStrokeWidth.textContent = '0 px';
    if (valStrokeRoundness) valStrokeRoundness.textContent = '0 %';
    if (valRadius) valRadius.textContent = '0 %';
    if (valCropTop) valCropTop.textContent = '0 %';
    if (valCropBottom) valCropBottom.textContent = '0 %';
    if (valCropLeft) valCropLeft.textContent = '0 %';
    if (valCropRight) valCropRight.textContent = '0 %';
    if (valUniformFeather) valUniformFeather.textContent = '0 %';
    if (valFeatherRadial) valFeatherRadial.textContent = '0 %';
    if (valFeatherTop) valFeatherTop.textContent = '0 %';
    if (valFeatherBottom) valFeatherBottom.textContent = '0 %';
    if (valFeatherLeft) valFeatherLeft.textContent = '0 %';
    if (valFeatherRight) valFeatherRight.textContent = '0 %';
    if (valShadowBlur) valShadowBlur.textContent = '0 px';
    if (valShadowOpacity) valShadowOpacity.textContent = '50 %';
    if (valShadowX) valShadowX.textContent = '0 px';
    if (valShadowY) valShadowY.textContent = '4 px';
    if (valInvert) valInvert.textContent = '0 %';
    if (valBrightness) valBrightness.textContent = '100 %';
    if (valContrast) valContrast.textContent = '100 %';
    if (valGrayscale) valGrayscale.textContent = '0 %';
  }
}

import { state } from './state.js';

export function setCanvasSize(presetKey, customW = null, customH = null) {
  let wsW = 800;
  let wsH = 600;
  let exW = 1600;
  let exH = 1200;

  if (presetKey === '16:9') {
    wsW = 960;
    wsH = 540;
    exW = 1920;
    exH = 1080;
  } else if (presetKey === '9:16') {
    wsW = 450;
    wsH = 800;
    exW = 1080;
    exH = 1920;
  } else if (presetKey === '4:5') {
    wsW = 480;
    wsH = 600;
    exW = 1080;
    exH = 1350;
  } else if (presetKey === '1:1') {
    wsW = 600;
    wsH = 600;
    exW = 1080;
    exH = 1080;
  } else if (presetKey === 'custom') {
    const rawW = Math.max(100, Math.min(4000, parseInt(customW) || 1200));
    const rawH = Math.max(100, Math.min(4000, parseInt(customH) || 800));
    exW = rawW;
    exH = rawH;
    
    // Scale workspace to fit nicely on screen (max 900x650)
    const ratio = rawW / rawH;
    if (ratio >= 1) {
      wsW = Math.min(900, rawW);
      wsH = Math.round(wsW / ratio);
      if (wsH > 650) {
        wsH = 650;
        wsW = Math.round(wsH * ratio);
      }
    } else {
      wsH = Math.min(750, rawH);
      wsW = Math.round(wsH * ratio);
      if (wsW > 800) {
        wsW = 800;
        wsH = Math.round(wsW / ratio);
      }
    }
  } else {
    presetKey = '4:3';
    wsW = 800;
    wsH = 600;
    exW = 1600;
    exH = 1200;
  }

  state.canvasPreset = presetKey;
  state.workspaceWidth = wsW;
  state.workspaceHeight = wsH;
  state.exportWidth = exW;
  state.exportHeight = exH;

  const container = document.getElementById('canvasContainer');
  if (container) {
    container.style.width = `${wsW}px`;
    container.style.height = `${wsH}px`;
  }

  // Update dropdown & custom inputs
  const select = document.getElementById('selectCanvasSize');
  if (select && select.value !== presetKey) {
    select.value = presetKey;
  }

  const customBox = document.getElementById('customCanvasSizeRow');
  if (customBox) {
    customBox.style.display = presetKey === 'custom' ? 'flex' : 'none';
  }

  const inputCustomW = document.getElementById('inputCustomWidth');
  const inputCustomH = document.getElementById('inputCustomHeight');
  if (inputCustomW && presetKey === 'custom') inputCustomW.value = exW;
  if (inputCustomH && presetKey === 'custom') inputCustomH.value = exH;

  const badgeSize = document.getElementById('badgeCanvasDimensions');
  if (badgeSize) {
    badgeSize.textContent = `${exW} × ${exH}`;
  }
}

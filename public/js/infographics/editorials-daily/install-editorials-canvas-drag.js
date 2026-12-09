// Installs interactive pointer drag-and-drop on «افتتاحيات الصحف» newspaper blocks inside the live
// preview canvas, with magnetic column/row snap guides AND live dual-zone protection guide lines
// (protecting Doha skyscrapers & newspapers on the bottom-left and the mahogany desk/footer on the bottom-right).
// Automatically disabled during PNG export (renderMode=1).
// One function per file (Rule A1).

function installEditorialsCanvasDrag(root) {
  if (!root || root.dataset.dragInstalled === '1') return;
  var params = new URLSearchParams(location.search);
  if (params.get('renderMode') === '1') return;
  root.dataset.dragInstalled = '1';

  var canvas = document.getElementById('infographicCanvas');
  if (!canvas) return;

  var guideXEl = document.createElement('div');
  guideXEl.id = 'editorialsSnapGuideX';
  guideXEl.style.cssText = 'display:none;position:absolute;top:310px;bottom:200px;width:1.5px;background:#8A1538;opacity:0.65;pointer-events:none;z-index:50';
  var guideYEl = document.createElement('div');
  guideYEl.id = 'editorialsSnapGuideY';
  guideYEl.style.cssText = 'display:none;position:absolute;left:40px;right:40px;height:1.5px;background:#8A1538;opacity:0.65;pointer-events:none;z-index:50';
  var protLineEl = document.createElement('div');
  protLineEl.id = 'editorialsProtectionGuide';
  protLineEl.style.cssText = 'display:none;position:absolute;border-top:2.5px dashed #8A1538;pointer-events:none;z-index:55';
  var protBadge = document.createElement('span');
  protBadge.style.cssText = 'position:absolute;left:50%;transform:translateX(-50%);top:-24px;background:#8A1538;color:#fff;font-family:dinbld,din,sans-serif;font-size:15px;padding:2px 12px;border-radius:6px;white-space:nowrap';
  protLineEl.appendChild(protBadge);

  canvas.append(guideXEl, guideYEl, protLineEl);

  var dragState = null;

  root.addEventListener('pointerdown', function (ev) {
    var blockEl = ev.target && ev.target.closest ? ev.target.closest('.editorials-block') : null;
    if (!blockEl || ev.button !== 0) return;
    ev.preventDefault();
    var idx = Number(blockEl.dataset.blockIndex);
    if (!Number.isFinite(idx)) return;

    var cRect = canvas.getBoundingClientRect();
    var scale = cRect.width / (canvas.offsetWidth || 1080) || 1;
    var startLeft = parseFloat(blockEl.style.left) || 0;
    var startTop = parseFloat(blockEl.style.top) || 0;
    var blockW = parseFloat(blockEl.style.width) || 430.4;
    var blockH = parseFloat(blockEl.style.height) || 228.0;
    var isStory = document.documentElement.dataset.template === 'infographic-editorials-daily-story';

    var others = [];
    root.querySelectorAll('.editorials-block').forEach(function (other) {
      if (other === blockEl) return;
      others.push({
        x: parseFloat(other.style.left) || 0,
        y: parseFloat(other.style.top) || 0,
        width: parseFloat(other.style.width) || 430.4,
        height: parseFloat(other.style.height) || 228.0
      });
    });

    root.querySelectorAll('.editorials-block').forEach(function (el) { el.classList.remove('is-selected-block'); });
    blockEl.classList.add('is-selected-block');

    dragState = {
      blockEl: blockEl,
      index: idx,
      startClientX: ev.clientX,
      startClientY: ev.clientY,
      startLeft: startLeft,
      startTop: startTop,
      curLeft: startLeft,
      curTop: startTop,
      moved: false,
      scale: scale,
      blockW: blockW,
      blockH: blockH,
      others: others,
      isStory: isStory
    };
    try { blockEl.setPointerCapture(ev.pointerId); } catch (_) {}
  });

  root.addEventListener('pointermove', function (ev) {
    if (!dragState) return;
    var dx = (ev.clientX - dragState.startClientX) / dragState.scale;
    var dy = (ev.clientY - dragState.startClientY) / dragState.scale;
    if (!dragState.moved && Math.abs(dx) < 2 && Math.abs(dy) < 2) return;
    dragState.moved = true;

    var snapEnabled = root.dataset.gridSnap !== '0';
    var snapFn = window.QNA && window.QNA.snapEditorialsBoxPosition;
    var snapped = typeof snapFn === 'function'
      ? snapFn(dragState.startLeft + dx, dragState.startTop + dy, dragState.blockW, dragState.blockH, dragState.others, dragState.isStory, snapEnabled)
      : { x: Math.round(dragState.startLeft + dx), y: Math.round(dragState.startTop + dy), guideX: null, guideY: null, protectionLineY: null, protectionZone: 'right' };

    dragState.curLeft = snapped.x;
    dragState.curTop = snapped.y;
    dragState.blockEl.style.left = snapped.x + 'px';
    dragState.blockEl.style.top = snapped.y + 'px';

    if (snapped.guideX !== null) {
      guideXEl.style.left = snapped.guideX + 'px';
      guideXEl.style.display = 'block';
    } else {
      guideXEl.style.display = 'none';
    }
    if (snapped.guideY !== null) {
      guideYEl.style.top = snapped.guideY + 'px';
      guideYEl.style.display = 'block';
    } else {
      guideYEl.style.display = 'none';
    }
    if (snapped.protectionLineY !== null && snapped.protectionLineY !== undefined) {
      protLineEl.style.top = snapped.protectionLineY + 'px';
      if (snapped.protectionZone === 'left') {
        protLineEl.style.left = '24px';
        protLineEl.style.right = '540px';
        protBadge.textContent = 'منطقة حماية الأبراج والصحف';
      } else {
        protLineEl.style.left = '540px';
        protLineEl.style.right = '24px';
        protBadge.textContent = 'منطقة حماية الطاولة والفوتر';
      }
      protLineEl.style.display = 'block';
    } else {
      protLineEl.style.display = 'none';
    }
  });

  var finishDrag = function () {
    if (!dragState) return;
    var st = dragState;
    dragState = null;
    guideXEl.style.display = 'none';
    guideYEl.style.display = 'none';
    protLineEl.style.display = 'none';
    if (window.parent && window.parent !== window && window.parent.QNA && typeof window.parent.QNA.handleEditorialsCanvasCardMoved === 'function') {
      window.parent.QNA.handleEditorialsCanvasCardMoved(st.index, st.curLeft, st.curTop, !st.moved);
    }
  };

  root.addEventListener('pointerup', finishDrag);
  root.addEventListener('pointercancel', finishDrag);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installEditorialsCanvasDrag = installEditorialsCanvasDrag;
}
if (typeof module !== 'undefined' && module.exports) module.exports = installEditorialsCanvasDrag;

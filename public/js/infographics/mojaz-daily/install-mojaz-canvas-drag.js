// Installs interactive mouse/pointer drag-and-drop on «موجز الأخبار» cards inside the live preview
// canvas, with magnetic grid/upper-side/lower-side snap guides AND a live visual bottom protection
// boundary line above the ships. Disabled automatically during PNG export.
// One function per file (Rule A1).

function installMojazCanvasDrag(root) {
  if (!root || root.dataset.dragInstalled === '1') return;
  var params = new URLSearchParams(location.search);
  if (params.get('renderMode') === '1') return;
  root.dataset.dragInstalled = '1';

  var canvas = document.getElementById('infographicCanvas');
  if (!canvas) return;

  var guideXEl = document.createElement('div');
  guideXEl.id = 'mojazSnapGuideX';
  guideXEl.style.cssText = 'display:none;position:absolute;top:220px;bottom:240px;width:1.5px;background:#8A1538;opacity:0.65;pointer-events:none;z-index:50';
  var guideYEl = document.createElement('div');
  guideYEl.id = 'mojazSnapGuideY';
  guideYEl.style.cssText = 'display:none;position:absolute;left:50px;right:50px;height:1.5px;background:#8A1538;opacity:0.65;pointer-events:none;z-index:50';
  var protLineEl = document.createElement('div');
  protLineEl.id = 'mojazProtectionGuide';
  protLineEl.style.cssText = 'display:none;position:absolute;left:36px;right:36px;border-top:2.5px dashed #8A1538;pointer-events:none;z-index:55';
  var protBadge = document.createElement('span');
  protBadge.textContent = 'منطقة حماية صورة السفن';
  protBadge.style.cssText = 'position:absolute;left:50%;transform:translateX(-50%);top:-24px;background:#8A1538;color:#fff;font-family:dinbld,din,sans-serif;font-size:15px;padding:2px 12px;border-radius:6px;white-space:nowrap';
  protLineEl.appendChild(protBadge);

  canvas.append(guideXEl, guideYEl, protLineEl);

  var dragState = null;

  root.addEventListener('pointerdown', function (ev) {
    var cardEl = ev.target && ev.target.closest ? ev.target.closest('.mojaz-card') : null;
    if (!cardEl || ev.button !== 0) return;
    ev.preventDefault();
    var idx = Number(cardEl.dataset.cardIndex);
    if (!Number.isFinite(idx)) return;

    var cRect = canvas.getBoundingClientRect();
    var scale = cRect.width / (canvas.offsetWidth || 1080) || 1;
    var startLeft = parseFloat(cardEl.style.left) || 0;
    var startTop = parseFloat(cardEl.style.top) || 0;
    var cardW = parseFloat(cardEl.style.width) || 408;
    var cardH = parseFloat(cardEl.style.height) || 135.8;
    var hasCityTab = Boolean(cardEl.querySelector('.mojaz-city-tab'));
    var isStory = document.documentElement.dataset.template === 'infographic-mojaz-daily-story';

    var others = [];
    root.querySelectorAll('.mojaz-card').forEach(function (other) {
      if (other === cardEl) return;
      others.push({
        x: parseFloat(other.style.left) || 0,
        y: parseFloat(other.style.top) || 0,
        width: parseFloat(other.style.width) || 408,
        height: parseFloat(other.style.height) || 135.8
      });
    });

    root.querySelectorAll('.mojaz-card').forEach(function (el) { el.classList.remove('is-selected-card'); });
    cardEl.classList.add('is-selected-card');

    dragState = {
      cardEl: cardEl,
      index: idx,
      startClientX: ev.clientX,
      startClientY: ev.clientY,
      startLeft: startLeft,
      startTop: startTop,
      curLeft: startLeft,
      curTop: startTop,
      moved: false,
      scale: scale,
      cardW: cardW,
      cardH: cardH,
      hasCityTab: hasCityTab,
      others: others,
      isStory: isStory
    };
    try { cardEl.setPointerCapture(ev.pointerId); } catch (_) {}
  });

  root.addEventListener('pointermove', function (ev) {
    if (!dragState) return;
    var dx = (ev.clientX - dragState.startClientX) / dragState.scale;
    var dy = (ev.clientY - dragState.startClientY) / dragState.scale;
    if (!dragState.moved && Math.abs(dx) < 2 && Math.abs(dy) < 2) return;
    dragState.moved = true;

    var snapEnabled = root.dataset.gridSnap !== '0';
    var snapFn = window.QNA && window.QNA.snapMojazBoxPosition;
    var snapped = typeof snapFn === 'function'
      ? snapFn(dragState.startLeft + dx, dragState.startTop + dy, dragState.cardW, dragState.cardH, dragState.others, dragState.isStory, snapEnabled, dragState.hasCityTab)
      : { x: Math.round(dragState.startLeft + dx), y: Math.round(dragState.startTop + dy), guideX: null, guideY: null, protectionLineY: null };

    dragState.curLeft = snapped.x;
    dragState.curTop = snapped.y;
    dragState.cardEl.style.left = snapped.x + 'px';
    dragState.cardEl.style.top = snapped.y + 'px';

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
    if (window.parent && window.parent !== window && window.parent.QNA && typeof window.parent.QNA.handleMojazCanvasCardMoved === 'function') {
      window.parent.QNA.handleMojazCanvasCardMoved(st.index, st.curLeft, st.curTop, !st.moved);
    }
  };

  root.addEventListener('pointerup', finishDrag);
  root.addEventListener('pointercancel', finishDrag);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installMojazCanvasDrag = installMojazCanvasDrag;
}
if (typeof module !== 'undefined' && module.exports) module.exports = installMojazCanvasDrag;

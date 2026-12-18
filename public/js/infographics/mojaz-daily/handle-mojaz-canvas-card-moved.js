// Handles live card drag/selection callbacks from #previewFrame for «موجز الأخبار»,
// persisting customX / customY into window.infographicValues.itemsJson and updating the side panel readout.
// One function per file (Rule A1).

function handleMojazCanvasCardMoved(index, newX, newY, selectOnly) {
  if (!window.infographicValues) return;
  var parseFn = window.QNA && window.QNA.parseMojazItems;
  if (typeof parseFn !== 'function') return;

  var items = parseFn(window.infographicValues.itemsJson !== undefined ? window.infographicValues.itemsJson : '__DEFAULT__');
  if (!items[index]) return;

  var cardEditorBoxes = document.querySelectorAll('.mojaz-editor-card-item');
  cardEditorBoxes.forEach(function (box, idx) {
    box.style.borderColor = idx === index ? '#8A1538' : '#dfd5d8';
    box.style.boxShadow = idx === index ? '0 0 0 2px rgba(138,21,56,0.14)' : '0 1px 4px rgba(0,0,0,0.03)';
  });

  if (selectOnly) {
    if (cardEditorBoxes[index] && typeof cardEditorBoxes[index].scrollIntoView === 'function') {
      cardEditorBoxes[index].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    return;
  }

  items[index].customX = Math.round(Number(newX) * 10) / 10;
  items[index].customY = Math.round(Number(newY) * 10) / 10;

  if (typeof window.QNA.__updateMojazPanelItemsFromCanvas === 'function') {
    window.QNA.__updateMojazPanelItemsFromCanvas(items, index);
  } else if (window.QNA && typeof window.QNA.syncMojazValuesToPreview === 'function') {
    window.QNA.syncMojazValuesToPreview({ itemsJson: JSON.stringify(items) });
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.handleMojazCanvasCardMoved = handleMojazCanvasCardMoved;
}
if (typeof module !== 'undefined' && module.exports) module.exports = handleMojazCanvasCardMoved;

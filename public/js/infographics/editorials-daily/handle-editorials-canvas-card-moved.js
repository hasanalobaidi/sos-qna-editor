// Handles live drag/selection callbacks from #previewFrame for «افتتاحيات الصحف»,
// persisting customX / customY into window.infographicValues.itemsJson and highlighting the side-panel card.
// One function per file (Rule A1).

function handleEditorialsCanvasCardMoved(index, newX, newY, selectOnly) {
  if (!window.infographicValues) return;
  var parseFn = window.QNA && window.QNA.parseEditorialsItems;
  if (typeof parseFn !== 'function') return;

  var items = parseFn(window.infographicValues.itemsJson !== undefined ? window.infographicValues.itemsJson : '__DEFAULT__');
  if (!items[index]) return;

  var editorBoxes = document.querySelectorAll('.editorials-editor-card-item');
  editorBoxes.forEach(function (box, idx) {
    box.style.borderColor = idx === index ? '#8A1538' : '#dfd5d8';
    box.style.boxShadow = idx === index ? '0 0 0 2px rgba(138,21,56,0.14)' : '0 1px 4px rgba(0,0,0,0.03)';
  });

  if (selectOnly) {
    if (editorBoxes[index] && typeof editorBoxes[index].scrollIntoView === 'function') {
      editorBoxes[index].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    return;
  }

  items[index].customX = Math.round(Number(newX) * 10) / 10;
  items[index].customY = Math.round(Number(newY) * 10) / 10;

  if (typeof window.QNA.__updateEditorialsPanelItemsFromCanvas === 'function') {
    window.QNA.__updateEditorialsPanelItemsFromCanvas(items, index);
  } else if (window.QNA && typeof window.QNA.syncEditorialsValuesToPreview === 'function') {
    window.QNA.syncEditorialsValuesToPreview({ itemsJson: JSON.stringify(items) });
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.handleEditorialsCanvasCardMoved = handleEditorialsCanvasCardMoved;
}
if (typeof module !== 'undefined' && module.exports) module.exports = handleEditorialsCanvasCardMoved;

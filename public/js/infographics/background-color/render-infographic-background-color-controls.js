// v3.11.31 — In «خلفية الإنفوجرافيك» (right panel), under the backgrounds dropdown:
//   • no lower image (clean / colour) → «🎨 لون الخلفية» swatches (الملمس الأصلي + 6 light colours);
//   • a picture is applied → «🗑️ إزالة صورة الخلفية» (removeInfographicBackgroundImage).
// Redrawn often by install-infographic-background-color-controls.js; cheap when nothing changed.
function renderInfographicBackgroundColorControls() {
  const QNA = window.QNA || {};
  const section = document.getElementById('infographicBackgroundSection');
  if (!section) return null;
  let box = document.getElementById('qnaBackgroundColorControls');
  if (!box || box.parentElement !== section) {
    if (box) box.remove();
    box = document.createElement('div');
    box.id = 'qnaBackgroundColorControls';
    box.className = 'qna-bg-colors';
    box.dir = 'rtl';
    const select = document.getElementById('infographicBackgroundSelect');
    if (select && select.parentElement === section) select.after(box);
    else section.appendChild(box);
  }
  const current = String((window.infographicValues || {}).backgroundId || 'clean');
  const hasImage = QNA.hasInfographicLowerImageBackground(current);
  const signature = `${hasImage ? 'img' : 'plain'}|${current}`;
  if (box.dataset.signature === signature) return box;
  box.dataset.signature = signature;
  box.replaceChildren();
  if (hasImage) {
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.id = 'qnaRemoveBackgroundImage';
    remove.className = 'qna-bg-colors__remove';
    remove.textContent = '🗑️ إزالة صورة الخلفية';
    remove.title = 'العودة إلى خلفية بدون صورة سفلية، ثم اختيار لونها أو جزء سفلي';
    remove.addEventListener('click', () => QNA.removeInfographicBackgroundImage());
    box.append(remove);
    return box;
  }
  const label = document.createElement('div');
  label.className = 'qna-bg-colors__label';
  label.textContent = '🎨 لون الخلفية:';
  const row = document.createElement('div');
  row.className = 'qna-bg-colors__row';
  QNA.getInfographicBackgroundColors().forEach((color) => {
    const swatch = document.createElement('button');
    swatch.type = 'button';
    swatch.className = 'qna-bg-colors__swatch' + (color.isTexture ? ' is-texture' : '') + (color.id === current ? ' is-active' : '');
    swatch.dataset.backgroundId = color.id;
    swatch.style.background = color.swatch;
    swatch.title = color.nameAr;
    swatch.setAttribute('aria-label', color.nameAr);
    swatch.addEventListener('click', () => {
      window.applyInfographicBackground(color.id);
      const select = document.getElementById('infographicBackgroundSelect');
      if (select) select.value = 'clean';
      box.dataset.signature = '';
      renderInfographicBackgroundColorControls();
    });
    row.append(swatch);
  });
  box.append(label, row);
  return box;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicBackgroundColorControls = renderInfographicBackgroundColorControls;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderInfographicBackgroundColorControls;

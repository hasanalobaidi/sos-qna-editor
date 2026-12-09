// Below the three part selectors. Objects remain optional and can be added repeatedly.
function renderBuilderAddObjects(card) {
  if (!card) { console.warn('[QNA] add objects card missing'); return; }
  const panel = document.createElement('section');
  panel.className = 'infographic-builder-added-objects';
  panel.dir = 'rtl';
  const title = document.createElement('strong');title.textContent = 'إضافة عنصر';
  const button = document.createElement('button');button.type='button';button.textContent='＋ إضافة عنصر';
  button.addEventListener('click', () => window.QNA.openBuilderObjectChooser());
  const hint = document.createElement('small');hint.textContent='نص مع شكل أو خلفية، أو إطار صورة. يوضع في أول مساحة فارغة من الأعلى وتُعدّل خياراته كأي عنصر.';
  panel.append(title,button,hint);
  card.append(panel);
}
if (typeof window !== 'undefined') { window.QNA ||= {};window.QNA.renderBuilderAddObjects = renderBuilderAddObjects; }

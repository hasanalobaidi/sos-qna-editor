// v3.10.97 — Panels for the builder template: text boxes of the three chosen parts on the left
// (one heading per part), their pictures + the second-logo picker on the right. Uses the existing
// infographic panel renderers with a meta built from the chosen parts.
async function renderInfographicBuilderPanels() {
  const QNA = window.QNA || {};
  if (!window.state || window.state.template !== 'infographic-builder') return;
  const parts = await QNA.ensureInfographicBuilderValues();
  if (!window.state || window.state.template !== 'infographic-builder') return;
  await QNA.syncInfographicBuilderStateFromValues();
  const id = 'infographic-builder';
  // The export check (export-check/) reads the fields of the parts on the canvas from here.
  window.QNA.infographicMetaCache ||= {};
  window.QNA.infographicMetaCache[id] = QNA.buildInfographicBuilderMeta(parts);
  window.infographicValuesByTemplate ||= {};
  window.infographicValuesByTemplate[id] = { ...window.infographicValues };

  const left = document.getElementById('weeklyBriefingInputsSection');
  if (left) {
    left.replaceChildren();
    const areaNames = { head: 'الجزء العلوي', body: 'الجزء الأوسط', base: 'الجزء السفلي', free: 'مساحة حرة' };
    for (const part of parts) {
      if (!part) continue;
      const section = document.createElement('section');
      section.className = 'infographic-builder-fields';
      section.dataset.area = part.area;
      const h = document.createElement('div');
      h.className = 'infographic-builder-fields__title';
      h.textContent = `${areaNames[part.area]} — ${part.nameAr}`;
      const body = document.createElement('div');
      section.append(h, body);
      left.append(section);
      const meta = QNA.buildInfographicBuilderMeta([part], { kind: 'texts' });
      if (Object.keys(meta.fields).length) window.renderInfographicTextFields(body, meta);
      else {
        const note = document.createElement('div');
        note.className = 'infographic-builder-fields__note';
        note.textContent = part.needsBackgroundImage
          ? 'هذا الجزء يعرض صورة الخلفية كاملة — اختر خلفية بصورة أو ولّدها من «🪄 توليد صورة الخلفية».'
          : 'لا نصوص في هذا الجزء.';
        body.append(note);
      }
    }
    if (!parts.some(Boolean)) { // v3.11.06: «عام» opens blank — say where to start
      const hint = document.createElement('div');
      hint.className = 'infographic-builder-fields__note infographic-builder-fields__start';
      hint.textContent = 'إنفوجرافيك فارغ — اختر «الجزء العلوي» ثم «الأوسط» ثم «السفلي» من «بناء الإنفوجرافيك» على اليمين؛ تظهر النصوص هنا بعد اختيار كل جزء.';
      left.append(hint);
    }
    const title = document.getElementById('info_field_head_title');
    if (title) title.addEventListener('input', () => { window.infographicValues.headline = title.value; });
  }

  const right = document.getElementById('generalInfographicsSection');
  if (right) {
    window.renderInfographicImageInputs(right, QNA.buildInfographicBuilderMeta(parts, { kind: 'images' }));
    QNA.renderBuilderPhotoControls?.(parts);
    const card = document.getElementById('infographicBuilderCard');
    if (card && typeof QNA.renderInfographicBuilderCard === 'function') QNA.renderInfographicBuilderCard(card.parentElement);
    QNA.markReadyMadeSelectForBuilder?.();
    const anchor = document.getElementById('infographicBuilderCard');
    if (anchor) {
      const logoBox = await QNA.renderInfographicBuilderLogoPicker(anchor);
      if (logoBox) await QNA.renderInfographicBuilderExtraLogos?.(logoBox); // v3.11.49: logos 3, 4, …
      QNA.arrangeBuilderLogoControls?.();
    }
    window.QNA?.applyInfographicImageControls?.(QNA.buildInfographicBuilderMeta(parts, { kind: 'images' }));
  }
  QNA.pushInfographicBuilderValuesToFrame();
  QNA.positionReadyMadeAboveDate?.();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderInfographicBuilderPanels = renderInfographicBuilderPanels;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderInfographicBuilderPanels;

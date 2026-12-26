// v3.14.76 — «نموذج التحقق»: a small menu under «التحقق من المصادر الرسمية» in the AI background window.
// Helium (default since v3.14.207) · Argon (fast) · Hydrogen (back in v3.14.245, Hasan) · Neon · Carbon (most careful, slowest). Same list as the server
// (server/infographics/ai-background/research-model-choices.js), which checks the value again.
// The last choice is remembered in this browser only. Returns { wrap, select }.
function createResearchModelSelect() {
  const choices = [
    { id: 'gemini-helium', label: 'Helium (افتراضي)' },
    { id: 'gemini-4-argon', label: 'Argon — سريع' },
    { id: 'gemini-4-hydrogen', label: 'Hydrogen' },
    { id: 'gemini-4-neon', label: 'Neon' },
    { id: 'gemini-4-carbon', label: 'Carbon — الأدق والأبطأ' }
  ];
  // v3.14.245: new key — every browser starts again from Helium (an old saved Hydrogen from before v3.14.207 must not come back as the default)
  const storageKey = 'qna.aiBackground.researchModel.v245';
  const wrap = document.createElement('label');
  wrap.className = 'ai-bg-gen__check ai-bg-gen__research-model';
  const select = document.createElement('select');
  select.id = 'aiBgResearchModel';
  select.className = 'ai-bg-gen__input ai-bg-gen__research-model-select';
  choices.forEach((choice) => select.appendChild(new Option(choice.label, choice.id)));
  let saved = '';
  try { saved = window.localStorage.getItem(storageKey) || ''; } catch (error) { saved = ''; }
  select.value = choices.some((choice) => choice.id === saved) ? saved : choices[0].id;
  select.addEventListener('change', () => {
    try { window.localStorage.setItem(storageKey, select.value); } catch (error) { /* private window: not remembered */ }
  });
  const text = document.createElement('span');
  text.textContent = 'نموذج التحقق:';
  text.title = 'نموذج Gemini الذي يتحقق من المصادر الرسمية';
  wrap.append(text, select);
  return { wrap, select };
}

window.QNA = window.QNA || {};
window.QNA.createResearchModelSelect = createResearchModelSelect;

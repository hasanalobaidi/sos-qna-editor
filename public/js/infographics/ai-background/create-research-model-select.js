// v3.14.76 — «نموذج التحقق»: a small menu under «التحقق من المصادر الرسمية» in the AI background window.
// Argon (default, fast) · Hydrogen · Neon · Carbon (most careful, slowest). Same list as the server
// (server/infographics/ai-background/research-model-choices.js), which checks the value again.
// The last choice is remembered in this browser only. Returns { wrap, select }.
function createResearchModelSelect() {
  const choices = [
    { id: 'gemini-4-argon', label: 'Argon — سريع (افتراضي)' },
    { id: 'gemini-4-hydrogen', label: 'Hydrogen — متوازن' },
    { id: 'gemini-4-neon', label: 'Neon' },
    { id: 'gemini-4-carbon', label: 'Carbon — الأدق والأبطأ' }
  ];
  const storageKey = 'qna.aiBackground.researchModel';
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

// Renders the two levels under «رياضة»: the competition, then that competition's templates.
// Unlike the «الثوابت» branch, nothing is auto-loaded — no infographic is ever a default preview,
// so the preview only changes once a template is actually chosen.
function renderSportInfographicsMenu(container, activeId, onSelect) {
  if (!container) return;
  container.replaceChildren();

  const competitions = window.QNA.getSportCompetitions();
  if (!competitions.length) return;

  const found = activeId && window.QNA.findSportTemplate(activeId);
  const activeCompetition = found ? found.competition : competitions[0];

  const competitionLabel = document.createElement('label');
  competitionLabel.textContent = 'البطولة';
  competitionLabel.htmlFor = 'sportCompetitionSelect';

  const competitionSelect = document.createElement('select');
  competitionSelect.id = 'sportCompetitionSelect';
  competitionSelect.style.cssText = 'width:100%;padding:10px;margin-top:10px;border:1px solid #8A1538;border-radius:8px;background:white;color:#8A1538;font:inherit';
  for (const competition of competitions) {
    const option = document.createElement('option');
    option.value = competition.id;
    option.textContent = competition.titleAr;
    competitionSelect.append(option);
  }
  competitionSelect.value = activeCompetition.id;

  const templateLabel = document.createElement('label');
  templateLabel.htmlFor = 'sportTemplateSelect';
  templateLabel.style.cssText = 'display:block;margin-top:14px';

  const templateSelect = document.createElement('select');
  templateSelect.id = 'sportTemplateSelect';
  templateSelect.style.cssText = competitionSelect.style.cssText;

  const note = document.createElement('div');
  note.id = 'sportTemplateNote';
  note.style.cssText = 'margin-top:8px;font-size:13px;color:#8A1538;display:none';

  function fillTemplates(competitionId) {
    const competition = competitions.find(c => c.id === competitionId) || competitions[0];
    templateLabel.textContent = 'قوالب «' + competition.titleAr + '»';
    templateSelect.replaceChildren();
    const blank = document.createElement('option');
    blank.value = '';
    blank.textContent = '— اختر القالب —';
    templateSelect.append(blank);
    for (const template of (competition.templates || [])) {
      const option = document.createElement('option');
      option.value = template.id;
      option.textContent = template.ready === false ? template.titleAr + ' (قيد التجهيز)' : template.titleAr;
      templateSelect.append(option);
    }
    templateSelect.value = (found && found.competition.id === competition.id) ? activeId : '';
    note.style.display = 'none';
  }

  fillTemplates(activeCompetition.id);

  competitionSelect.addEventListener('change', () => fillTemplates(competitionSelect.value));

  templateSelect.addEventListener('change', () => {
    const id = templateSelect.value;
    if (!id) return;
    const entry = window.QNA.findSportTemplate(id);
    if (entry && entry.template.ready === false) {
      note.textContent = 'قالب «' + entry.template.titleAr + '» قيد التجهيز وسيُضاف قريباً.';
      note.style.display = 'block';
      templateSelect.value = '';
      return;
    }
    note.style.display = 'none';
    onSelect(id);
  });

  container.append(competitionLabel, competitionSelect, templateLabel, templateSelect, note);
}

window.renderSportInfographicsMenu = renderSportInfographicsMenu;

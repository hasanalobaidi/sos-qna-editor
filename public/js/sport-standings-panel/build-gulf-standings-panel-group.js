window.QNA = window.QNA || {};

// Builds a container for one 4-team group (المجموعة الأولى or المجموعة الثانية) with header and column hints.
window.QNA.buildGulfStandingsPanelGroup = function buildGulfStandingsPanelGroup(groupNum, groupTitle, rows, teamsList, onChange, onMove) {
  const groupCard = document.createElement('div');
  groupCard.setAttribute('data-group-card', String(groupNum));
  groupCard.style.cssText = 'margin-bottom:12px;padding:8px;background:#fdfdfd;border:1px solid #e2e2ea;border-radius:8px';

  const title = document.createElement('div');
  title.textContent = groupTitle;
  title.style.cssText = 'font-weight:bold;font-size:13px;color:#8A1538;margin-bottom:6px;padding-bottom:3px;border-bottom:1px solid #f0d5dd;display:flex;justify-content:space-between;align-items:center';
  groupCard.append(title);

  // Column labels hint
  const headerHint = document.createElement('div');
  headerHint.style.cssText = 'display:flex;align-items:center;gap:3px;font-size:10px;color:#888;margin-bottom:3px;padding:0 3px';
  headerHint.innerHTML = '<span style="width:18px;text-align:center">#</span>'
    + '<span style="flex:1 1 85px;min-width:75px">المنتخب</span>'
    + '<span style="width:36px;text-align:center">لعب</span>'
    + '<span style="width:36px;text-align:center">فاز</span>'
    + '<span style="width:36px;text-align:center">خسر</span>'
    + '<span style="width:36px;text-align:center">له</span>'
    + '<span style="width:36px;text-align:center">عليه</span>'
    + '<span style="width:30px;text-align:center">تعادل</span>'
    + '<span style="width:30px;text-align:center">فارق</span>'
    + '<span style="width:30px;text-align:center">نقاط</span>'
    + '<span style="width:14px"></span>';
  groupCard.append(headerHint);

  const rowsContainer = document.createElement('div');
  rowsContainer.setAttribute('data-group-rows', String(groupNum));
  rows.forEach((r, idx) => {
    rowsContainer.append(window.QNA.buildGulfStandingsPanelRow(groupNum, idx, r, teamsList, onChange, onMove));
  });
  groupCard.append(rowsContainer);

  return groupCard;
};

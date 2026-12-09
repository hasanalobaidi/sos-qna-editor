'use strict';
{
function compactGeneralInfographicGuideControls(box) {
  if (!box) { console.warn('[QNA] guides dropdown box missing'); return; }
  if (box.querySelector('.qna-info-guides-dropdown')) return;
  const QNA=window.QNA ||= {};
  const details=document.createElement('details');details.className='qna-info-guides-dropdown';details.open=!!QNA.infographicGuideMenuOpen;
  const summary=document.createElement('summary');summary.textContent='خطوط الإرشاد والشبكة';
  const content=document.createElement('div');content.className='qna-info-guides-content';
  box.querySelector(':scope > strong')?.remove();
  content.append(...box.childNodes);details.append(summary,content);box.append(details);
  details.addEventListener('toggle',()=>{QNA.infographicGuideMenuOpen=details.open;});
}
window.QNA ||= {};window.QNA.compactGeneralInfographicGuideControls=compactGeneralInfographicGuideControls;
}

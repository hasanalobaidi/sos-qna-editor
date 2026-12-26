// Single-function file: Filters post template sections and tiles by category tab and search query
window.QNA = window.QNA || {};

window.QNA.filterPostTemplatesGrid = function filterPostTemplatesGrid(container, activeGroupKey, searchQuery) {
  if (!container) return;

  const query = (searchQuery || '').trim().toLowerCase();
  const sections = container.querySelectorAll('.qna-post-group-section');

  sections.forEach(section => {
    const groupKey = section.getAttribute('data-group-key');
    const matchesGroup = !activeGroupKey || activeGroupKey === 'all' || groupKey === activeGroupKey;

    if (!matchesGroup) {
      section.style.display = 'none';
      return;
    }

    const tiles = section.querySelectorAll('.qna-post-tile');
    let visibleTilesInGroup = 0;

    tiles.forEach(tile => {
      const tileText = (tile.textContent || '').toLowerCase();
      const tplId = (tile.getAttribute('data-template-id') || '').toLowerCase();
      const matchesSearch = !query || tileText.includes(query) || tplId.includes(query);

      if (matchesSearch) {
        tile.style.display = 'flex';
        visibleTilesInGroup++;
      } else {
        tile.style.display = 'none';
      }
    });

    if (visibleTilesInGroup > 0) {
      section.style.display = 'block';
    } else {
      section.style.display = 'none';
    }
  });
};

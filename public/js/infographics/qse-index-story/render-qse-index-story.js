import applyQseIndexStoryRows from './apply-qse-index-story-rows.js';
import applyQseIndexArrow from '../qse-index/apply-qse-index-arrow.js';
import normalizeArabicStockSectorValue from '../normalize-arabic-stock-sector-value.js';

export default function renderQseIndexStory(values) {
  const sectors = [];
  for (let i = 0; i < 7; i++) sectors.push(normalizeArabicStockSectorValue(values['sector' + i] ?? ''));
  applyQseIndexStoryRows(sectors);
  applyQseIndexArrow(values);
}

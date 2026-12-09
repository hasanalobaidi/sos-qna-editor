import { state } from './state.js';

export function getSelectedLayer() {
  return state.layers.find(l => l.id === state.selectedLayerId) || null;
}

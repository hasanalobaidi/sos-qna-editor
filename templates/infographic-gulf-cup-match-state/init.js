import { gulfTemplateState } from './gulf-template-state.js';
import { setAllGulfValues } from './set-all-gulf-values.js';
import { readyGulfTemplate } from './ready-gulf-template.js';
import { initGulfMatchState } from './init-gulf-match-state.js';

// Entry point only: wires the editor API and starts init. Every function lives in its own file.
window.QNA = { setAll: setAllGulfValues, ready: readyGulfTemplate };
gulfTemplateState.initialised = initGulfMatchState();

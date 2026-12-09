import { createBuilderPartTextBackground } from './create-builder-part-text-background.js';
import { createBuilderText } from './create-builder-text.js';
import { createBuilderTextShape } from './create-builder-text-shape.js';

// v3.11.01 — draws a part's texts. A text with a background shape, and a number with the texts under it
// (spec.group), become ONE unit: <div class="builder-unit" data-key="<leader key>"> sized to their
// common box, holding the shape, the leader and its group texts. The leader's «⚙️ خيارات» (hide /
// position / size, via data-key on the unit) then acts on the whole unit; group texts keep their own
// menu for small changes. Plain texts are drawn as before.
export function appendBuilderTextUnits(layer, specs) {
  const list = specs || [];
  // v3.11.19: text.shapes = the objects grouped with the text in InDesign (several); text.shape = older parts
  const shapesOf = (t) => (t.shape ? [t.shape] : []).concat(t.shapes || []);
  const leaders = new Set(list.filter((t) => shapesOf(t).length || list.some((u) => u.group === t.key)).map((t) => t.key));
  for (const t of list) {
    if (!leaders.has(t.key) && !(t.group && leaders.has(t.group))) layer.append(createBuilderText(t));
  }
  for (const key of leaders) {
    const leader = list.find((t) => t.key === key);
    const members = [leader, ...list.filter((t) => t.group === key)];
    const boxes = members.map((t) => t.box).concat(members.flatMap((t) => shapesOf(t).map((s) => s.box)));
    const x0 = Math.min(...boxes.map((b) => b[0]));
    const y0 = Math.min(...boxes.map((b) => b[1]));
    const x1 = Math.max(...boxes.map((b) => b[0] + b[2]));
    const y1 = Math.max(...boxes.map((b) => b[1] + b[3]));
    const unit = document.createElement('div');
    unit.className = 'builder-unit';
    unit.dataset.key = key;
    unit.style.left = x0 + 'px';
    unit.style.top = y0 + 'px';
    unit.style.width = (x1 - x0) + 'px';
    unit.style.height = (y1 - y0) + 'px';
    const shift = (el) => {
      el.style.left = (parseFloat(el.style.left) - x0) + 'px';
      el.style.top = (parseFloat(el.style.top) - y0) + 'px';
      return el;
    };
    for (const t of members) {
      const background = createBuilderPartTextBackground(t);
      if (background) unit.append(shift(background));
      else for (const s of shapesOf(t)) unit.append(shift(createBuilderTextShape({ key: t.key, shape: s })));
    }
    for (const t of members) {
      const el = shift(createBuilderText(t));
      // the unit carries the leader's key for «⚙️ خيارات»; the leader element must not be moved twice
      if (t.key === key) { el.dataset.unitLeader = key; delete el.dataset.key; }
      unit.append(el);
    }
    layer.append(unit);
  }
}

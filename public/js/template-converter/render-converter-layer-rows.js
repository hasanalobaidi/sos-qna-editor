import { assignTemplateRole } from '../image-editor/assign-template-role.js';

// Draws one row per layer: what it is, what it becomes, and — for an editable field — the name
// the post editor will print above its input.
//
// The role select offers ONLY roles the layer can hold. A shape or a logo can be nothing but
// part of the background, so it is shown as locked with no choice rather than a dropdown that
// silently refuses. assign-template-role.js enforces the same rule underneath; the UI simply
// does not present an option the model would reject.
//
// The name is the field's identity, not decoration: it becomes the editor's label, and the
// converter refuses to run while any text field is unnamed. It is seeded from the layer's own
// name in Design Studio, so naming a box there carries through.
//
// Font default / min / max belong to text fields only. The box never moves or resizes at post
// time; the type shrinks inside it, and the minimum is what stops a long headline shrinking to
// unreadable instead of being visibly too long.
export function renderConverterLayerRows(container, layers, onChange) {
  container.textContent = '';

  layers.forEach(layer => {
    const canBeText = layer.type === 'text';
    const canBeImage = layer.type === 'frame';
    const row = document.createElement('div');
    row.className = 'layer-row';

    const kind = document.createElement('div');
    kind.className = 'layer-kind';
    kind.textContent = { text: 'نص', frame: 'إطار صورة', line: 'خط', shape: 'شكل' }[layer.type] || 'صورة';
    row.appendChild(kind);

    const title = document.createElement('div');
    title.className = 'layer-title';
    title.textContent = layer.name || '—';
    row.appendChild(title);

    const role = document.createElement('select');
    role.className = 'layer-role';
    const options = [['locked', 'جزء من الخلفية — مثبّت']];
    if (canBeText) options.push(['text-field', 'حقل نص — قابل للتحرير']);
    if (canBeText) options.push(['date-field', 'التاريخ — يُكتب تلقائياً']);
    if (canBeImage) options.push(['image-slot', 'مكان صورة — قابل للتحرير']);
    // Any layer type may be a fixed element: it is only ever drawn, never filled in.
    options.push(['fixed-element', 'عنصر ثابت — يتحرك حسب اللغة']);
    for (const [value, label] of options) {
      const opt = document.createElement('option');
      opt.value = value;
      opt.textContent = label;
      role.appendChild(opt);
    }
    role.value = layer.templateRole || 'locked';
    role.disabled = options.length === 1;
    row.appendChild(role);

    const name = document.createElement('input');
    name.className = 'layer-field-name';
    name.type = 'text';
    name.placeholder = 'اسم الحقل كما يراه المحرر';
    name.value = layer.fieldName || '';
    row.appendChild(name);

    // What KIND of fixed element this is. It changes nothing about how the layer is drawn —
    // it is a label that lets a later feature find "the QNA mark" without guessing from a
    // layer name, which is exactly the guess that produced junk field names.
    const fixedType = document.createElement('select');
    fixedType.className = 'layer-fixed-type';
    for (const [value, text] of [['qna-logo', '🔶 شعار قنا'], ['qna-footer', '🔻 فوتر قنا'],
                                 ['other', 'عنصر آخر']]) {
      const opt = document.createElement('option');
      opt.value = value;
      opt.textContent = text;
      fixedType.appendChild(opt);
    }
    fixedType.value = layer.fixedType || 'other';
    fixedType.addEventListener('change', () => { layer.fixedType = fixedType.value; onChange(); });
    row.appendChild(fixedType);

    const sizes = document.createElement('div');
    sizes.className = 'layer-font-sizes';
    const inputs = {};
    for (const [key, label, fallback] of [
      ['fontDefault', 'الافتراضي', layer.fontSize || 40],
      ['fontMin', 'الأدنى', Math.round((layer.fontSize || 40) * 0.6)],
      ['fontMax', 'الأعلى', layer.fontSize || 40]
    ]) {
      const wrap = document.createElement('label');
      wrap.textContent = label;
      const input = document.createElement('input');
      input.type = 'number';
      input.min = '4';
      input.value = layer[key] ?? fallback;
      wrap.appendChild(input);
      sizes.appendChild(wrap);
      inputs[key] = input;
      input.addEventListener('input', () => {
        layer[key] = Number(input.value) || 0;
        onChange();
      });
    }
    row.appendChild(sizes);

    const sync = () => {
      // The model decides, not the select: assignTemplateRole may refuse, and the row must show
      // what was actually stored rather than what was asked for.
      const applied = layer.templateRole || 'locked';
      role.value = applied;
      row.dataset.role = applied;
      // Neither the date nor a fixed element needs a name: there is one date, and an editor
      // never types into either.
      name.hidden = applied === 'locked' || applied === 'date-field' || applied === 'fixed-element';
      sizes.hidden = applied !== 'text-field';
      fixedType.hidden = applied !== 'fixed-element';
      // An unnamed editable field is the commonest way a conversion goes wrong, and the reason
      // only appears after pressing Convert. Marking the box itself says it while it can still
      // be fixed, next to the field it is about.
      name.classList.toggle('is-missing', !name.hidden && !String(layer.fieldName || '').trim());
    };

    role.addEventListener('change', () => {
      assignTemplateRole(layer.id, role.value);
      if (layer.templateRole !== 'locked' && !layer.fieldName && name.value) {
        layer.fieldName = name.value.trim();
      }
      name.value = layer.fieldName || '';
      sync();
      onChange();
    });

    name.addEventListener('input', () => {
      layer.fieldName = name.value.trim();
      sync();
      onChange();
    });

    sync();
    container.appendChild(row);
  });
}

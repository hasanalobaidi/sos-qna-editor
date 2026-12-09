// The values an editor has typed and dropped into a generated template's fields, keyed by the
// field names the admin chose.
//
// One shared object, reached through a function, for the same reason the activity queue and the
// history store are: the panel writes it, the preview payload reads it and the exporter reads
// it, and they must be looking at the SAME object. Exporting a bare `{}` from a module works
// until something reassigns it, at which point the other two are quietly holding the old one.
//
// Cleared when the template changes: field names belong to one template, and carrying a
// headline across into a template that has no such field would leave an orphan value that
// nothing displays and nothing can remove.
const values = {};

export function getGeneratedFieldValues() {
  return values;
}

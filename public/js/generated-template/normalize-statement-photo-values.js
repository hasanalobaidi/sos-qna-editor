// Ignore legacy logo formatting on the three photo-only statements; retain explicit secondary mode.
export function normalizeStatementPhotoValues(meta, values) {
  if (!['statements-post', 'statements-landscape-post', 'un-statement-portrait', 'un-statement-landscape'].includes(meta.name)) return values;
  return { ...values, logoMode: values.logoMode === 'secondary' ? 'secondary' : false };
}

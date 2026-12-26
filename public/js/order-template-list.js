function orderTemplateList(templates) {
  return [...templates].sort(compareTemplateOrder);
}

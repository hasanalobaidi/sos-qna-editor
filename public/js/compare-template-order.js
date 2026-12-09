function compareTemplateOrder(first, second) {
  const order = ['new-templates-51', 'amir-post', 'amir-post-grey', 'phone-call-post', 'logo-post', 'post'];
  const firstIndex = order.indexOf(first.id);
  const secondIndex = order.indexOf(second.id);
  const firstRank = firstIndex === -1 ? order.length : firstIndex;
  const secondRank = secondIndex === -1 ? order.length : secondIndex;
  return firstRank - secondRank;
}

// Restore the original layer coordinates before the template fills/re-measures its content.
export function resetLinkedBuilderPortraits() {
  for (const wrapper of document.querySelectorAll('.builder-linked-portrait-half')) {
    const child = wrapper.firstElementChild;
    if (!child) { wrapper.remove(); continue; }
    if (child.__linkedPortraitPosition) {
      child.style.left = child.__linkedPortraitPosition.left;
      child.style.top = child.__linkedPortraitPosition.top;
      delete child.__linkedPortraitPosition;
    }
    if (child.dataset.portraitGroup) child.dataset.fieldUnit = child.dataset.portraitGroup;
    wrapper.replaceWith(child);
  }
}

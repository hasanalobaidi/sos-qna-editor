function setLogoVariantState(variant, opts = {}) {
  // 'gray' (رمادي, 80% black QNA logo) is valid on the 51 gray template only.
  state.logoVariant = (variant === 'white' || variant === 'gray') ? variant : 'anabi';
  document.querySelectorAll('[data-logo-variant]').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.logoVariant === state.logoVariant);
  });
  syncPreview();
  // opts.user marks a real user click on the variant buttons; auto-detection, reset,
  // and archive load are tagged auto so admin Telegram alerts only show user edits.
  logActivity('logo_variant_changed', { logoVariant: state.logoVariant, template: state.template, ...(opts.user ? {} : { auto: true }) });
}

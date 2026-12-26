// v3.14.279 — The «ثوابت الموقع» posts of one language section ('ar' | 'other'): the users' posts of that section, then the ready
// posts: الأمير ومعاليه ووزير الدفاع (get-website-official-posts.js) and the ministry logos (get-website-ministry-posts.js; the same pictures in both sections, marked metadata.builtIn: view and
// download only). One function per file (QNA rule).
window.QNA = window.QNA || {};

window.QNA.pickWebsiteFixedFiles = function pickWebsiteFixedFiles(files, langs, uiLang) {
  const own = (files || []).filter(f => window.QNA.resolveWebsiteArchiveLangs(f.metadata) === langs);
  const ready = window.QNA.getWebsiteMinistryPosts().map(p => ({
    id: `ministry-${p.id}`,
    name: `ministry-${p.id}.jpg`,
    url: `/sos-qna-editor/public/website-fixed/ministries/${p.id}.jpg`,
    thumbUrl: `/sos-qna-editor/public/website-fixed/ministries/thumbs/${p.id}.jpg`,
    createdAt: '',
    metadata: { template: 'website-general', headline: langs === 'other' || uiLang === 'en' ? p.en : p.ar, fixedSection: 'ministries', builtIn: true, searchText: `${p.ar} ${p.en}` }
  }));
  const leaders = window.QNA.getWebsiteOfficialPosts().map(p => ({ // v3.14.280: one picture per language section
    id: `official-${p.id}`,
    name: `${p.id}-${langs}.jpg`,
    url: `/sos-qna-editor/public/website-fixed/officials/${p.id}-${langs}.jpg`,
    thumbUrl: `/sos-qna-editor/public/website-fixed/officials/thumbs/${p.id}-${langs}.jpg`,
    createdAt: '',
    metadata: { template: p.template, headline: langs === 'other' || uiLang === 'en' ? p.en : p.ar, fixedSection: 'leaders', builtIn: true }
  }));
  const economy = window.QNA.getWebsiteEconomyPosts().map(p => ({ // v3.14.283: the banks, in «اقتصاد»
    id: `economy-${p.id}`,
    name: `${p.id}-${langs}.jpg`,
    url: `/sos-qna-editor/public/website-fixed/economy/${p.id}-${langs}.jpg`,
    thumbUrl: `/sos-qna-editor/public/website-fixed/economy/thumbs/${p.id}-${langs}.jpg`,
    createdAt: '',
    metadata: { template: 'website-general', headline: langs === 'other' || uiLang === 'en' ? p.en : p.ar, fixedSection: 'economy', builtIn: true }
  }));
  return own.concat(leaders, ready, economy);
};

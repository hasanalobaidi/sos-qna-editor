// sos-qna-editor — replaces the main editor's sw.js. If a browser installs it, it removes itself at
// once and never answers a request, so pages always come straight from the site.
self.addEventListener('install', function onInstall() { self.skipWaiting(); });
self.addEventListener('activate', function () { self.registration.unregister(); });

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('icu-cache-v7').then(c => c.addAll([
      './index.html',
      './manifest.json',
      './service-worker.js',
      './만약에 프로젝트 (1).pdf',
      './KakaoTalk_20251023_191520573.jpg'
    ]))
  );
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
const CACHE = "vbg-public-b89c66bcef12a7d4", ASSETS = ["","app.css","app.js","app.webmanifest","barlow-condensed-latin-600-normal-UCXK75QA.woff","barlow-condensed-latin-600-normal-WUDKPSWC.woff2","barlow-condensed-latin-700-normal-5GARACM4.woff2","barlow-condensed-latin-700-normal-63GBER45.woff","barlow-condensed-latin-800-normal-2XTMG3UL.woff","barlow-condensed-latin-800-normal-C7LOS5FO.woff2","barlow-latin-500-normal-HZFCIMMG.woff","barlow-latin-500-normal-XG5KS5C2.woff2","barlow-latin-600-normal-APFZWJSU.woff2","barlow-latin-600-normal-IMDL24A2.woff","barlow-latin-700-normal-5OFOGNFS.woff2","barlow-latin-700-normal-WICR22MF.woff","grain.svg","icon.svg","index.html","licenses.txt","maps.png","vanguard.png","vbg-192.png","vbg-512.png"].map(name => new URL(name, self.registration.scope).pathname);
self.addEventListener('install', (e) =>
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(ASSETS))
      .then(() => self.skipWaiting())
  )
)
self.addEventListener('activate', (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((ks) =>
        Promise.all(ks.filter((k) => k.startsWith('vbg-public-') && k !== CACHE).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  )
)
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url)
  if (u.origin === location.origin && ASSETS.includes(u.pathname) && e.request.method === 'GET')
    e.respondWith(
      caches
        .open(CACHE)
        .then((c) => c.match(u.pathname))
        .then((a) => a || fetch(e.request))
    )
})

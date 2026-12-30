const CACHE = 'la-bonne-info-v59';
const SHELL = ['./', './index.html', './styles.css', './app.js', './daily-words.js', './article-geo.js', './globe-capitals.js', './article-departments.js', './edition-selection.js', './special-dossier.js', './live.js', './features.js', './art.js', './maps.js', './vendor/leaflet/leaflet.js', './vendor/leaflet/leaflet.css', './manifest.webmanifest', './logo.svg', './icon-192.png', './icon-512.png', './icon-lbi-or-noir-192.png', './icon-lbi-or-noir-512.png', './city-banner.js', './globe-data.js', './globe-countries.js', './city-globe.js', './france-weather.js', './assets/france-regions.svg', './assets/france-article-outline.svg', './assets/france-article-country.svg', './assets/weather-departments.json', './assets/culture/singin-rain-illustration.webp', './assets/culture/cinema-illustration.webp', './assets/cities/havana.webp', './assets/cities/toronto.webp', './assets/cities/shanghai.webp', './assets/cities/dubai.webp', './assets/cities/rome.webp', './assets/cities/tokyo.webp', './assets/cities/rio.webp', './assets/cities/new-york.webp', './assets/cities/cape-town.webp', './assets/cities/singapore.webp', './assets/cities/london.webp', './assets/cities/sydney.webp', './assets/cities/bangkok-street-food.webp', './assets/cities/new-york-taxi.webp', './assets/cities/chicago-metro.webp', './assets/cities/hong-kong-tram.webp', './assets/cities/new-york-park.webp', './assets/cities/london-offices.webp', './assets/cities/mexico-street.webp'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(Promise.all([clients.claim(), caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))]));
});
// Réseau d'abord pour tout : les mises à jour du site et de l'actualité s'affichent dès le premier chargement.
// Le cache ne sert que hors ligne (ou si le réseau échoue).
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    try {
      const res = await fetch(request, {cache: 'no-cache'});
      if (res.ok) { const cache = await caches.open(CACHE); await cache.put(request, res.clone()); }
      return res;
    } catch (_) {
      const cached = await caches.match(request, {ignoreSearch: true});
      return cached || new Response('', {status: 503, statusText: 'Offline'});
    }
  })());
});

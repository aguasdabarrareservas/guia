/* Modo offline.
   Com internet: busca sempre a versão mais nova, então suas edições aparecem logo.
   Sem internet (ou rede muito lenta): usa a cópia guardada na primeira visita.
   Só é preciso editar este arquivo se você criar um arquivo novo em css, js ou data. */
const CACHE = "aguas-da-barra-4";
const ESSENCIAIS = [
  "./", "manifest.json", "css/styles.css",
  "data/config.js", "data/mares.js", "data/pt.js", "data/es.js",
  "js/icons.js", "js/language.js", "js/checklist.js", "js/tides.js", "js/views.js", "js/navigation.js", "js/app.js",
  "assets/logo.svg", "assets/logo-branca.svg",
  "assets/fonts/dm-sans.woff", "assets/fonts/dm-sans-italico.woff", "assets/fonts/roboto-condensed.woff",
  "assets/icons/favicon.svg", "assets/icons/icon-192.png",
  "assets/images/hero-maragogi.webp",
  "assets/elementos/borboleta.svg", "assets/elementos/coqueiro.png", "assets/elementos/estrela.png", "assets/elementos/flor.png",
  "assets/elementos/folha.png", "assets/elementos/jangada.png", "assets/elementos/pegadas.png"
];

self.addEventListener("install", (e) => {
  // Um a um: se um arquivo faltar, os outros continuam sendo guardados
  e.waitUntil(caches.open(CACHE)
    .then((c) => Promise.all(ESSENCIAIS.map((u) => c.add(new Request(u, { cache: "reload" })).catch(() => null))))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((nomes) => Promise.all(nomes.filter((n) => n.startsWith("aguas-da-barra-") && n !== CACHE).map((n) => caches.delete(n))))
    .then(() => self.clients.claim()));
});

// O aplicativo é uma página só: qualquer abertura usa a página inicial guardada
function guardada(req) {
  return req.mode === "navigate" ? caches.match(self.registration.scope) : caches.match(req, { ignoreSearch: true });
}
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return; // links externos passam direto
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const rede = fetch(req, { cache: "no-cache" }).then((r) => {
      if (r.ok && !r.redirected) cache.put(req.url.split("?")[0], r.clone());
      return r;
    });
    rede.catch(() => null);
    const espera = new Promise((ok) => setTimeout(ok, 3500, "lenta"));
    try {
      const r = await Promise.race([rede, espera]);
      if (r !== "lenta") return r;
      return (await guardada(req)) || (await rede);
    } catch (erro) {
      return (await guardada(req)) || Response.error();
    }
  })());
});

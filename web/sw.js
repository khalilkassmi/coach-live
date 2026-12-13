// Service worker de Coach Live : l'app s'ouvre et fonctionne sans réseau.
// - La page : réseau d'abord (une mise à jour est visible dès le rechargement), copie locale si le réseau manque ou traîne.
// - Moteur, modèles, polices, photos, icônes : copie locale d'abord. Leur contenu ne change jamais à chemin égal :
//   pour en remplacer un, changer son nom de fichier ou de dossier.
const SHELL  = 'coachlive-shell-1';
const ASSETS = 'coachlive-assets-1';
const CORE = [
  'manifest.webmanifest', 'icons/icon-192.png',
  'vendor/fonts/doto.woff2', 'vendor/fonts/inter-tight.woff2',
  'vendor/mediapipe-0.10.14/vision_bundle.mjs',
];
const HOME = new URL('./', self.registration.scope).href;
const SLOW_MS = 3000;

self.addEventListener('install', e => e.waitUntil((async () => {
  await (await caches.open(SHELL)).add(new Request(HOME, {cache:'reload'}));
  await (await caches.open(ASSETS)).addAll(CORE);
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for(const k of await caches.keys()) if(k.startsWith('coachlive-') && k!==SHELL && k!==ASSETS) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const r=e.request; if(r.method!=='GET' || r.headers.has('range')) return;
  const u=new URL(r.url); if(u.origin!==self.location.origin) return;
  const path=u.pathname.slice(new URL(HOME).pathname.length);
  if(r.mode==='navigate'){ if(path==='' || path==='index.html') e.respondWith(page(e)); return; }
  if(/^(vendor|img|icons)\//.test(path) || path==='manifest.webmanifest') e.respondWith(asset(e));
});

async function page(e){
  const c=await caches.open(SHELL);
  const net=fetch(HOME, {cache:'no-cache'}).then(async res => { if(res.ok && !res.redirected) await c.put(HOME, res.clone()); return res; });
  e.waitUntil(net.catch(()=>{}));                              // même en retard, la réponse met la copie locale à jour
  const local=await c.match(HOME);
  if(!local) return net;
  const late=new Promise(ok => setTimeout(()=>ok(null), SLOW_MS));
  const res=await Promise.race([net.catch(()=>null), late]);
  return res && res.ok ? res : local;
}

async function asset(e){
  const c=await caches.open(ASSETS);
  const hit=await c.match(e.request.url); if(hit) return hit;
  const res=await fetch(e.request);
  const html=(res.headers.get('content-type')||'').includes('text/html');   // page renvoyée à la place d'un fichier manquant : ne jamais la garder
  if(res.status===200 && !html) e.waitUntil(c.put(e.request.url, res.clone()).catch(()=>{}));   // espace plein : on continue sans copie
  return res;
}

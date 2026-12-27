/* Deja la app guardada en el celular: abre sin internet. VERSION cambia sola cada vez que se arma la app. */
const VERSION='ybeat-0fa8f5a40f',PIEZAS=['./index.html','./sonidos.js','./lame.js','./letras/letras.css','./letras/archivo.woff2','./letras/stix.woff2','./letras/stix-i.woff2','./letras/stix-g.woff2','./manifest.webmanifest','./iconos/192.png','./iconos/512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(PIEZAS.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('ybeat-')&&n!==VERSION).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const clave=e.request.mode==='navigate'?'./index.html':e.request;e.respondWith(caches.open(VERSION).then(c=>c.match(clave,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});

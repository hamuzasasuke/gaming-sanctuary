// Gaming Sanctuary untuk iPhone dan iPad. (c) 2026 Hamza Agung Sedayu.
// app/* disajikan dari isi yang diunduh lewat Google Drive (cache isi-<kode>), atau dari isi/ bawaan situs.
var DASAR=new URL('./',self.location).href;
self.addEventListener('install',function(){self.skipWaiting()});self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
var TIPE={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',woff2:'font/woff2',txt:'text/plain; charset=utf-8',png:'image/png',json:'application/json'};
async function aktif(){var c=await caches.open('gs-meta'),r=await c.match(DASAR+'_isi');return r?+(await r.text()):0}
async function sajikan(n){var k=await aktif(),r=null;if(k)r=await (await caches.open('isi-'+k)).match(DASAR+'isi/'+n);
  if(!r){var c=await caches.open('bawaan');r=await c.match(DASAR+'isi/'+n);if(!r){r=await fetch(DASAR+'isi/'+n);if(r.ok)await c.put(DASAR+'isi/'+n,r.clone())}}
  if(!r||!r.ok)return new Response('',{status:404});
  if(n!=='index.html')return new Response(r.body,{headers:{'Content-Type':TIPE[n.split('.').pop()]||'application/octet-stream'}});
  var t=await r.text();t=t.replace('<script src="data.js">','<script>window.__ISI='+k+'</script><script src="../slot.js"></script><script src="../kode.js"></script><script src="../jembatan.js"></script><script src="../emu/main.js"></script><script src="data.js">').replace('</head>','<meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Gaming Sanctuary"><link rel="apple-touch-icon" href="../ikon-180.png"><link rel="manifest" href="../manifest.webmanifest"></head>');
  return new Response(t,{headers:{'Content-Type':TIPE.html}})}
// pemakaian pertama: pakai database terbaru bawaan situs, disimpan sama seperti hasil Get Update
async function awal(n){var H={headers:{'Content-Type':TIPE.js}};try{var L=await (await fetch(DASAR+'update/daftar.json',{cache:'no-store'})).json(),d=L.berkas.filter(function(x){return /^data-\d{10}\.dbgame$/.test(x.n)}).sort(function(a,b){return a.n<b.n?1:-1})[0],r=await fetch(DASAR+'update/'+d.n);if(!r.ok)throw 0;var t=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).text(),q='window.__SIMPAN='+JSON.stringify(t).replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');await (await caches.open('gs-data')).put(DASAR+n,new Response(q,H));return new Response(q,H)}catch(e){return new Response('',H)}}
var EV=0;async function emu(n){var c=await caches.open('emu'),r=null;if(/\/(gba|ps1|nds)\.js$|contoh\./.test(n)){if(Date.now()-EV>6e4){EV=Date.now();try{var v=await (await fetch(DASAR+'emu/versi.json',{cache:'no-store'})).text(),l=await c.match(DASAR+'_emu');if(!l||await l.text()!==v){for(var k of await c.keys())if(/\/(gba|ps1|nds)\.js$|contoh\./.test(k.url))await c.delete(k);await c.put(DASAR+'_emu',new Response(v))}}catch(e){}}r=await c.match(DASAR+n);if(r)return r}
  try{r=await fetch(DASAR+n,{cache:'no-cache'});if(r.ok){await c.put(DASAR+n,r.clone());return r}}catch(e){}return (await c.match(DASAR+n))||new Response('',{status:404})}
self.addEventListener('fetch',function(e){var u=e.request.url.split(/[?#]/)[0];if(e.request.method!=='GET'||u.indexOf(DASAR)!==0)return;var n=u.slice(DASAR.length);
  if(n.indexOf('app/')===0){e.respondWith(sajikan(decodeURIComponent(n.slice(4))||'index.html'));return}
  var m=/^_data-([ab])\.js$/.exec(n);if(m){e.respondWith(caches.open('gs-data').then(function(c){return c.match(DASAR+n)}).then(function(r){return r||awal(n)}));return}
  // emulator: file kecil diambil yang terbaru dulu, mesin yang besar dari simpanan kalau versinya sama (emu/versi.json)
  if(n.indexOf('emu/')===0){e.respondWith(emu(n));return}
  if(/^(|index\.html|kode\.js|jembatan\.js|slot\.js|tv\.html|manifest\.webmanifest|ikon-\d+\.png)$/.test(n))e.respondWith(fetch(e.request).then(function(r){if(r.ok){var s=r.clone();caches.open('situs').then(function(c){c.put(DASAR+n,s)})}return r}).catch(function(){return caches.open('situs').then(function(c){return c.match(DASAR+n)})}))});

// Gaming Sanctuary. (c) 2026 Hamza Agung Sedayu. Hak cipta dilindungi.
// TV Trailer: trailer game acak dari YouTube, dipasang Android di atas kotak #tvk.
(function(){'use strict';
var H=window.Native,X=window.GSX,D=window.DB;if(!H||!H.tvMuat||!X||!X.fs)return;
var $=function(i){return document.getElementById(i)},esc=X.esc,ico=X.ico,L=null,IX=null,kini=null,buka=false,jalan=false,gagal=0,jaga=0,tutupi=false,penuh=false,ulangi=false,riw=[];
try{riw=JSON.parse(X.get('tvh')||'[]');if(!Array.isArray(riw))riw=[]}catch(e){}
var acak=function(n){var a=new Uint32Array(1),m=4294967296-4294967296%n;do{crypto.getRandomValues(a)}while(a[0]>=m);return a[0]%n};
function siap(f){if(L){f();return}
  var pakai=function(q){L=(Array.isArray(q)?q:[]).filter(function(x){return Array.isArray(x)&&/^[\w-]{11}$/.test(x[0])&&typeof x[1]==='string'});f()};
  if(D.tv&&D.tv.length){pakai(D.tv);return}
  window.TVB=function(q){pakai(q)};var s=document.createElement('script');s.src='tv-daftar.js';s.onerror=function(){pakai([])};document.head.appendChild(s)}
function game(k){if(!IX){IX={};for(var i=0;i<D.n;i++){var q=D.cons[D.con[i]]+'|'+D.t[i];if(!(q in IX))IX[q]=i}}return k in IX?IX[k]:-1}
// benar-benar acak, tetapi video yang baru saja diputar tidak langsung muncul lagi
function pilih(){var b={},n=0,q;riw.forEach(function(v){b[v]=1});do{q=L[acak(L.length)]}while(b[q[0]]&&++n<60);riw.push(q[0]);riw=riw.slice(-Math.min(400,L.length>>1));X.put('tvh',JSON.stringify(riw));return q}
function kotak(){var e=$('tvk');if(!e||!buka)return;if(tutupi||!jalan){H.tvTutup();return}var r=e.getBoundingClientRect(),p=window.devicePixelRatio||1;H.tvLetak(Math.round(r.left*p),Math.round(r.top*p),Math.round(r.width*p),Math.round(r.height*p))}
function pesan(t){jalan=false;clearTimeout(jaga);if(penuh){penuh=false;H.tvPenuh(false)}kotak();$('tvk').innerHTML='<p>'+t+'</p><button class="btn p" data-tv="ulang">Coba lagi</button>'}
function info(){var i=game(kini[1]),k=kini[1].split('|'),e=$('tvi');if(!e)return;e.innerHTML='<h2 translate="no">'+esc(i>=0?D.t[i]:k.slice(1).join('|'))+'</h2><p>'+esc(k[0])+(i>=0&&D.d[i]?' · '+D.d[i].slice(0,4):'')+(i>=0&&D.pL[D.p[i]]?' · <span translate="no">'+esc(D.pL[D.p[i]].split('; ')[0])+'</span>':'')+'</p><div class="two"><button class="btn p" data-tv="lanjut">Video berikutnya</button><button class="btn" data-tv="penuh">Layar penuh</button></div>'+(i>=0?'<button class="btn" data-i="'+i+'" style="width:100%">Buka halaman game</button>':'')}
function putar(){clearTimeout(jaga);if(!L.length){pesan('Daftar trailer belum tersedia. Buka Get Update untuk memperbarui database.');return}
  kini=pilih();if(!jalan){$('tvk').innerHTML='';jalan=true}kotak();H.tvMuat(kini[0]);info();setTimeout(kotak,320);jaga=setTimeout(function(){pesan('Video tidak bisa dimuat. Periksa koneksi internet.')},25000)}
function mulai(){kini=null;gagal=0;jalan=false;tutupi=false;penuh=false;
  X.fs('TV Trailer','<div class="tvs"><div id="tvk"></div></div><div id="tvi"></div><p class="tvn">Video diputar langsung dari YouTube dan memakai kuota internet.</p>','',selesai);
  buka=true;$('fb').addEventListener('scroll',kotak);H.tvNyala(true);siap(function(){if(buka)putar()})}
function selesai(){if(!buka)return;buka=false;jalan=false;clearTimeout(jaga);H.tvNyala(false)}
window.onTv=function(e){var q=String(e).split(':');
  if(!buka)return;
  if(q[0]==='kecil'){penuh=false;setTimeout(kotak,60);setTimeout(kotak,400);return}
  if(tutupi)return;
  if(q[0]==='siap'||q[0]==='st'){clearTimeout(jaga);if(q[1]==='1')gagal=0;if(q[1]==='0')putar()}
  else if(q[0]==='er'){if(++gagal>=6)pesan('Video tidak bisa dimuat. Periksa koneksi internet.');else putar()}
  else if(q[0]==='luring')pesan('Video tidak bisa dimuat. Periksa koneksi internet.')};
// lembar atau gambar besar di atas halaman: video disembunyikan dan dijeda dulu
function halang(){return !$('pv').hidden||$('sh').classList.contains('open')}
function amati(){var t=halang();if(t===tutupi)return;tutupi=t;if(buka&&jalan){if(!t&&ulangi){ulangi=false;H.tvMuat(kini[0])}else H.tvJeda(t);kotak()}}
var O=new MutationObserver(amati);O.observe($('sh'),{attributes:true,attributeFilter:['class']});O.observe($('pv'),{attributes:true,attributeFilter:['hidden']});
window.addEventListener('resize',function(){if(!penuh){kotak();setTimeout(kotak,300)}});
document.addEventListener('click',function(ev){var b=ev.target.closest?ev.target.closest('[data-tv]'):null;if(!b)return;var k=b.dataset.tv;X.buzz();
  if(k==='buka')mulai();
  else if(k==='lanjut'||k==='ulang'){gagal=0;putar()}
  else if(k==='penuh'&&jalan){penuh=true;H.tvPenuh(true)}});
X.tv={kartu:function(){return '<button class="dayc tvc" data-tv="buka"><svg viewBox="0 0 48 44" width="48" height="44" aria-hidden="true"><path d="M16 3l8 8 8-8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="4" y="11" width="40" height="28" rx="6" fill="currentColor"/><path d="M20 18.500v13l11-6.500z" fill="var(--tint)"/></svg><span><b>TV Trailer</b>Trailer game acak, sambung terus tanpa henti</span></button>'}};
})();

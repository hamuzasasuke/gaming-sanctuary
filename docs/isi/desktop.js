// Gaming Sanctuary. (c) 2026 Hamza Agung Sedayu. Hak cipta dilindungi.
// Khusus versi Mac: papan ketik, tombol kembali, dan geser daftar dengan roda tetikus. Di Android berkas ini tidak melakukan apa-apa.
(function(){'use strict';
if(!window.Native||!Native.mac)return;document.documentElement.classList.add('mac');
var css=document.createElement('style');css.textContent='.mac button,.mac [data-i]{cursor:pointer}.mac ::-webkit-scrollbar{width:10px;height:10px}.mac ::-webkit-scrollbar-thumb{background:var(--line);border-radius:5px}.mac .hs::-webkit-scrollbar,.mac .row::-webkit-scrollbar,.mac .strip::-webkit-scrollbar,.mac .seg::-webkit-scrollbar{display:none}.mac button:hover{filter:brightness(1.07)}';document.head.appendChild(css);
var typing=function(){var e=document.activeElement;return !!e&&/^(INPUT|TEXTAREA)$/.test(e.tagName)},q=function(s){var f=document.getElementById('fs');if(!f||f.hidden)return null;var e=f.querySelector(s);return e&&!e.disabled?e:null};
var sheet=function(){return document.getElementById('sh').classList.contains('open')};
document.addEventListener('keydown',function(e){if(e.metaKey||e.ctrlKey||e.altKey)return;
  if(e.key==='Escape'){e.preventDefault();if(typing())document.activeElement.blur();else if(window.goBack)goBack();return}
  if(typing()||sheet())return;var k=e.key,b=null;
  if(/^[a-z]$/i.test(k))b=q('.tky [data-z="k'+k.toLowerCase()+'"]')||q('.tky [data-z="k'+k.toUpperCase()+'"]');
  else if(k==='Enter')b=q('.tky [data-z="ent"]')||q('.tzr [data-z="nx"]');else if(k==='Backspace')b=q('.tky [data-z="bsp"]')||q('.tzr [data-z="del"]');
  else if(/^[1-9]$/.test(k))b=q('.tnp [data-z="n'+k+'"]');
  else if(/^Arrow/.test(k)){b=q('.tdp [data-z="m'+{ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r'}[k]+'"]');if(!b){var c=q('.tsd .se8'),n=c&&+c.dataset.z.slice(1),d={ArrowUp:-9,ArrowDown:9,ArrowLeft:-1,ArrowRight:1}[k];if(c&&n+d>=0&&n+d<81&&(Math.abs(d)>1||(n/9|0)===((n+d)/9|0)))b=q('.tsd [data-z="c'+(n+d)+'"]')}}
  if(b){e.preventDefault();b.click();return}
  konsolKey(e,k)});
// konsol di beranda: panah = tombol arah, B atau Enter = Buka, A atau Spasi = Acak
var KK={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r',a:'a',A:'a',' ':'a',b:'b',B:'b',Enter:'b'},kt=0;
function konsolKey(e,k){var z=Object.prototype.hasOwnProperty.call(KK,k)&&KK[k],K=window.konsol,f=document.getElementById('fs'),d=document.querySelector('#p-home .dev'),r=d&&d.getBoundingClientRect(),a=document.activeElement;
  if(!z||!K||!f.hidden||!r||!r.width||r.bottom<80||r.top>innerHeight-80)return;
  if((k===' '||k==='Enter')&&a&&a!==document.body&&!d.contains(a))return;
  e.preventDefault();var t=Date.now();if(e.repeat&&(z==='a'||z==='b'||t-kt<130))return;kt=t;K.turun(z);var g=function(){var x=K.el(z);if(x)x.click()};if(z==='b')setTimeout(g,120);else g()}
document.addEventListener('keyup',function(e){var z=Object.prototype.hasOwnProperty.call(KK,e.key)&&KK[e.key];if(z&&window.konsol)konsol.naik(z)});
document.addEventListener('wheel',function(e){if(Math.abs(e.deltaX)>=Math.abs(e.deltaY)||!e.shiftKey)return;var h=e.target.closest&&e.target.closest('.hs,.row,.strip,.seg');if(h){h.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
document.addEventListener('mouseup',function(e){if(e.button===3&&window.goBack)goBack()});
// geser daftar mendatar dengan menyeret tetikus
var D=null,moved=0;document.addEventListener('mousedown',function(e){var h=e.button===0&&e.target.closest&&e.target.closest('.hs,.row,.strip');D=h&&h.scrollWidth>h.clientWidth?{h:h,x:e.clientX,l:h.scrollLeft}:null;moved=0});
document.addEventListener('mousemove',function(e){if(!D)return;var d=e.clientX-D.x;if(Math.abs(d)>6)moved=1;if(moved){D.h.style.scrollSnapType='none';D.h.scrollLeft=D.l-d}});
document.addEventListener('mouseup',function(){if(D)D.h.style.scrollSnapType='';D=null});document.addEventListener('click',function(e){if(moved){moved=0;e.stopPropagation();e.preventDefault()}},true);
// perintah dari bilah menu Mac
window.macMenu=function(a){if(a==='set'){if(!sheet()){var s=document.querySelector('[data-set]');if(s)s.click()}}else if(a==='hc'){if(window.hakciptaBuka)hakciptaBuka()}else if(a==='back'){if(window.goBack)goBack()}else{var f=document.getElementById('fs'),n=0;while((sheet()||!f.hidden)&&n++<6)goBack();var t=document.querySelector('#nav [data-t="'+a+'"]');if(t){t.click();if(a==='find')setTimeout(function(){document.getElementById('q').focus()},60)}}};
// ---------- trailer di Mac dan Windows: jembatan mengirim perintah ke sini, pemutarnya bingkai di dalam halaman
var TB=null,tj=0;function tvb(){return TB&&TB.querySelector('iframe')}
var TV={trailer:function(o){if(o)setTimeout(function(){if(window.onTrailer)onTrailer()},0)},
 tvNyala:function(o){if(!o){if(document.fullscreenElement&&TB&&TB.contains(document.fullscreenElement))document.exitFullscreen();if(TB)TB.remove();TB=null;return}if(!TB){TB=document.createElement('div');TB.style.cssText='position:fixed;z-index:9;background:#000;visibility:hidden';document.body.appendChild(TB)}},
 tvMuat:function(id){if(!TB||!/^[\w-]{11}$/.test(id))return;var f=document.createElement('iframe');f.allow='autoplay; fullscreen; encrypted-media';f.allowFullscreen=true;f.style.cssText='border:0;width:100%;height:100%;display:block';f.src=Native.tvAsal()+id;TB.innerHTML='';TB.appendChild(f)},
 tvLetak:function(x,y,w,h){if(!TB)return;var p=window.devicePixelRatio||1;TB.style.left=x/p+'px';TB.style.top=y/p+'px';TB.style.width=w/p+'px';TB.style.height=h/p+'px';TB.style.visibility='visible'},
 tvTutup:function(){if(TB)TB.style.visibility='hidden'},tvJeda:function(o){var f=tvb();if(f)f.contentWindow.postMessage({gs:o?'jeda':'lanjut'},'*')},
 tvPenuh:function(o){if(o&&TB)TB.requestFullscreen().catch(function(){if(window.onTv)onTv('kecil')});else if(document.fullscreenElement)document.exitFullscreen()}};
window.addEventListener('message',function(e){var d=e.data,f=tvb();if(e.source===window&&d&&Array.isArray(d.gsTv)&&Object.prototype.hasOwnProperty.call(TV,d.gsTv[0]))TV[d.gsTv[0]].apply(null,d.gsTv[1]);else if(f&&e.source===f.contentWindow&&d&&d.gs&&window.onTv)onTv(String(d.gs))});
document.addEventListener('fullscreenchange',function(){if(!document.fullscreenElement&&TB&&window.onTv)onTv('kecil')});
})();

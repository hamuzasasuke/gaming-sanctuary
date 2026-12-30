// Gaming Sanctuary. (c) 2026 Hamza Agung Sedayu. Hak cipta dilindungi.
// Bahasa: teks sumber tetap Indonesia. Setiap teks yang tampil dicari di kamus lang/<kode>.js.
// Kunci kamus: angka ditulis #, bagian yang berubah (nama, warna) ditulis {}. Terjemahan boleh memakai #1 #2 dan {1} {2} untuk mengubah urutan.
(function(){'use strict';
var LS=[['id','Bahasa Indonesia'],['en','English'],['ja','日本語'],['ko','한국어'],['zh','中文（简体）'],['ar','العربية'],['fr','Français'],['de','Deutsch'],['ru','Русский'],['es','Español'],['pt','Português']];
var L='id';try{var g=window.Native&&Native.get('lang');if(g&&(g==='xx'||LS.some(function(x){return x[0]===g})))L=g}catch(e){}
var M={},P=[],miss=window.__miss=L==='xx'||window.rec?new Proxy({},{set:function(o,k,v){if(!o[k]){o[k]=v;if(window.rec)rec(k)}return true}}):null,W=new WeakMap(),SEP={en:',',ja:',',ko:',',zh:',',ar:',',fr:'\u202f',ru:'\u00a0',de:'.',es:'.',pt:'.'}[L]||'.',DOT=/^(en|ja|ko|zh|ar)$/.test(L)?'.':',';
var NUM=/\d+(?:\.\d{3})+(?!\d)(?:,\d+)?|\d+(?:,\d+)?/g;
var num=function(n){return n.replace(/[.,]/g,function(c){return c==='.'?SEP:DOT})};
window.LANG={c:L,list:LS,sep:SEP,dot:DOT,tag:{id:'id-ID',en:'en-GB',ja:'ja-JP',ko:'ko-KR',zh:'zh-CN',ar:'ar',fr:'fr-FR',de:'de-DE',ru:'ru-RU',es:'es-ES',pt:'pt-BR'}[L]||'id-ID',id:L==='id',rtl:L==='ar'};
window.LG=function(o){for(var k in o){if(k.indexOf('{}')>=0){var n=0;P.push([new RegExp('^'+k.replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace(/\{\}/g,'(.+?)').replace(/#/g,function(){return '('+NUM.source+')'})+'$'),k.match(/\{\}|#/g),o[k],k.length])}else M[k]=o[k]}P.sort(function(a,b){return b[3]-a[3]})};
function fill(t,N,S){var a=0,b=0;return t.replace(/#(\d)?/g,function(_,i){return num(N[i?i-1:a++]||'')}).replace(/\{(\d)?\}/g,function(_,i){return S[i?i-1:b++]||''})}
function one(s,d){var N=[],k=s.replace(NUM,function(n){N.push(n);return '#'});if(Object.prototype.hasOwnProperty.call(M,k))return fill(M[k],N,[]);if(Object.prototype.hasOwnProperty.call(M,s))return M[s];
  if(d<4)for(var i=0;i<P.length;i++){var m=P[i][0].exec(s);if(m){var n=[],q=[];if(P[i][1].some(function(t,j){return t!=='#'&&(m[j+1].length>70||/[a-z]{2}[.!?] [A-Z]/.test(m[j+1])&&!/\b(vs|Dr|Mr|St|Jr|Ms)\. /.test(m[j+1]))}))continue;P[i][1].forEach(function(t,j){if(t==='#')n.push(m[j+1]);else q.push(one(m[j+1],d+1)||m[j+1])});return fill(P[i][2],n,q)}}return null}
// a: teks utuh; kalau tidak ada, dipecah per kalimat
function TR(s){if(L==='id'||typeof s!=='string')return s;if(!/[A-Za-z]/.test(s))return /^[\s\d.,+\-\/%$:]+$/.test(s)?s.replace(NUM,num):s;var m=/^(\s*)([\s\S]*?)(\s*)$/.exec(s),t=m[2],r=one(t,0);
  if(r===null){var q=t.match(/[^.!?]+(?:[.!?](?!\s|$)[^.!?]*)*[.!?]*\s*/g);if(q&&q.length>1){var hit=0,o=q.map(function(x){var y=x.replace(/\s+$/,''),z=one(y,0);if(z===null)return x;hit++;return z+(/^(ja|zh)$/.test(L)?'':' ')});if(hit)r=o.join('').replace(/\s+$/,'');if(window.__miss&&hit<q.length)q.forEach(function(x){x=x.trim();if(one(x,0)===null)__miss[x.replace(NUM,'#')]=1})}}
  if(r===null){if(window.__miss)__miss[t.replace(NUM,'#')]=1;return s}return m[1]+r+m[3]}
window.TR=L==='ar'?function(s){var r=TR(s);return r!==s&&/^[^\u0600-\u06ff]*[A-Za-z0-9]/.test(r)&&/[\u0600-\u06ff]/.test(r)?'\u200f'+r:r}:TR;
if(L==='id')return;
document.documentElement.lang=L==='zh'?'zh-Hans':L;document.documentElement.classList.add('l-'+L);if(LANG.rtl)document.documentElement.classList.add('rtl');
if(L!=='xx')document.write('<script src="lang/'+L+'.js"><\/script>');
// judul dan nama dari database tidak boleh ikut diterjemahkan
var UI=/^(Arcade|Status|Board game|Reversi|Solitaire|Pinball|Sudoku|Level \d+|2K|Ember|Lemon|Sampo)$/,DATA='[data-i],.hero,.qg,[data-q],dd,.sech,.sp',skip=function(e){return !e||e.closest&&e.closest('script,style,textarea,[translate=no]')};
var TS=null;function nama(t,e){if(!TS){if(!window.DBNAMA)return false;TS=DBNAMA()}return TS.has(t)&&(!UI.test(t)||!!(e&&e.closest&&e.closest(DATA)))}
function txt(n){var v=n.nodeValue;if(!v||W.get(n)===v||skip(n.parentNode))return;if(nama(v.trim(),n.parentNode)){W.set(n,v);return}var r=window.TR(v);W.set(n,r);if(r!==v)n.nodeValue=r}
function att(e){['placeholder','aria-label','title'].forEach(function(a){var v=e.getAttribute(a);if(v&&e['__'+a]!==v&&!nama(v,e)){var r=window.TR(v);e['__'+a]=r;if(r!==v)e.setAttribute(a,r)}})}
function walk(n){if(n.nodeType===3){txt(n);return}if(n.nodeType!==1||n.tagName==='SCRIPT'||n.tagName==='STYLE')return;att(n);for(var c=n.firstChild;c;c=c.nextSibling)walk(c)}
new MutationObserver(function(L){L.forEach(function(m){if(m.type==='characterData')txt(m.target);else if(m.type==='attributes')att(m.target);else m.addedNodes.forEach(function(n){if(n.isConnected)walk(n)})})}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['placeholder','aria-label','title']});
})();

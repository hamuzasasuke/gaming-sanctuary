// Gaming Sanctuary. (c) 2026 Hamza Agung Sedayu. Hak cipta dilindungi.
(function(){
var D=window.DB,N=D.n,$=function(i){return document.getElementById(i)},H=window.Native||null;
window.DBNAMA=function(){var z=new Set();[D.t,D.sL,D.pL,D.vL].forEach(function(a){a.forEach(function(x){if(x)z.add(x.trim())})});return z};
var MON=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'],NAx='Tidak tercatat';
var nrm=function(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘`]/g,"'")};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var fmt=function(n){return String(n).replace(/\B(?=(\d{3})+$)/g,'.')},cnt=function(o){return Object.keys(o).length};
var ico=function(n){return '<svg class="i"><use href="#i-'+n+'"/></svg>'};
var get=function(k){try{return H&&H.get?H.get(k):localStorage.getItem(k)||''}catch(e){return ''}},put=function(k,v){try{H&&H.set?H.set(k,v):localStorage.setItem(k,v)}catch(e){}};
var buzz=function(){if(get('hap')==='off')return;try{H&&H.haptic&&H.haptic()}catch(e){}};
var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
var DF={};function date(d){if(!d)return 'Tanggal tidak tercatat';var p=d.split('-');if(!LANG.id){var n=p.length,f=DF[n]||(DF[n]=new Intl.DateTimeFormat(LANG.tag,{calendar:'gregory',numberingSystem:'latn',timeZone:'UTC',year:'numeric',month:n>1?(n>2?'short':'long'):undefined,day:n>2?'numeric':undefined}));if(n<2)return p[0];f=f.format(new Date(Date.UTC(+p[0],p[1]-1,+p[2]||1)));f=f.replace(/\. /g,'.\u2060 ');return LANG.rtl?'\u2067'+f+'\u2069':f}return p.length===3?(+p[2])+' '+MON[p[1]-1]+' '+p[0]:p.length===2?MON[p[1]-1]+' '+p[0]:p[0]}
function ver(v){v=String(v);return date(v.slice(0,4)+'-'+v.slice(4,6)+'-'+v.slice(6,8))+(+v.slice(8)>1?' ('+(+v.slice(8))+')':'')}
// ---------- konsol: kode pendek, warna plastik, jenis media (k=kartrid, d=cakram)
var CI={'PlayStation 1':['PS1','#5B6478','d'],'PlayStation 2':['PS2','#27408F','d'],'PlayStation 3':['PS3','#3A3F4B','d'],'PlayStation 4':['PS4','#1D55B5','d'],'PlayStation 5':['PS5','#4467C4','d'],'PSP':['PSP','#4B4A66','d'],'PlayStation Vita':['VITA','#1F6E9C','k'],'NES':['NES','#8E2F35','k'],'SNES':['SNES','#6A5AA8','k'],'Nintendo 64':['N64','#2F6B45','k'],'GameCube':['GC','#5A3E9B','d'],'Wii':['WII','#2C7F98','d'],'Wii U':['WIIU','#1B7391','d'],'Nintendo Switch':['SW','#BF2B38','k'],'Nintendo Switch 2':['SW2','#93212F','k'],'Game Boy':['GB','#5F6B3A','k'],'Game Boy Color':['GBC','#7D3F93','k'],'Game Boy Advance':['GBA','#4A4C9E','k'],'Nintendo DS':['DS','#56626E','k'],'Nintendo 3DS':['3DS','#A83244','k'],'Xbox':['XBOX','#4E7A1E','d'],'Xbox 360':['360','#4C7B3B','d'],'Xbox One':['ONE','#2A6B32','d'],'Xbox Series X-S':['X/S','#265A48','d'],
'Sega Master System':['SMS','#A52A2A','k'],'Sega Genesis':['GEN','#2B2F3A','k'],'Sega CD':['SCD','#34435E','d'],'Sega 32X':['32X','#5A2A2A','k'],'Sega Game Gear':['GG','#3B3F63','k'],'Sega Pico':['PICO','#2C7D8C','k'],'Sega Saturn':['SAT','#3D4A6B','d'],'Dreamcast':['DC','#B25A1B','d'],
'Atari 2600':['2600','#6B4426','k'],'Atari 5200':['5200','#4E4A46','k'],'Atari 7800':['7800','#7A3B2E','k'],'Atari Lynx':['LYNX','#6A5A1E','k'],'Atari Jaguar':['JAG','#8A1F2B','k'],
'Virtual Boy':['VB','#8C1420','k'],'Neo Geo':['NEO','#8A6A14','k'],'Neo Geo Pocket':['NGP','#2F6470','k'],'TurboGrafx-16':['TG16','#A8481C','k'],'3DO':['3DO','#46406B','d'],'CD-i':['CD-I','#2E5F6E','d'],'Amiga CD32':['CD32','#4F5A6A','d'],'ColecoVision':['CV','#3A3A3A','k'],'Intellivision':['INTV','#7C5A2A','k'],'Magnavox Odyssey 2':['O2','#5C5140','k'],'Fairchild Channel F':['CHF','#7A5230','k'],'Vectrex':['VEC','#2C3E50','k'],'N-Gage':['NGAG','#3C6E8F','k'],'Gizmondo':['GIZ','#404552','k'],'Ouya':['OUYA','#9A4B1F','d'],'Stadia':['STAD','#B5442A','d'],'Evercade':['EVER','#8E2430','k'],'PC':['PC','#3A5068','d'],'Commodore 64':['C64','#6B5B3E','k'],'Amiga':['AMI','#B0402E','d'],'ZX Spectrum':['ZX','#2B2B33','k'],'Amstrad CPC':['CPC','#1F5E54','d'],'Atari ST':['ST','#44606B','d'],'Apple II':['AII','#4C7A46','d'],'Atari 8-bit':['A8','#7A4A2B','k']};
var FM=[['PS','PlayStation'],['NI','Nintendo'],['XB','Xbox'],['PC','PC'],['SG','Sega'],['AT','Atari'],['KO','Komputer klasik'],['LN','Lainnya']];
function ci(c){return CI[D.cons[c]]||[D.cons[c].slice(0,4).toUpperCase(),'#5A5668','d']}
function fam(c){var n=D.cons[c];return /^(Commodore 64|Amiga|ZX Spectrum|Amstrad CPC|Atari ST|Apple II|Atari 8-bit)$/.test(n)?'KO':/^(PlayStation|PSP)/.test(n)?'PS':/^Xbox/.test(n)?'XB':n==='PC'?'PC':/^Sega|^Dreamcast/.test(n)?'SG':/^Atari/.test(n)?'AT':/^(NES|SNES|Nintendo|GameCube|Wii|Game Boy|Virtual Boy)/.test(n)?'NI':'LN'}
var NK=D.cons.filter(function(n,k){return fam(k)==='KO'}).length,NC=D.cons.length-NK-(D.cons.indexOf('PC')>=0?1:0),NCT=NC+' konsol'+(NK?', '+NK+' komputer klasik,':'')+(D.cons.indexOf('PC')>=0?' dan PC':'');
// ---------- sampul: motif dari genre, warna dari series, label dari konsol
var GT=D.gL.map(function(x){return x?x.split('; '):['']});
var MO=[['rpg',/RPG/],['race',/Racing|Vehicular|Flight|Space/],['aim',/shooter|Shoot|royale|Hunting/i],['burst',/Fighting|Beat|Hack|Wrestling|Boxing/],['step',/Platformer|Metroid/],['eye',/horror|Survival|Stealth/i],['tile',/Puzzle|Match|Hidden|Trivia|Educational|Compilation/],['ball',/Sports|Soccer|Basket|Baseball|Golf|Tennis|Pinball|Bowling|Fishing/],['wave',/Rhythm|Party|Fitness/],['hex',/trateg|Tower|Tactic|Board|Card|Casino/],['home',/imulation|Visual|Dating|Interactive/],['peak',/dventure|Action|Point/]];
function motif(g){for(var j=0;j<g.length;j++)for(var k=0;k<MO.length;k++)if(MO[k][1].test(g[j]))return MO[k][0];return 'dots'}
var GM=GT.map(motif);
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function art(m,h,w,ht){var r=function(n){h=Math.imul(h^h>>>15,2246822507)>>>0;return h%n},s='',i,x,y,a='fill="#fff" fill-opacity=',cx=w/2,cy=ht/2;
  if(m==='rpg'){x=cx-6+r(12);s='<path '+a+'".9" d="M'+x+' '+(cy-22)+'l13 17-13 29-13-29z"/><path fill="#000" fill-opacity=".22" d="M'+x+' '+(cy-22)+'l13 17-13 29z"/>';for(i=0;i<4;i++)s+='<circle '+a+'".6" cx="'+r(w)+'" cy="'+r(ht)+'" r="'+(1+r(2))+'"/>'}
  else if(m==='race'){x=r(24)-12;s='<path '+a+'".88" d="M'+(cx-4+x/3)+' '+(cy-14)+'h8L'+(w+6+x)+' '+(ht+4)+'H'+(x-6)+'z"/><path stroke="#000" stroke-opacity=".5" stroke-width="3" stroke-dasharray="4 5" d="M'+(cx+x/3)+' '+(cy-12)+'L'+(cx+x)+' '+ht+'"/><circle '+a+'".5" cx="'+(8+r(w-16))+'" cy="'+(cy-20)+'" r="6"/>'}
  else if(m==='aim'){x=cx-8+r(16);y=cy-6+r(12);s='<g fill="none" stroke="#fff" stroke-width="3"><circle cx="'+x+'" cy="'+y+'" r="15"/><path d="M'+x+' '+(y-23)+'v13M'+x+' '+(y+10)+'v13M'+(x-23)+' '+y+'h13M'+(x+10)+' '+y+'h13"/></g><circle fill="#fff" cx="'+x+'" cy="'+y+'" r="3"/>'}
  else if(m==='burst'){var p='',n=9+r(5),q=r(60)/60;for(i=0;i<n*2;i++){var R=i%2?10+r(5):24+r(9),t=q+Math.PI*i/n;p+=(i?'L':'M')+(cx+R*Math.cos(t)).toFixed(1)+' '+(cy+R*Math.sin(t)).toFixed(1)}s='<path '+a+'".9" d="'+p+'z"/>'}
  else if(m==='step'){y=ht;for(i=0;i<5;i++){y-=5+r(9);s+='<rect '+a+'".'+(9-i)+'" x="'+(i*w/5)+'" y="'+y+'" width="'+(w/5+.3)+'" height="'+(ht-y)+'"/>'}s+='<rect fill="#fff" x="'+(8+r(20))+'" y="'+(cy-24+r(10))+'" width="8" height="8" rx="1.500"/>'}
  else if(m==='eye'){y=cy-4+r(8);s='<path '+a+'".9" d="M4 '+y+'Q'+cx+' '+(y-26)+' '+(w-4)+' '+y+'Q'+cx+' '+(y+26)+' 4 '+y+'z"/><ellipse fill="#000" fill-opacity=".75" cx="'+(cx-5+r(10))+'" cy="'+y+'" rx="'+(3+r(5))+'" ry="11"/>'}
  else if(m==='tile'){for(i=0;i<16;i++)if(r(10)<7)s+='<rect '+a+'".'+(4+r(6))+'" x="'+(cx-24+i%4*12.500)+'" y="'+(cy-24+(i>>2)*12.500)+'" width="10.500" height="10.500" rx="2"/>'}
  else if(m==='ball'){x=cx-8+r(16);y=cy-4+r(10);s='<circle '+a+'".9" cx="'+x+'" cy="'+y+'" r="17"/><g fill="none" stroke="#000" stroke-opacity=".35" stroke-width="2"><path d="M'+(x-17)+' '+y+'q17 -'+(4+r(12))+' 34 0M'+x+' '+(y-17)+'q'+(4+r(10))+' 17 0 34"/></g>'}
  else if(m==='wave'){for(i=0;i<8;i++){y=8+r(38);s+='<rect '+a+'".9" x="'+(cx-27+i*7)+'" y="'+(cy-y/2)+'" width="4.500" height="'+y+'" rx="2.200"/>'}}
  else if(m==='hex'){for(i=0;i<8;i++){x=cx-20+i%3*19+(i/3|0)%2*9.500;y=cy-20+(i/3|0)*17;s+='<path '+a+'".'+(3+r(7))+'" d="M'+x+' '+(y-10)+'l8.700 5v10l-8.700 5-8.700-5v-10z"/>'}}
  else if(m==='home'){s='';for(i=0;i<5;i++){y=12+r(28);s+='<path '+a+'".'+(5+r(5))+'" d="M'+(i*w/5+1)+' '+ht+'v-'+y+'l'+(w/10-1)+' -7 '+(w/10-1)+' 7v'+y+'z"/>'}s+='<circle '+a+'".85" cx="'+(10+r(w-20))+'" cy="'+(cy-20)+'" r="7"/>'}
  else if(m==='peak'){x=r(16);s='<circle '+a+'".8" cx="'+(10+r(w-20))+'" cy="'+(cy-16)+'" r="8"/><path '+a+'".55" d="M-4 '+ht+'L'+(12+x)+' '+(cy-6)+'L'+(34+x)+' '+ht+'z"/><path '+a+'".92" d="M'+(12+x)+' '+ht+'L'+(32+x)+' '+(cy+4)+'L'+(w+18)+' '+ht+'z"/>'}
  else for(i=0;i<9;i++)s+='<circle '+a+'".'+(3+r(6))+'" cx="'+r(w)+'" cy="'+r(ht)+'" r="'+(3+r(9))+'"/>';
  return s}
function hue(h){var a=h%360;return 'hsl('+a+' '+(46+(h>>9)%22)+'% '+(a>45&&a<190?30+(h>>14)%6:38+(h>>14)%8)+'%)'}
// ---------- box art: BX0.r[i] = kode sumber; gambar dimuat saat terlihat, sampul gambar otomatis tetap jadi latar
var BXI=null,BP={},BF={},bn=0;
function bcode(i){var k=D.cons[D.con[i]]+'|'+D.t[i],kd=k+'|'+D.d[i];if(D.bx&&D.bx[kd])return D.bx[kd];if(!window.BX0)return '';if(D===window.DB0)return BX0.r[i]||'';
  if(!BXI){BXI={};var B=window.DB0;for(var j=0;j<B.n;j++)if(BX0.r[j]){var q=B.cons[B.con[j]]+'|'+B.t[j];BXI[q+'|'+B.d[j]]=BX0.r[j];if(!BXI[q])BXI[q]=BX0.r[j]}}
  return BXI[kd]||BXI[k]||''}
function burl(c,big){if(c[0]==='~')c=c.slice(1);var a=c.slice(1),u,x=true,w=big?900:300,e=encodeURIComponent;
  if(c[0]==='W'||c[0]==='V'){u='https://upload.wikimedia.org/wikipedia/'+(a[0]==='e'?'en':'commons')+'/'+a.slice(1).split('/').map(e).join('/')}
  else if(c[0]==='G'){var g=a.split('/');u='https://art.gametdb.com/'+g[0]+(g[0]==='wii'?'/cover/':'/coverM/')+g[1]+'/'+g[2]+(g[0]==='wii'?'.png':'.jpg');if(big&&g[0]!=='wii')return [u.replace('coverM','coverHQ'),u]}
  else if(c[0]==='P'){u='https://raw.githubusercontent.com/xlenore/psx-covers/main/covers/default/'+a+'.jpg';x=false}
  else if(c[0]==='Q')u='https://raw.githubusercontent.com/xlenore/ps2-covers/main/covers/default/'+a+'.jpg';
  else if(c[0]==='S'){u='https://cdn.cloudflare.steamstatic.com/steam/apps/'+a+'/library_600x900.jpg';x=!big}
  else if(c[0]==='A')u='https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/'+a;
  else if(c[0]==='N'){u='https://img-eshop.cdn.nintendo.net/i/'+a+'.jpg';x=false}
  else{var p=a.split('|');u='https://raw.githubusercontent.com/libretro-thumbnails/'+(/^\d+$/.test(p[0])?BX0.p[+p[0]]:p[0])+'/master/Named_Boxarts/'+e(p[1])+'.png'}
  return x?['https://wsrv.nl/?url='+e(u.slice(8))+'&w='+w+'&we&output=webp&q=80',u]:[u]}
var BSRC={W:'Wikipedia',V:'Wikipedia',G:'GameTDB',P:'PSX Covers',Q:'PS2 Covers',S:'Steam',A:'Steam',N:'Nintendo eShop',L:'Libretro Thumbnails'};
function bget(c,big,cb){var k=(big?'b':'s')+c;if(BP[k]){cb(BP[k]);return}if(BF[k]){BF[k].push(cb);return}BF[k]=[cb];
  if(H&&H.box)H.box(k,burl(c,big).join('\n'),big?1200:420);else window.boxOk(k,burl(c,big)[0])}
window.boxOk=function(k,p){var L=BF[k]||[];delete BF[k];if(p&&p!=='tunda'&&p!=='lagi')BP[k]=p;L.forEach(function(f){f(p)})};
function bput(el,p){if(p==='lagi'&&bio&&el.isConnected){var n=+el.dataset.w||0;if(n<6){el.dataset.w=n+1;setTimeout(function(){if(el.isConnected)bio.observe(el)},8000+Math.random()*7000)}return}
  if(!p||p==='tunda'||p==='lagi'||!el.isConnected)return;
  var m=new Image();m.alt='';m.decoding='async';m.onload=function(){var r=m.naturalWidth/m.naturalHeight;if(!(r>0))return;m.className=r<.62||r>.86?'fit':'';el.classList.add('has');
    if(el.parentNode&&el.parentNode.classList.contains('hero')){var q=Math.max(.55,Math.min(1.5,r)),t=14+60/q;el.style.aspectRatio='60 / '+t.toFixed(2);el.style.setProperty('--bt',(1400/t).toFixed(2)+'%')}el.appendChild(m)};m.src=p}
var bio='IntersectionObserver' in window?new IntersectionObserver(function(E){E.forEach(function(x){if(!x.isIntersecting)return;bio.unobserve(x.target);var el=x.target;bget(el.dataset.b,false,function(p){bput(el,p)})})},{rootMargin:'350px 200px'}):null;
function bscan(n){if(!bio||get('box')==='off'||!n.querySelectorAll)return;if(n.matches&&n.matches('.cv[data-b]'))bio.observe(n);[].forEach.call(n.querySelectorAll('.cv[data-b]:not(.has)'),function(e){bio.observe(e)})}
new MutationObserver(function(L){L.forEach(function(m){[].forEach.call(m.addedNodes,function(n){if(n.nodeType===1&&n.tagName!=='IMG')bscan(n)})})}).observe(document.body,{childList:true,subtree:true});
window.addEventListener('online',function(){bscan(document.body)});
function zoom(i){var c=bcode(i),oth=c[0]==='~',v=$('pv'),m=v.firstChild;if(!c)return;m.removeAttribute('src');v.lastChild.textContent='Memuat gambar';v.hidden=false;
  if(BP['s'+c])m.src=BP['s'+c];bget(c,true,function(p){if(v.hidden)return;if(p&&p!=='tunda'&&p!=='lagi')m.src=p;v.lastChild.textContent=D.t[i]+' ('+D.cons[D.con[i]]+'). '+(oth?'Box art versi konsol lain. ':'')+'Sumber gambar: '+BSRC[c[oth?1:0]]})}
function cover(i){var bc=bcode(i);var c=ci(D.con[i]),sn=D.sL[D.s[i]]||D.t[i],h=hash(D.t[i]),hs=hash(sn);
  // label konsol (.bn) selalu di atas, box art mengisi bagian bawahnya
  return '<span class="cv"'+(bc?' data-b="'+esc(bc)+'"':'')+' style="--cb:'+hue(hs)+'"><svg viewBox="0 0 60 94" aria-hidden="true"><rect width="60" height="94" fill="'+hue(hs)+'"/><svg y="14" width="60" height="80" viewBox="0 0 60 80">'+art(GM[D.g[i]],h,60,80)+'</svg></svg><svg class="bn" viewBox="0 0 60 14" aria-hidden="true"><rect width="60" height="14" fill="'+c[1]+'"/>'+(c[2]==='k'?'<path stroke="#000" stroke-opacity=".28" stroke-width="1.500" d="M46 3v8M50 3v8M54 3v8"/>':'<circle cx="51" cy="7" r="3.800" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.300"/>')+'<text x="4" y="11" font-family="Px,monospace" font-size="14" fill="#fff">'+esc(c[0])+'</text></svg></span>'}
// ---------- pencarian
var L={s:D.sL.map(nrm),p:D.pL.map(nrm),v:D.vL.map(nrm),k:D.kL.map(nrm),g:D.gL.map(nrm),w:D.wL.map(nrm),c:D.cons.map(nrm)},T=null;
function titles(){return T||(T=D.t.map(nrm))}
var SC=[['a','Semua'],['s','Series'],['t','Judul'],['p','Publisher'],['v','Developer']],RG=[['u','USA'],['e','Eropa saja'],['x','Belum terkonfirmasi']];
var S={q:'',sc:'a',con:{},gen:{},reg:{},stt:{},y1:'',y2:''},P={src:'all',con:{},gen:{},stt:{},y1:'',y2:''},X=S;
var filt=function(o){o=o||S;return cnt(o.con)||cnt(o.gen)||cnt(o.reg||{})||cnt(o.stt)||o.y1||o.y2},active=function(){return S.q.trim()||filt()};
function regOf(w){return D.wL[w].indexOf('USA/')===0?'x':D.wL[w].indexOf('USA')===0?'u':'e'}
function search(){
  var q=nrm(S.q).trim().replace(/\s+/g,' '),r=[],i,j,hc=cnt(S.con),hg=cnt(S.gen),hr=cnt(S.reg);
  var gm=GT.map(function(a){return !hg||a.some(function(x){return S.gen[x]})}),wm=D.wL.map(function(_,w){return !hr||!!S.reg[regOf(w)]});
  var hit=null,W=null,tt=q?titles():null;
  if(q&&S.sc!=='a'&&S.sc!=='t')hit=L[S.sc].map(function(x){return x.indexOf(q)>=0});
  if(q&&S.sc==='a')W=q.split(' ').map(function(w){var o={w:w};['s','p','v','k','g','c'].forEach(function(f){o[f]=L[f].map(function(x){return x.indexOf(w)>=0})});return o});
  var y1=S.y1?+S.y1:0,y2=S.y2?+S.y2:9999,hy=S.y1||S.y2,ht=cnt(S.stt);
  for(i=0;i<N;i++){
    if(ht&&!S.stt[stOf(i)])continue;
    if(hc&&!S.con[D.con[i]]||!gm[D.g[i]]||!wm[D.w[i]])continue;
    if(hy){var y=+D.d[i].slice(0,4);if(!y||y<y1||y>y2)continue}
    if(q){if(S.sc==='t'){if(tt[i].indexOf(q)<0)continue}else if(hit){if(!hit[D[S.sc][i]])continue}
      else{var ok=true;for(j=0;j<W.length;j++){var o=W[j];if(!(tt[i].indexOf(o.w)>=0||o.s[D.s[i]]||o.p[D.p[i]]||o.v[D.v[i]]||o.k[D.k[i]]||o.g[D.g[i]]||o.c[D.con[i]]||D.d[i].indexOf(o.w)===0)){ok=false;break}}if(!ok)continue}}
    r.push(i)}
  return r}
// ---------- favorit (tersimpan di aplikasi, tetap ada setelah update)
var fk=function(i){return D.cons[D.con[i]]+'|'+D.t[i]+'|'+D.d[i]},FV={};
try{JSON.parse(get('fav')||'[]').forEach(function(k){FV[k]=1})}catch(e){}
function togFav(i){var k=fk(i);if(FV[k])delete FV[k];else FV[k]=1;put('fav',JSON.stringify(Object.keys(FV)));buzz();sfx('tap');check();return !!FV[k]}
// ---------- status main: 1 = pernah main, 2 = tamat
var ST={},SN=['Belum dimainkan','Pernah main','Tamat','Sedang main','Ingin main'],SI=['','play','done','now','want'],SO1=[4,3,1,2];
try{ST=JSON.parse(get('st')||'{}')||{}}catch(e){}
var stOf=function(i){return ST[fk(i)]||0};
function setSt(i,v){var k=fk(i);if(ST[k]===v)delete ST[k];else ST[k]=v;put('st',JSON.stringify(ST));buzz();if(ST[k]===2){sfx('up');rain(90)}else sfx('tap');check();return ST[k]||0}
// tanggal game bisa berubah setelah update data: cocokkan ulang lewat konsol dan judul
function heal(P){if(!P.some(function(p){return Object.keys(p[0]).length}))return;var all={},by={};
  for(var i=0;i<N;i++){var k=fk(i);all[k]=1;by[k.slice(0,k.lastIndexOf('|'))]=k}
  P.forEach(function(p){var o=p[0],ch=0;Object.keys(o).forEach(function(k){if(all[k])return;var n=by[k.slice(0,k.lastIndexOf('|'))];if(n){if(!o[n])o[n]=o[k];delete o[k];ch=1}});if(ch)put(p[1],JSON.stringify(p[2]?Object.keys(o):o))})}
heal([[FV,'fav',1],[ST,'st']]);
// ---------- nilai ulasan: [gabungan x10, Metacritic, GameRankings, OpenCritic rata-rata, OpenCritic % rekomendasi, media, nilai, ...]
var RD=(D.rk&&D.rk.r&&D.rk.r.length===N&&D.rk)||window.RK0||{m:[],r:[]},JM=null,PO=null;
function base(i){if(D===D0||RD===D.rk)return i;
  if(!JM){JM={};for(var j=0;j<D0.n;j++)JM[D0.cons[D0.con[j]]+'|'+D0.t[j]]=j}
  var v=JM[D.cons[D.con[i]]+'|'+D.t[i]];return v===undefined?-1:v}
function rk(i){var b=base(i);return b<0?0:RD.r[b]||0}
var dec=function(v){return (v/10).toFixed(1).replace('.',',')};
var SRC=[['all','Gabungan'],['1','Metacritic'],['2','GameRankings'],['4','OpenCritic']].concat(['IGN','GameSpot','Famitsu','Electronic Gaming Monthly','Eurogamer','Game Informer','Edge'].filter(function(n){return RD.m.indexOf(n)>=0}).map(function(n){return ['m'+RD.m.indexOf(n),n==='Electronic Gaming Monthly'?'EGM':n]}));
function val(r,s){if(!r)return 0;if(s==='all')return r[0];if(s[0]!=='m')return r[+s];var n=+s.slice(1);for(var j=5;j<r.length;j+=2)if(r[j]===n)return r[j+1];return 0}
// satu artikel = satu game: versi konsol dengan nilai tertinggi yang mewakili
function ranked(src,ok){var a=[],seen={},out=[],i;for(i=0;i<N;i++){if(ok&&!ok(i))continue;var r=rk(i),v=val(r,src);if(v)a.push([v,r[0],i])}
  a.sort(function(x,y){return y[0]-x[0]||y[1]-x[1]||x[2]-y[2]});
  a.forEach(function(x){var y=yOf(x[2]),k=y<0?'t'+titles()[x[2]]:y;if(seen[k]){var c=D.con[x[2]];if(seen[k].c.indexOf(c)<0)seen[k].c.push(c);return}out.push(seen[k]={i:x[2],v:x[0],c:[D.con[x[2]]]})});return out}
function posOf(i){if(!PO)PO={a:null,c:{}};var c=D.con[i],y=yOf(i),f=function(L){for(var j=0;j<L.length;j++)if(L[j].i===i||y>=0&&yOf(L[j].i)===y)return j+1;return 0};
  PO.a=PO.a||ranked('all');PO.c[c]=PO.c[c]||ranked('all',function(k){return D.con[k]===c});return [f(PO.c[c]),f(PO.a)]}
// ---------- sinopsis: DB0.y menunjuk nomor artikel, teksnya dipecah 256 per berkas dan dimuat saat dibuka
var D0=window.DB0,Y=null,SH={},WT={},en=get('syn')==='en';
function yOf(i){if(!D0.y)return -1;if(D===D0)return D0.y[i];
  if(!Y){Y={};for(var j=0;j<D0.n;j++)if(D0.y[j]>=0)Y[D0.cons[D0.con[j]]+'|'+D0.t[j]]=D0.y[j]}
  var v=Y[D.cons[D.con[i]]+'|'+D.t[i]];return v===undefined?-1:v}
// 2.8: teks sinopsis diunduh terpisah (sinopsis-<SYV>.gsyn). Android menyimpannya sebagai berkas (Native.syn), Mac di IndexedDB.
// SYV harus sama dengan versi berkas yang urutannya dipakai DB.y di data.js
var SYV=2026122705,synOn=false,synBisa=!!(H&&(H.synVer||H.upList)),synIdb=synBisa&&!H.synVer,SDB=null;
function sdb(f,g){if(SDB){f(SDB);return}try{var q=indexedDB.open('gs-sinopsis',1);q.onupgradeneeded=function(){q.result.createObjectStore('s')};q.onsuccess=function(){SDB=q.result;f(SDB)};q.onerror=g}catch(e){g()}}
function sget(k,f){sdb(function(d){try{var q=d.transaction('s').objectStore('s').get(k);q.onsuccess=function(){f(q.result)};q.onerror=function(){f()}}catch(e){f()}},function(){f()})}
var synCek=function(f){if(!synBisa){f();return}if(!synIdb){synOn=String(H.synVer())===String(SYV);f();return}sget('ver',function(v){synOn=v===SYV;f()})};
function synSimpan(f){var L=String(H.picked()||'').split('\n'),h=null;try{h=JSON.parse(L[0])}catch(e){}if(!h||h.fmt!=='gsyn1'||h.ver!==SYV||L.length<h.n+1){f('berkas rusak');return}
  sdb(function(d){try{var t=d.transaction('s','readwrite'),o=t.objectStore('s');o.clear();for(var k=0;k<h.n;k++)o.put(L[k+1],k);o.put(h.ver,'ver');t.oncomplete=function(){f('')};t.onabort=t.onerror=function(){f('penyimpanan penuh')}}catch(e){f('penyimpanan penuh')}},function(){f('penyimpanan penuh')})}
function syn(i,cb){var o=D.sy&&D.sy[D.cons[D.con[i]]+'|'+D.t[i]];if(Array.isArray(o)&&o.length>2){cb(o);return}
  var y=yOf(i);if(y<0){cb(null);return}if(!synOn){cb(null,true);return}var k=y>>8,go=function(){cb(SH[k]?SH[k][y&255]:null)};if(SH[k]){go();return}
  if(WT[k]){WT[k].push(go);return}WT[k]=[go];var isi=function(t){try{var a=JSON.parse(t);if(Array.isArray(a))SH[k]=a}catch(e){}var w=WT[k]||[];delete WT[k];w.forEach(function(f){f()})};if(synIdb)sget(k,isi);else setTimeout(function(){isi(H.syn(k))},0)}
// 2.9: tombol pencarian YouTube. Kata kuncinya judul, konsol, dan jenis video
var VT=[['Trailer','trailer','play'],['Gameplay','gameplay','now'],['Playthrough','full playthrough','clock']];
function vids(i){return H?'<div class="sub">Cari di YouTube</div><div class="vid">'+VT.map(function(x,k){return '<button class="btn" data-yt="'+k+'" data-yn="'+i+'">'+ico(x[2])+'<span>'+x[0]+'</span></button>'}).join('')+'</div>':''}
// 6.5: trailer, gameplay, dan playthrough dibuka di browser di dalam aplikasi (Native.jelajah); tanpa itu memakai YouTube atau browser biasa
function cariVideo(q){if(window.jedaTrailer)jedaTrailer();if(!H.jelajah){H.tube(q);return}if(navigator.onLine===false){say('Periksa koneksi internet.');return}var r=window.TR||function(s){return s};H.jelajah(q,r('Tutup'),r('Kembali'),r('Coba lagi'))}
function vidq(i,k){var c=D.cons[D.con[i]];return D.t[i]+' '+(c==='PC'?'PC game':c.replace('X-S','X'))+' '+VT[k][1]}
function synBox(i){syn(i,function(a,z){var b=$('syn');if(!b||+b.dataset.n!==i)return;
  if(!a&&z&&synBisa){b.innerHTML='<p class="no">Sinopsis belum diunduh.</p><button class="btn" data-sy="1">'+ico('gd')+'Unduh sinopsis (5 MB)</button>';return}
  if(!a){var q=D.ri&&D.ri[D.cons[D.con[i]]+'|'+D.t[i]];if(!Array.isArray(q)){b.innerHTML='<p class="no">Sinopsis belum tersedia untuk game ini.</p>';return}var e2=en||!LANG.id;
    b.innerHTML='<p class="tx" translate="no" lang="'+(e2?'en':'id')+'">'+esc(e2?q[1]:q[0])+'</p>'+(LANG.id?'<div class="src"><button data-en="1">'+(e2?'Bahasa Indonesia':'Bahasa Inggris')+'</button></div>':'')+'<p class="lic">Ringkasan otomatis dari data game. Artikel Wikipedia untuk game ini belum ditemukan.</p>';return}
  var e=en||!a[1]||!LANG.id;b.innerHTML='<p class="tx" lang="'+(e?'en':'id')+'">'+esc(e?a[2]:a[1])+'</p><div class="src">'+(LANG.id?'<button data-en="1">'+(e?'Bahasa Indonesia':'Teks asli Inggris')+'</button>':'')+(H&&H.open?'<button data-w="'+esc(a[0])+'">Baca di Wikipedia</button>':'')+'</div><p class="lic">Wikipedia: '+esc(a[0].replace(/^(it|es|de):(.*)$/,'$2 ($1)'))+' (CC BY-SA 4.0).'+(e?' Dipersingkat.':' Dipersingkat dan diterjemahkan otomatis.')+'</p>'})}
// ---------- daftar hasil
var grid=get('view')==='grid';
function item(i){return '<button class="g" data-i="'+i+'">'+cover(i)+'<span class="tx"><b>'+esc(D.t[i])+'</b><span class="m">'+esc(D.kL[D.k[i]].split(', ')[0])+' · '+date(D.d[i])+'</span>'+(D.gL[D.g[i]]?'<span class="m m2">'+esc(D.gL[D.g[i]].replace(/; /g,', '))+'</span>':'')+'</span>'+'<span class="sd">'+(rk(i)[0]?'<span class="sc">'+dec(rk(i)[0])+'</span>':'')+'<span>'+(stOf(i)?ico(SI[stOf(i)]):'')+(FV[fk(i)]?ico('fav'):'')+'</span></span></button>'}
function Lister(el){var R=[],pos=0,sc={},last=-1,box=null,flat=false,me={};
  me.more=function(){if(pos>=R.length)return;var e=Math.min(pos+60,R.length),h='';
    var flush=function(){if(h&&box)box.insertAdjacentHTML('beforeend',h);h=''};
    if(flat){if(!box){el.insertAdjacentHTML('beforeend','<section class="fl"><div class="bx"></div></section>');box=el.lastElementChild.lastElementChild}for(;pos<e;pos++)h+=item(R[pos]);flush();return}
    for(;pos<e;pos++){var i=R[pos],s=D.s[i];if(s!==last){flush();last=s;el.insertAdjacentHTML('beforeend','<section><div class="sech">'+esc(D.sL[s]||'Series tidak tercatat')+'<span>'+fmt(sc[s])+' game</span></div><div class="bx"></div></section>');box=el.lastElementChild.lastElementChild}h+=item(i)}flush()};
  me.show=function(r,head,fl){R=r;pos=0;last=-1;flat=!!fl;box=null;sc={};r.forEach(function(i){sc[D.s[i]]=(sc[D.s[i]]||0)+1});el.classList.toggle('grid',grid);el.innerHTML=head;el.scrollTop=0;me.more()};
  el.addEventListener('scroll',function(){if(el.scrollTop+el.clientHeight>el.scrollHeight-1000)me.more()},{passive:true});return me}
var list=$('list'),LF=Lister(list),FA=Lister($('p-fav'));
var vbtn=function(){return '<button class="ico" data-view="1" aria-label="'+(grid?'Tampilkan sebagai daftar':'Tampilkan sebagai kotak')+'">'+ico(grid?'list':'grid')+'</button>'};
function run(){
  $('clr').hidden=!S.q;chips();var r=sorted(search());
  if(!r.length){list.classList.remove('grid');list.innerHTML='<div class="empty"><strong>Tidak ada game yang cocok</strong>Coba kata kunci yang lebih pendek'+(filt()?', atau hapus filter.<br><button class="sb" data-x="1">Hapus filter</button>':'.')+'</div>';return}
  LF.show(r,'<div class="info"><span>'+fmt(r.length)+' game</span><button class="tx" data-so="1">'+SO.filter(function(z){return z[0]===(S.sort||'')})[0][1]+'</button>'+(filt()?'<button class="tx" data-x="1">Hapus</button>':'')+vbtn()+'</div>',!!S.sort)}
function lab(o,one,f){var k=Object.keys(o);return k.length===0?one:k.length===1?f(k[0]):one+' ('+k.length+')'}
var yl=function(o){return o.y1||o.y2?(o.y1===o.y2?o.y1:o.y1&&o.y2?o.y1+' sampai '+o.y2:o.y1?'Sejak '+o.y1:'Sampai '+o.y2):'Tahun'};
var fch=function(L){return L.map(function(x){return '<button class="chip'+(x[2]?' on':'')+'" data-f="'+x[0]+'">'+esc(x[1])+'<span class="car"></span></button>'}).join('')};
var fcon=function(o){return ['con',lab(o.con,'Konsol',function(k){return D.cons[k]}),cnt(o.con)]},fgen=function(o){return ['gen',lab(o.gen,'Genre',function(k){return k}),cnt(o.gen)]},fyr=function(o){return ['yr',yl(o),o.y1||o.y2]},fst=function(o){return ['stt',lab(o.stt,'Status',function(k){return SN[k]}),cnt(o.stt)]};
function chips(){
  $('scope').innerHTML=SC.map(function(x){return '<button class="chip'+(S.sc===x[0]?' on':'')+'" data-s="'+x[0]+'" aria-pressed="'+(S.sc===x[0])+'">'+x[1]+'</button>'}).join('');
  $('flt').innerHTML=fch([fcon(S),fgen(S),fyr(S),fst(S),['reg',lab(S.reg,'Wilayah',function(k){return RG.filter(function(r){return r[0]===k})[0][1]}),cnt(S.reg)]])}
// ---------- peringkat
var RL=[],rp=0,rl=$('rlist');
function rmore(){var h='',e=Math.min(rp+50,RL.length);for(;rp<e;rp++){var x=RL[rp],i=x.i,c=x.c.map(function(k){return ci(k)[0]});
  h+='<button class="g rk'+(rp<3?' top3':'')+'" data-i="'+i+'"><span class="no">'+fmt(rp+1)+'</span>'+cover(i)+'<span class="tx"><b>'+esc(D.t[i])+'</b><span class="m">'+esc(c.slice(0,4).join(', ')+(c.length>4?' +'+(c.length-4):''))+(D.d[i]?' · '+D.d[i].slice(0,4):'')+'</span>'+(stOf(i)?'<span class="m sm">'+ico(SI[stOf(i)])+SN[stOf(i)]+'</span>':'')+'</span><span class="sc">'+(P.src==='all'?dec(x.v):x.v+(P.src==='4'?'%':''))+'</span></button>'}
  rl.insertAdjacentHTML('beforeend',h)}
rl.addEventListener('scroll',function(){if(rl.scrollTop+rl.clientHeight>rl.scrollHeight-900&&rp<RL.length)rmore()},{passive:true});
function ranks(){
  $('rsrc').innerHTML=SRC.map(function(x){return '<button class="chip'+(P.src===x[0]?' on':'')+'" data-rs="'+x[0]+'" aria-pressed="'+(P.src===x[0])+'">'+x[1]+'</button>'}).join('');
  $('rflt').innerHTML=fch([fcon(P),fgen(P),fyr(P),fst(P)]);
  var hc=cnt(P.con),ht=cnt(P.stt),gm=GT.map(function(a){return !cnt(P.gen)||a.some(function(x){return P.gen[x]})}),y1=+P.y1||0,y2=+P.y2||9999,hy=P.y1||P.y2;
  RL=ranked(P.src,function(i){if(hc&&!P.con[D.con[i]]||!gm[D.g[i]]||ht&&!P.stt[stOf(i)])return false;if(hy){var y=+D.d[i].slice(0,4);if(!y||y<y1||y>y2)return false}return true});rp=0;
  rl.innerHTML=RL.length?'<div class="info"><span>'+fmt(RL.length)+' game'+(P.src==='4'?', persen pengulas yang merekomendasikan':'')+'</span>'+(filt(P)?'<button class="tx" data-x="1">Hapus filter</button>':'')+'<button class="tx" data-how="1">Cara hitung</button></div>':'<div class="empty"><strong>Tidak ada game di peringkat ini</strong>Coba ganti sumber nilai atau hapus filter.<br><button class="sb" data-x="1">Hapus filter</button></div>';
  rl.scrollTop=0;rmore()}
function how(){mode='set';open('<h3>Cara hitung peringkat</h3><div class="body prose"><p>Nilai Gabungan disusun dari skor ulasan yang tercatat di Wikipedia untuk tiap game, dan untuk konsolnya jika skornya dipisah.</p><p>Metacritic berbobot 4, GameRankings 3, rata-rata OpenCritic 3. Media seperti IGN, GameSpot, Famitsu, Edge, dan EGM masing-masing berbobot 1. Semua skor diubah ke skala 100.</p><p>Game masuk peringkat jika punya sedikitnya dua sumber dengan bobot total 4. Kalau sumbernya sedikit, nilainya ditarik ke arah rata-rata semua game (70), supaya game dengan dua ulasan bagus tidak mengalahkan game dengan puluhan ulasan.</p><p>Persentase OpenCritic berarti berapa persen pengulas yang merekomendasikan, jadi tidak ikut dihitung.</p><p>Game yang rilis di beberapa konsol muncul sekali, memakai versi dengan nilai tertinggi. Skor tercatat per 27 Des 2026.</p></div><div class="foot"><button class="btn p" data-a="x">Tutup</button></div>')}
var HB='';
// nilai pemain (5.1): [persen, jumlah, 1 Steam | 2 LaunchBox, konsol asal + 1]; terpisah dari nilai media dan tidak ikut peringkat
function plBox(i){var u=D.up&&D.up.length===N?D.up[i]:0;if(!u)return '';return '<div class="plb"><div class="br"><span>Nilai pemain</span><i><u style="width:'+u[0]+'%"></u></i><b>'+u[0]+'%</b></div><p class="lic"><span>'+(u[2]===1?'Ulasan positif di Steam, jumlah ulasan:':'Rata-rata di LaunchBox, jumlah penilai:')+'</span> <span translate="no">'+fmt(u[1])+'</span>'+(u[3]?'<br><span>Dari versi konsol lain:</span> <span translate="no">'+esc(D.cons[u[3]-1])+'</span>':'')+'</p></div>'}
function scoreBox(i){return mdBox(i)+plBox(i)}
function mdBox(i){var r=rk(i);if(!r)return '<p class="no">Belum ada nilai dari media untuk versi ini.</p>';
  var L=[],j;if(r[1])L.push(['Metacritic',r[1]]);if(r[2])L.push(['GameRankings',r[2]]);if(r[3])L.push(['OpenCritic',r[3]]);if(r[4])L.push(['OpenCritic',r[4],1]);for(j=5;j<r.length;j+=2)L.push([RD.m[r[j]],r[j+1]]);
  var row=function(x){return '<div class="br"><span>'+esc(x[0])+(x[2]?' (rekomendasi)':'')+'</span><i><u style="width:'+x[1]+'%"></u></i><b>'+x[1]+(x[2]?'%':'')+'</b></div>'},p=r[0]?posOf(i):0;
  return (r[0]?'<div class="big"><strong>'+dec(r[0])+'</strong><p>'+(p[0]?'Peringkat <b>'+fmt(p[0])+'</b> di '+esc(D.cons[D.con[i]])+'<br>':'')+(p[1]?'Peringkat <b>'+fmt(p[1])+'</b> dari semua konsol':'')+'</p></div>':'<p class="no">Sumbernya belum cukup untuk masuk peringkat.</p>')+L.slice(0,5).map(row).join('')+(L.length>5?'<div id="mr" hidden>'+L.slice(5).map(row).join('')+'</div><button class="lk" data-mr="1">Lihat '+(L.length-5)+' media lainnya</button>':'')}
// ---------- jelajah
var cc=D.cons.map(function(){return 0}),gc={},yc={},ss={},i;
for(i=0;i<N;i++){cc[D.con[i]]++;GT[D.g[i]].forEach(function(x){if(x)gc[x]=(gc[x]||0)+1});var y0=+D.d[i].slice(0,4);if(y0)yc[y0]=(yc[y0]||0)+1;(ss[D.s[i]]=ss[D.s[i]]||[]).push(i)}
var YA=Math.min.apply(0,Object.keys(yc)),YB=Math.max.apply(0,Object.keys(yc)),YM=Math.max.apply(0,Object.keys(yc).map(function(k){return yc[k]}));
var TOP=null,tab='home',fm=get('fam')||'PS',yr=null,pick0=null;
var PCK=D.cons.indexOf('PC'),pcd={};
if(PCK>=0)for(i=0;i<N;i++)if(D.con[i]===PCK&&D.d[i]){var dk=D.d[i].slice(0,3)+'0';pcd[dk]=(pcd[dk]||0)+1}
function era(){return Object.keys(pcd).sort().reverse().map(function(k,n){return '<button class="con" data-era="'+k+'" style="background:'+['#2C5A78','#3A4F7A','#4A4C70','#5B4A5E','#6A4F48','#4F5548'][n%6]+'"><svg viewBox="0 0 128 150" aria-hidden="true"><rect x="22" y="18" width="84" height="54" rx="5" fill="#000" fill-opacity=".2" stroke="#fff" stroke-opacity=".4" stroke-width="3"/><path stroke="#fff" stroke-opacity=".4" stroke-width="3" stroke-linecap="round" d="M50 84h28M64 73v10M34 '+(30+n*4)+'h'+(20+n*9)+'M34 '+(42+n*3)+'h'+(44-n*5)+'"/></svg><b>'+k+'-an</b><span>'+fmt(pcd[k])+' game</span></button>'}).join('')}
function shelf(){return D.cons.map(function(n,k){if(fam(k)!==fm)return '';var c=ci(k);
  return '<button class="con" data-c="'+k+'" style="background:'+c[1]+'"><svg viewBox="0 0 128 150" aria-hidden="true">'+(c[2]==='k'?'<path fill="#000" fill-opacity=".16" d="M24 0h80v52H24z"/><path stroke="#fff" stroke-opacity=".35" stroke-width="3" d="M36 14v26M46 14v26M56 14v26M66 14v26M76 14v26M86 14v26"/>':'<circle cx="92" cy="34" r="42" fill="#000" fill-opacity=".16"/><circle cx="92" cy="34" r="30" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2"/><circle cx="92" cy="34" r="9" fill="'+c[1]+'" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>')+'</svg><b>'+esc(n)+'</b><span>'+fmt(cc[k])+' game</span></button>'}).join('')+(fm==='PC'?era():'')}
function rnd(n){return Math.floor(Math.random()*n)}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=rnd(i+1),t=a[i];a[i]=a[j];a[j]=t}return a}
var BIG=Object.keys(ss).filter(function(s){return D.sL[s]&&ss[s].length>=20}),SHOW=shuffle(BIG).slice(0,14);
function home(){
  var b='';for(var y=YA;y<=YB;y++)b+='<i data-y="'+y+'" style="height:'+Math.max(3,Math.round((yc[y]||0)/YM*100))+'%"></i>';
  $('p-home').innerHTML='<div class="top"><h1>Gaming Sanctuary</h1><button class="lvc" data-pf="1" id="lvc" aria-label="Profil dan level"></button><button class="ico" data-set="1" aria-label="Pengaturan dan update">'+ico('set')+'</button></div>'+
  '<div class="dev"><button class="lcd" id="lcd"><small id="l1"></small><strong id="l2"></strong><small id="l3"></small></button><div class="ld" id="ld"><b></b><b></b><b></b><b></b></div><div class="pad"><div class="dp"><button data-key="u" aria-label="Pilihan sebelumnya"></button><button data-key="l" aria-label="Layar sebelumnya"></button><button data-key="r" aria-label="Layar berikutnya"></button><button data-key="d" aria-label="Pilihan berikutnya"></button></div><div class="ab"><button class="bigb bb" data-op1="1">Buka</button><button class="bigb" data-r="1">Acak</button></div></div></div>'+(H&&H.mac?'<div class="kh"><span><kbd>\u2190</kbd><kbd>\u2191</kbd><kbd>\u2193</kbd><kbd>\u2192</kbd><i>Pilih</i></span><span><kbd>B</kbd><i>Buka</i></span><span><kbd>A</kbd><i>Acak</i></span></div>':'')+'<div id="hx"></div>'+
  '<h2 class="hl"><button data-t="rank"><span>Peringkat teratas</span><i>Lihat semua</i></button></h2><div class="hs">'+(TOP=TOP||ranked('all').slice(0,12)).map(function(x,n){return '<button class="tp" data-i="'+x.i+'">'+cover(x.i)+'<span class="tn">'+(n+1)+'</span><b>'+esc(D.t[x.i])+'</b><i>'+dec(x.v)+'</i></button>'}).join('')+'</div>'+
  '<div id="hk"></div><div id="ht"></div>'+
  '<h2>Series pilihan</h2><div class="hs">'+SHOW.map(function(s){var a=ss[s],k=a.length;return '<button class="ser" data-sr="'+s+'"><span class="fan">'+cover(a[k>>1])+cover(a[k-1])+cover(a[0])+'</span><b>'+esc(D.sL[s])+'</b><i>'+fmt(k)+' game</i></button>'}).join('')+'</div>'+
  '<h2>Linimasa</h2><div class="tl"><div class="bars" id="bars">'+b+'</div><div class="ax"><span>'+YA+'</span><span>'+Math.round((YA+YB)/2)+'</span><span>'+YB+'</span></div><div class="tlr"><div id="tlt">Geser jari di grafik untuk memilih tahun</div><button class="sb" id="tlb" data-yy="1" hidden>Lihat</button></div></div>'+
  '<h2>Rak konsol dan PC</h2><div class="seg scr" id="fam">'+FM.filter(function(x){return D.cons.some(function(_,k){return fam(k)===x[0]})}).map(function(x){return '<button data-m="'+x[0]+'" class="'+(x[0]===fm?'on':'')+'">'+x[1]+'</button>'}).join('')+'</div><div class="hs" id="shelf">'+shelf()+'</div>'+
  '<h2>Genre</h2><div class="gg">'+Object.keys(gc).sort(function(a,b){return gc[b]-gc[a]}).slice(0,16).map(function(g){return '<button class="gen" data-g="'+esc(g)+'"><svg viewBox="0 0 60 60" aria-hidden="true"><rect width="60" height="60" fill="'+hue(hash(g+'x'))+'"/>'+art(motif([g]),hash(g),60,60)+'</svg><span><b>'+esc(g)+'</b><i>'+fmt(gc[g])+'</i></span></button>'}).join('')+'</div>'+'<div id="hu"></div>';
  drag();hx()}
function drag(){var el=$('bars'),a=null;
  var at=function(e){var r=el.getBoundingClientRect(),n=YB-YA+1;return YA+Math.max(0,Math.min(n-1,Math.floor((e.clientX-r.left)/r.width*n)))};
  var paint=function(p,q){var lo=Math.min(p,q),hi=Math.max(p,q),n=0;if(yr&&yr[0]===lo&&yr[1]===hi)return;yr=[lo,hi];[].forEach.call(el.children,function(b){var y=+b.dataset.y;b.className=y>=lo&&y<=hi?'on':''});for(var y=lo;y<=hi;y++)n+=yc[y]||0;$('tlt').innerHTML='<b>'+(lo===hi?lo:lo+' sampai '+hi)+'</b>'+fmt(n)+' game';$('tlb').hidden=!n;buzz()};
  el.addEventListener('pointerdown',function(e){a=at(e);yr=null;paint(a,a)});
  el.addEventListener('pointermove',function(e){if(a!==null)paint(a,at(e))});
  var end=function(){a=null};el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);window.addEventListener('pointerup',end)}
var rolling=false;
function roll(){if(rolling)return;var L=null,F=filts()[RF];if(F[1]){L=[];for(var q=0;q<N;q++)if(F[1](q))L.push(q);if(!L.length){say('Belum ada game di '+F[0]+'.');return}}
  rolling=true;LM=0;cntr('roll');var l=$('lcd'),n=0,m=calm?1:16,pk1=function(){return L?L[rnd(L.length)]:rnd(N)};l.className='lcd roll';
  (function st(){var i=pk1(),z=0;n++;if(n>=m)while(yOf(i)<0&&z++<60)i=pk1();$('l1').textContent=ci(D.con[i])[0];$('l2').textContent=D.t[i];$('l3').textContent='';fitl();
    if(n<m){if(n%3===0)buzz();sfx('roll');setTimeout(st,40+n*n*1.100);return}
    pick0=i;rolling=false;lcd();l.className='lcd hit';$('l3').textContent='Ketuk layar untuk detail';fitl();buzz();sfx('ok');check()})()}
// ---------- koleksi
var kl=get('kl')||'fav';
function favs(){var c={fav:[],1:[],2:[],3:[],4:[]},i;for(i=0;i<N;i++){var k=fk(i);if(FV[k])c.fav.push(i);if(ST[k]&&c[ST[k]])c[ST[k]].push(i)}
  if(!c[kl])kl='fav';var r=c[kl],y=$('p-fav').scrollTop,old=$('ksg'),sx=old?old.scrollLeft:0,E=kl==='fav'?['Belum ada favorit','Buka sebuah game, lalu ketuk Favorit.']:['Belum ada game di '+SN[kl],'Buka sebuah game, lalu ketuk '+SN[kl]+'.'];
  var h='<div class="top"><h1>Koleksi</h1><button class="ico" data-rk="1" aria-label="Rak pajangan">'+ico('shelf')+'</button>'+(r.length?vbtn():'')+'</div><div class="seg scr" id="ksg">'+[['fav','Favorit']].concat(SO1.map(function(k){return [String(k),SN[k]]})).map(function(x){return '<button data-kl="'+x[0]+'" class="'+(kl===x[0]?'on':'')+'" aria-pressed="'+(kl===x[0])+'">'+x[1]+'<i>'+fmt(c[x[0]].length)+'</i></button>'}).join('')+'</div>';
  if(!r.length)FA.show([],h+'<div class="empty"><strong>'+E[0]+'</strong>'+E[1]+' Daftarnya muncul di sini.<br><button class="sb" data-t="find">Cari game</button></div>');
  else{FA.show(r,h);$('p-fav').scrollTop=y}
  var g=$('ksg'),o=g.querySelector('.on');g.scrollLeft=sx;if(o&&(o.offsetLeft<g.scrollLeft||o.offsetLeft+o.offsetWidth>g.scrollLeft+g.clientWidth))g.scrollLeft=o.offsetLeft-20}
function repaint(i){[].forEach.call(document.querySelectorAll('main .g[data-i="'+i+'"]'),function(e){
  if(!e.classList.contains('rk')){e.outerHTML=item(i);return}
  var o=e.querySelector('.sm');if(o)o.remove();if(stOf(i))e.querySelector('.tx').insertAdjacentHTML('beforeend','<span class="m sm">'+ico(SI[stOf(i)])+SN[stOf(i)]+'</span>')})}
function go(t){if(tab===t){var s=t==='find'?list:t==='rank'?rl:$('p-'+t);s.scrollTo({top:0,behavior:calm?'auto':'smooth'});if(t==='find')$('q').focus();return}
  tab=t;['home','find','arc','main','rank','fav'].forEach(function(x){var p=$('p-'+x);p.hidden=x!==t;p.classList.toggle('in',x===t)});
  if(t==='fav')favs();if(t==='find')run();if(t==='rank')ranks();if(t==='arc')arcade();if(t==='main'&&window.MK)MK.halaman();if(t==='home')hx();sfx('tap');navs()}
function navs(){[].forEach.call($('nav').children,function(b){var on=b.dataset.t===tab;b.classList.toggle('on',on);on?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')})}
function show(){$('q').value=S.q;close();if(fsOn){fsStop();CUR=null;AUD.stop();sn++;fsOn=false;$('fs').hidden=true}if(tab==='find')run();else go('find')}
// ---------- lembar bawah
var mode=null,tmp=null,hist=[];
function open(h){AKD=null;if(GSX.tv)GSX.tv.lepas();var s=$('sheet');s.style.transform='';s.innerHTML='<div class="grab"></div>'+h;$('sh').classList.add('open');$('q').blur()}
var AKD=null;function close(){if(!mode)return false;if(AKD){akKembali();return true}if(GSX.tv)GSX.tv.lepas();mode=null;hist=[];$('sh').classList.remove('open');if(tab==='fav')favs();if(tab==='home')hx();return true}
function op(k,t,on,n){return '<button class="op'+(on?' on':'')+'" data-k="'+esc(k)+'" role="checkbox" aria-checked="'+!!on+'"><b class="bxk"></b><span>'+esc(t)+'</span>'+(n!=null?'<i>'+fmt(n)+'</i>':'')+'</button>'}
var foot='<div class="foot"><button class="btn" data-a="reset">Kosongkan</button><button class="btn p" data-a="ok">Terapkan</button></div>';
function after(){X===P?ranks():run()}
function filter(f){mode=f;X=tab==='rank'?P:S;var S0=X,h='',c={},i;
  if(f==='yr'){open('<h3>Tahun rilis</h3><div class="body"><div class="yr"><label>Dari<input id="y1" inputmode="numeric" maxlength="4" placeholder="'+YA+'" value="'+S0.y1+'"></label><label>Sampai<input id="y2" inputmode="numeric" maxlength="4" placeholder="'+YB+'" value="'+S0.y2+'"></label></div></div>'+foot);return}
  tmp=Object.assign({},S0[f]);
  if(f==='stt'){for(i=0;i<N;i++){var q=stOf(i);c[q]=(c[q]||0)+1}h='<h3>Status main</h3><div class="body">'+[0].concat(SO1).map(function(k){return op(k,SN[k],tmp[k],c[k]||0)}).join('')}
  if(f==='con'){FM.map(function(x){return [x[1],x[0]]}).forEach(function(x){if(!D.cons.some(function(_,k){return fam(k)===x[1]}))return;h+='<div class="gh">'+x[0]+'</div>';D.cons.forEach(function(n,k){if(fam(k)===x[1])h+=op(k,n,tmp[k],cc[k])})});h='<h3>Konsol</h3><div class="body">'+h}
  if(f==='gen')h='<h3>Genre</h3><div class="body">'+Object.keys(gc).sort(function(a,b){return a.toLowerCase()<b.toLowerCase()?-1:1}).map(function(k){return op(k,k,tmp[k],gc[k])}).join('');
  if(f==='reg'){for(i=0;i<N;i++){var r=regOf(D.w[i]);c[r]=(c[r]||0)+1}h='<h3>Wilayah rilis</h3><div class="body">'+RG.map(function(x){return op(x[0],x[1],tmp[x[0]],c[x[0]])}).join('')}
  open(h+'</div>'+foot)}
var stp=function(j,i,t){return '<button class="st'+(j===i?' now':'')+'" data-i="'+j+'">'+cover(j)+(stOf(j)?'<span class="bd">'+ico(SI[stOf(j)])+'</span>':'')+'<b>'+esc(t?D.cons[D.con[j]]:D.t[j])+'</b>'+(D.d[j]?D.d[j].slice(0,4):'')+'</button>'};
function detail(i){mode='d';hist.push(i);
  var link=function(f,v){return v?v.split('; ').map(function(x){return '<button data-j="'+f+'" data-v="'+esc(x)+'">'+esc(x)+'</button>'}).join(''):NAx},li=function(a,b){return '<div><dt>'+a+'</dt><dd>'+b+'</dd></div>'};
  var tt=titles(),oth=[],k;for(k=0;k<N;k++)if(k!==i&&tt[k]===tt[i])oth.push(k);
  var se=D.sL[D.s[i]]?ss[D.s[i]]:[],p=se.indexOf(i),a=Math.max(0,p-12),near=se.slice(a,a+25),on=!!FV[fk(i)];
  open('<div class="body"><div class="hero">'+cover(i)+'<div><h3>'+esc(D.t[i])+'</h3><p>'+esc(D.kL[D.k[i]])+'</p><p>'+date(D.d[i])+'</p></div></div><div class="stat" data-n="'+i+'">'+SO1.map(function(k){var o=stOf(i)===k;return '<button data-st="'+k+'" class="'+(o?'on':'')+'" aria-pressed="'+o+'">'+ico(SI[k])+SN[k]+'</button>'}).join('')+'</div>'+(window.MK?MK.rinciGame(i):'')+'<div id="dx"></div>'+(GSX.tv?GSX.tv.rinci(i):'')+'<div class="sub s0">Sinopsis</div><div id="syn" data-n="'+i+'"></div>'+vids(i)+'<div class="sub s0">Nilai ulasan</div><div id="nil">'+scoreBox(i)+'</div><dl>'+li('Series',D.sL[D.s[i]]?link('s',D.sL[D.s[i]].replace(/; /g,' ')):NAx)+li('Publisher',link('p',D.pL[D.p[i]]))+li('Developer',link('v',D.vL[D.v[i]]))+li('Genre',link('g',D.gL[D.g[i]]))+li('Wilayah',esc(D.wL[D.w[i]]))+'</dl>'+
  (oth.length?'<div class="sub">Juga ada di konsol lain</div><div class="strip">'+oth.map(function(j){return stp(j,i,1)}).join('')+'</div>':'')+
  (near.length>1?'<div class="sub">Perjalanan series ('+fmt(se.length)+' game'+(se.some(function(k){return stOf(k)===2})?', '+se.filter(function(k){return stOf(k)===2}).length+' tamat':'')+')</div><div class="strip" id="near">'+near.map(function(j){return stp(j,i,0)}).join('')+'</div>':'')+
  '<div id="sim" data-n="'+i+'"></div></div><div class="foot"><button class="btn fv'+(on?' on':'')+'" data-fv="'+i+'">'+ico('fav')+'<span>Favorit</span></button><button class="btn p" data-a="x">Tutup</button></div>');
  var nw=$('near');if(nw){var e=nw.querySelector('.now');if(e)nw.scrollLeft=e.offsetLeft-nw.clientWidth/2+42}
  if(GSX.tv)GSX.tv.isi(i);synBox(i);extra(i);tilt($('sheet').querySelector('.hero .cv'))}
function tilt(c){var on=false,x0=0,y0=0;c.addEventListener('click',function(e){if(Math.abs(e.clientX-x0)+Math.abs(e.clientY-y0)<12)zoom(hist[hist.length-1])});c.addEventListener('pointerdown',function(e){x0=e.clientX;y0=e.clientY});
  c.addEventListener('pointerdown',function(e){on=true;c.classList.add('drag');try{c.setPointerCapture(e.pointerId)}catch(_){}});
  c.addEventListener('pointermove',function(e){if(!on||calm)return;var r=c.parentNode.getBoundingClientRect(),x=(e.clientX-r.left-61)/61,y=(e.clientY-r.top-81)/81,m=function(v){return Math.max(-1.200,Math.min(1.200,v))};c.style.transform='rotateY('+m(x)*24+'deg) rotateX('+-m(y)*20+'deg) scale(1.05)'});
  ['pointerup','pointercancel'].forEach(function(n){c.addEventListener(n,function(){on=false;c.classList.remove('drag');c.style.transform=''})})}
function bsize(){if(!H||!H.boxSize)return '';var a=H.boxSize().split(',');return +a[0]?' Tersimpan '+fmt(a[0])+' gambar, '+(a[1]/1048576).toFixed(1).replace('.',',')+' MB. <button class="lk" data-bc="1">Hapus</button>':''}
function setting(){mode='set';var th=get('theme')||'sanct';
  open('<h3>Pengaturan</h3><div class="body">'+(H&&H.upList?'<div class="sub" style="margin-top:4px">Update</div><p class="upv">Aplikasi '+apv()+', database '+ver(D.ver)+'</p><button class="btn p upb" data-up="1">'+ico('gd')+'Get Update</button>'+tog(UPT):'')+'<div class="sub">'+(LANG.id?'Bahasa / Language':'Bahasa')+'</div>'+lgs()+'<div class="sub">Tampilan</div><div class="ths">'+TH.map(function(x){return '<button data-th="'+x[0]+'" class="thm'+(th===x[0]?' on':'')+'" aria-pressed="'+(th===x[0])+'"><span class="pv" data-theme="'+(x[0]==='auto'?(sys?'dark':'light'):x[0])+'"><span class="pd"><span class="pl"></span><span class="pb"></span></span><span class="pn"></span></span>'+x[1]+'</button>'}).join('')+'</div><div class="sub">Efek</div>'+tog(TG)+(H&&H.saveText?'<div class="sub">Cadangan koleksi</div><p style="margin:0 0 10px;color:var(--mut);font-size:14px">Simpan favorit, status, nilai, catatan, dan pencapaian ke sebuah file. '+(H.win?'Bisa juga dipakai untuk memindahkan koleksi antara HP dan komputer.':H.mac?'Bisa juga dipakai untuk memindahkan koleksi dari HP ke Mac, atau sebaliknya.':'Berguna saat ganti HP.')+'</p><div class="two"><button class="btn" data-bk="1">Simpan</button><button class="btn" data-rs2="1">Pulihkan</button></div>':'')+'<div class="sub">Box art</div><div class="seg" style="margin:0">'+[['on','Selalu'],['wifi','Wi-Fi saja'],['off','Mati']].map(function(x){return '<button data-bx="'+x[0]+'" class="'+((get('box')||'on')===x[0]?'on':'')+'">'+x[1]+'</button>'}).join('')+'</div><p style="margin:8px 0 0;color:var(--mut);font-size:14px">Gambar diunduh saat game dibuka, lalu tersimpan di '+(H&&H.mac?'Mac':'HP')+'.'+bsize()+'</p><div class="sub">Data game</div><p style="margin:0 0 12px;color:var(--mut)">Versi '+ver(D.ver)+', '+fmt(N)+' game. Isinya rilis USA, atau Eropa jika tidak ada versi USA.</p>'+(H?'<button class="btn" data-u="1" style="width:100%">Perbarui data</button>':'')+'<p style="margin:16px 0 0;color:var(--mut);font-size:14px">Gaming Sanctuary '+APV+'. Box art berasal dari Wikipedia, GameTDB, Libretro Thumbnails, PSX/PS2 Covers, Steam, dan Nintendo eShop, dan menjadi milik penerbit masing-masing. Game tanpa box art memakai sampul gambar otomatis. Game PC mencakup judul Windows dan DOS yang punya artikel di Wikipedia. Peringkat dihitung dari skor Metacritic, GameRankings, OpenCritic, dan media game yang tercatat di Wikipedia. Sinopsis berasal dari Wikipedia bahasa Inggris (CC BY-SA 4.0), dipersingkat dan diterjemahkan otomatis, jadi bisa ada kata yang kurang pas.</p><p style="margin:8px 0 0;color:var(--mut);font-size:14px">Data yang kurang dilengkapi dari LaunchBox Games Database, GameTDB, Libretro, dan Steam. Sebagian sinopsis berasal dari Wikipedia bahasa Italia, Spanyol, dan Jerman.</p><div class="sub">Tentang</div><p class="hcp"><b>Gaming Sanctuary™</b> '+APV+'<br>© 2026 Hamza Agung Sedayu. Hak cipta dilindungi.</p><button class="btn" data-hc="1" style="width:100%">Hak cipta dan merek</button></div><div class="foot"><button class="btn p" data-a="x">Tutup</button></div>')}
// tarik lembar ke bawah untuk menutup
(function(){var y0=null,s=$('sheet');s.addEventListener('pointerdown',function(e){if(e.target.classList.contains('grab')){y0=e.clientY;s.style.transition='none';try{e.target.setPointerCapture(e.pointerId)}catch(_){}}});
  s.addEventListener('pointermove',function(e){if(y0!==null)s.style.transform='translateY('+Math.max(0,e.clientY-y0)+'px)'});
  var end=function(e){if(y0===null)return;var d=e.clientY-y0;y0=null;s.style.transition='transform .2s';if(d>90)close();s.style.transform=''};s.addEventListener('pointerup',end);s.addEventListener('pointercancel',end)})();
function clearF(o){o=o||S;o.con={};o.gen={};o.reg={};o.stt={};o.y1=o.y2=''}
function reset(){clearF();S.q='';S.sc='a'}
var pk=function(t,a){return t.closest?t.closest('['+a+']'):null};
document.addEventListener('click',function(e){var t=e.target,b;
  if(t.closest&&t.closest('#pv')){$('pv').hidden=true;return}
  if(t===$('sh')){close();return}
  if(b=pk(t,'data-bx')){put('box',b.dataset.bx);setting();if(b.dataset.bx!=='off')bscan(document.body);return}
  if(pk(t,'data-bc')){H.boxClear();BP={};setting();say('Gambar tersimpan sudah dihapus. Gambar diunduh lagi saat dibuka.');return}
  if(b=pk(t,'data-fv')){var on=togFav(+b.dataset.fv);repaint(+b.dataset.fv);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);return}
  if(pk(t,'data-en')){en=!en;put('syn',en?'en':'id');synBox(+$('syn').dataset.n);return}
  if(b=pk(t,'data-yt')){if(H.tube||H.jelajah)cariVideo(vidq(+b.dataset.yn,+b.dataset.yt));return}
  if(b=pk(t,'data-w')){H.open('https://en.wikipedia.org/wiki/'+encodeURIComponent(b.dataset.w.replace(/ /g,'_')));return}
  if(b=pk(t,'data-t')){go(b.dataset.t);return}
  if(b=pk(t,'data-i')){detail(+b.dataset.i);return}
  if(pk(t,'data-r')){if(!key('a'))roll();return}
  if(t.closest&&t.closest('#lcd')){lopen();return}
  if(pk(t,'data-op1')){if(!key('b'))lopen();return}
  if(b=pk(t,'data-m')){fm=b.dataset.m;put('fam',fm);[].forEach.call($('fam').children,function(x){x.className=x.dataset.m===fm?'on':''});b.scrollIntoView({inline:'center',block:'nearest'});$('shelf').innerHTML=shelf();$('shelf').scrollLeft=0;buzz();return}
  if(b=pk(t,'data-era')){reset();S.con[PCK]=1;S.y1=b.dataset.era;S.y2=String(+b.dataset.era+9);show();return}
  if(b=pk(t,'data-c')){reset();S.con[b.dataset.c]=1;show();return}
  if(b=pk(t,'data-g')){reset();S.gen[b.dataset.g]=1;show();return}
  if(b=pk(t,'data-sr')){reset();S.sc='s';S.q=D.sL[b.dataset.sr];show();return}
  if(pk(t,'data-yy')){reset();S.y1=String(yr[0]);S.y2=String(yr[1]);show();return}
  if(pk(t,'data-set')){setting();return}if(pk(t,'data-hc')){hakcipta();return}if(b=pk(t,'data-lg')){if(b.dataset.lg!==LANG.c){try{sessionStorage.setItem('lg',document.querySelector('#sheet .wl')?'w':'s')}catch(e){}put('lang',b.dataset.lg);location.reload()}return}
  if(pk(t,'data-u')){H.pick();return}
  if(b=pk(t,'data-th')){put('theme',b.dataset.th);theme();setting();return}
  if(pk(t,'data-view')){grid=!grid;put('view',grid?'grid':'list');buzz();tab==='fav'?favs():run();return}
  if(b=pk(t,'data-s')){S.sc=b.dataset.s;run();return}
  if(b=pk(t,'data-f')){filter(b.dataset.f);return}
  if(pk(t,'data-x')){if(tab==='rank'){clearF(P);ranks()}else{clearF();run()}return}
  if(b=pk(t,'data-rs')){P.src=b.dataset.rs;buzz();var sl=$('rsrc').scrollLeft;ranks();$('rsrc').scrollLeft=sl;return}
  if(pk(t,'data-how')){how();return}
  if(pk(t,'data-mr')){$('mr').hidden=false;pk(t,'data-mr').remove();return}
  if(b=pk(t,'data-kl')){kl=b.dataset.kl;put('kl',kl);buzz();favs();return}
  if(b=pk(t,'data-st')){var sv=setSt(+b.parentNode.dataset.n,+b.dataset.st);repaint(+b.parentNode.dataset.n);[].forEach.call(b.parentNode.children,function(x){var o=+x.dataset.st===sv;x.classList.toggle('on',o);x.setAttribute('aria-pressed',o)});return}
  if(b=pk(t,'data-k')){var k=b.dataset.k,o=!tmp[k];if(o)tmp[k]=1;else delete tmp[k];b.classList.toggle('on',o);b.setAttribute('aria-checked',o);return}
  if(b=pk(t,'data-j')){reset();if(b.dataset.j==='g')S.gen[b.dataset.v]=1;else{S.sc=b.dataset.j;S.q=b.dataset.v}show();return}
  if(b=pk(t,'data-a')){var a=b.dataset.a;
    if(a==='ok'){if(mode==='yr'){var v=function(i){var x=$(i).value.replace(/\D/g,'');return x.length===4?x:''};X.y1=v('y1');X.y2=v('y2');if(X.y1&&X.y2&&+X.y1>+X.y2){var z=X.y1;X.y1=X.y2;X.y2=z}}else X[mode]=tmp;close();after()}
    else if(a==='reset'){if(mode==='yr')X.y1=X.y2='';else X[mode]={};close();after()}else close()}});
var tm;$('q').addEventListener('input',function(){S.q=this.value;clearTimeout(tm);tm=setTimeout(run,140)});
$('q').addEventListener('keydown',function(e){if(e.key==='Enter'){clearTimeout(tm);run();this.blur()}});
$('clr').addEventListener('click',function(){S.q='';$('q').value='';run();$('q').focus()});
// ---------- jembatan Android
var sys=H?H.dark():location.hash==='#dark';
var TH=[['auto',window.Native&&Native.win?'Ikuti Windows':window.Native&&Native.mac?'Ikuti Mac':'Ikuti HP'],['light','Terang'],['dark','Gelap'],['ps5','PlayStation 5'],['sw2','Nintendo Switch 2'],['xsx','Xbox Series X'],['gb','Game Boy'],['nes','NES'],['snes','SNES'],['ps2','PlayStation 2'],['dc','Dreamcast']];TH.unshift(['sanct','Sanctuary']);
if(get('vb')==='1')TH.push(['vb','Virtual Boy']);
var SK={light:'#DEDDE4,#F5F4F8,1,1',dark:'#1C1924,#292533,0,0',ps5:'#E6EAF1,#0B0D12,1,0',sw2:'#161618,#0D0D0F,0,0',xsx:'#0E100E,#0E100E,0,0',sanct:'#0F1C23,#0A1419,0,0',gb:'#C4CFA1,#8B956D,1,1',nes:'#D6D3CE,#1B1A1A,1,0',snes:'#DAD7E0,#C6C1D2,1,1',ps2:'#07090F,#04050A,0,0',dc:'#ECEAE6,#FFFFFF,1,1',vb:'#0B0000,#050000,0,0'};
function theme(){var t=get('theme')||'sanct';if(t==='vb'&&get('vb')==='1'&&TH[TH.length-1][0]!=='vb')TH.push(['vb','Virtual Boy']);if(t==='auto'||!SK[t])t=sys?'dark':'light';document.documentElement.dataset.theme=t;if(window.fitlcd)fitlcd();try{if(H&&H.skin)H.skin(SK[t]);else if(H&&H.bars)H.bars(t!=='light')}catch(e){}}
window.setDark=function(d){sys=d;theme()};
var mt;function say(s){var m=$('msg');m.textContent=s;m.hidden=false;clearTimeout(mt);mt=setTimeout(function(){m.hidden=true},5000)}
window.onPicked=function(ok){
  if(!ok){say('File tidak bisa dibaca. Pilih file berakhiran .dbgame.');return}
  var o=null;try{o=JSON.parse(H.picked())}catch(e){}
  if(!checkDB(o)){say('Ini bukan file update data Gaming Sanctuary. Data lama tetap dipakai.');return}
  if(o.ver<=D.ver){say(o.ver===D.ver?'Data sudah versi ini.':'File ini lebih lama dari data sekarang, jadi tidak dipasang.');return}
  if(!H.commit()){say('Update gagal disimpan. Data lama tetap dipakai.');return}
  try{sessionStorage.setItem('up',fmt(o.n)+' game, data versi '+ver(o.ver))}catch(e){}
  location.reload()};
// ---------- Get Update: memeriksa folder Google Drive, mengunduh, memasang
// ---------- hak cipta dan merek. Simbol ® hanya boleh dipasang kalau merek sudah terdaftar di DJKI.
window.hakciptaBuka=function(){hakcipta()};function hakcipta(){mode='set';open('<h3>Hak cipta dan merek</h3><div class="body prose hcx"><p class="hcb"><b>Gaming Sanctuary™</b><br>© 2026 Hamza Agung Sedayu<br>Hak cipta dilindungi.</p><div class="sub">Hak cipta</div><p>Aplikasi ini, termasuk kode program, desain tampilan, logo, efek suara, musik, dan karya asli di dalamnya, adalah milik Hamza Agung Sedayu, kecuali bagian yang disebut di bawah. Dilarang menyalin, mengubah, menjual, atau menyebarluaskannya tanpa izin tertulis dari pemilik.</p><div class="sub">Merek</div><p>Gaming Sanctuary™ dan logonya adalah merek milik Hamza Agung Sedayu.</p><div class="sub">Milik pihak lain</div><p>Judul game, nama konsol, box art, dan merek lain yang tampil di aplikasi ini adalah milik pemiliknya masing-masing. Semuanya dipakai sebagai keterangan. Aplikasi ini tidak dibuat, didukung, atau disetujui oleh mereka.</p><p>Sinopsis dan sebagian data berasal dari Wikipedia dan tetap berlisensi CC BY-SA 4.0. Sinopsisnya dipersingkat dan diterjemahkan.</p><p>Daftar kata Indonesia di Susun Kata dan Lima Huruf berasal dari Kateglo lewat Sastrawi, berlisensi CC BY-NC-SA 3.0, dan disaring untuk aplikasi ini.</p><p>Daftar kata Inggris disaring dari an-array-of-english-words (MIT) dan wordfreq (CC BY-SA 4.0).</p><p>Gaming Sanctuary GBA menjalankan game dengan mGBA, berlisensi Mozilla Public License 2.0. Kode sumbernya ada di mgba.io.</p><p>Gaming Sanctuary PS1 adalah aplikasi terpisah berlisensi GNU GPL 2.0 dan memakai PCSX ReARMed. Kode sumbernya ada di folder update.</p><p>Gaming Sanctuary DS adalah aplikasi terpisah berlisensi GNU GPL 3.0 dan memakai melonDS DS. Kode sumbernya ada di folder update.</p><p>Gaming Sanctuary PSP, N64, dan Dreamcast adalah aplikasi terpisah berlisensi GNU GPL 2.0 dan memakai PPSSPP, Mupen64Plus-Next, dan Flycast. Kode sumbernya ada di folder update.</p><p>Gaming Sanctuary GameCube Wii, 3DS, dan PS2 adalah aplikasi terpisah berlisensi GNU GPL dan memakai Dolphin, Azahar, serta ARMSX2. Kode sumbernya ada di folder update.</p><p>Huruf VT323 dipakai dengan SIL Open Font License 1.1.</p></div><div class="foot"><button class="btn p" data-a="x">Tutup</button></div>')}
function apv(){var v=H&&H.verNama?String(H.verNama()):'';return v.indexOf(APV)===0?v:APV}
var APV='6.9.9',UP=null,upT=0,mbt=function(n){return (n/1048576).toFixed(1).replace('.',',')+' MB'};
function upview(t,p,b){mode='up';var pr=p===undefined?'':'<div class="upp"><i style="width:'+Math.round(p*100)+'%"></i></div>',old=$('upx');if(old&&!b&&!old.dataset.b){old.innerHTML='<p>'+t+'</p>'+pr;return}
  open('<h3>Get Update</h3><div class="body"><p class="upv">Aplikasi '+apv()+', database '+ver(D.ver)+'</p><div id="upx"'+(b?' data-b="1"':'')+'><p>'+t+'</p>'+pr+'</div></div><div class="foot">'+(b||'')+'<button class="btn" data-a="x">Tutup</button></div>')}
// ---------- unduhan sinopsis
var SYD=-1,synJalan=false,synSaja=false,synTerus=function(n,t){return 'Mengunduh sinopsis '+(n?'<b>'+mbt(n)+(t>0?' dari '+mbt(t):'')+'</b>':'...')};
function synTawar(){mode='set';open('<h3>Unduh sinopsis</h3><div class="body prose"><p>Sinopsis sekarang diunduh terpisah supaya aplikasi dan update-nya jauh lebih kecil.</p><p>Cukup sekali, sekitar 5 MB. Setelah itu sinopsis bisa dibaca tanpa internet.</p><p>Kalau memilih Nanti, tombolnya ada di halaman setiap game dan di Get Update.</p></div><div class="foot"><button class="btn" data-a="x">Nanti</button><button class="btn p" data-sy="1">Unduh</button></div>')}
function synMulai(){var e=$('syn');SYD=mode==='d'&&e?+e.dataset.n:-1;if(synJalan){upview(synTerus());return}upcheck(true)}
function synSiap(err){synJalan=false;if(err){if(mode==='up')uperr('Update tidak terunduh: '+err+'.');else say('Update tidak terunduh: '+err+'.');return}synCek(function(){if(mode==='up'){var d=SYD;SYD=-1;close();if(d>=0)setTimeout(function(){detail(d)},260)}else{var e=$('syn');if(e)synBox(+e.dataset.n)}say('Sinopsis siap dibaca.')})}
function upcheck(z){synSaja=z===true;if(synJalan){upview(synTerus());return}UP=null;upview('Memeriksa update...');clearTimeout(upT);upT=setTimeout(function(){if(mode==='up'&&!UP)uperr('Google Drive tidak menjawab.')},45000);if(AUT===2)AUW=true;else if(!AUT)H.upList()}
function uperr(t){clearTimeout(upT);upview(esc(t),undefined,'<button class="btn" data-up="f">Buka folder</button><button class="btn p" data-up="1">Coba lagi</button>')}
// berkas besar dipotong: <nama>.apk.<potongan>-<jumlah>-<ukuran utuh>; dipakai hanya kalau semua potongannya ada
function gabung(L){var o=[],g={};L.forEach(function(x){var m=/^([\w.-]{3,60}\.apk)\.(\d{1,2})-(\d{1,2})-(\d{4,10})$/.exec(x[1]);if(!m){o.push(x);return}var k=m[1]+'|'+m[3]+'|'+m[4];(g[k]=g[k]||[])[+m[2]-1]=x[0]});Object.keys(g).forEach(function(k){var q=k.split('|'),n=+q[1],a=g[k],c=0;for(var i=0;i<n;i++)if(a[i])c++;if(n>0&&c===n&&a.length===n)o.push([a.join()+':'+q[2],q[0]])});return o}
function upUrai(L){L=gabung(L);var a=null,d=null,s2=null,k=null,p=null,pe={};L.forEach(function(x){var m=/^app-(\d{1,6})-([\d.]{1,12})\.apk$/.exec(x[1]);if(m&&(!a||+m[1]>a.c))a={id:x[0],c:+m[1],v:m[2]};if(x[1]==='sinopsis-'+SYV+'.gsyn')s2={id:x[0]};m=/^data-(\d{10})\.dbgame$/.exec(x[1]);if(m&&(!d||+m[1]>d.c))d={id:x[0],c:+m[1]};m=/^(player|ps1|ds|psp|n64|dc|gc|3ds|ps2|vita)-(\d{1,6})-([\d.]{1,12})\.apk$/.exec(x[1]);if(H.mainVer&&m&&(!H.mainBisa||H.mainBisa())){var es={player:'gba',ps1:'ps1',ds:'nds',psp:'psp',n64:'n64',dc:'dc',gc:'gc','3ds':'3ds',ps2:'ps2',vita:'vita'}[m[1]];if(!pe[es]||+m[2]>pe[es].c)pe[es]={id:x[0],c:+m[2],v:m[3],s:es}}m=/^kabar-(\d{10})\.gz$/.exec(x[1]);if(m&&(!k||+m[1]>k.c))k={id:x[0],c:+m[1]}});p=Object.keys(pe).filter(function(s){var pv=+H.mainVer(EMU[s].p)||0;return pe[s].c>pv&&(pv||upPl===s)}).map(function(s){return pe[s]});if(!p.length)p=null;return {a:a,d:d,s:s2,k:k,p:p}}
// aplikasi emulator: satu aplikasi per konsol, dipasang dan diperbarui dari sini
var EMU=window.EMU={gba:{p:'id.hamza.gsplayer',n:'GBA'},ps1:{p:'id.hamza.gsps1',n:'PS1'},nds:{p:'id.hamza.gsds',n:'DS'},psp:{p:'id.hamza.gspsp',n:'PSP'},n64:{p:'id.hamza.gsn64',n:'N64'},dc:{p:'id.hamza.gsdc',n:'Dreamcast'},gc:{p:'id.hamza.gsgc',n:'GameCube Wii'},'3ds':{p:'id.hamza.gs3ds',n:'3DS'},ps2:{p:'id.hamza.gsps2',n:'PS2'},ps3:{p:'id.hamza.gsps3',n:'PS3'},nsw:{p:'id.hamza.gsnsw',n:'Switch'},vita:{p:'id.hamza.gsvita',n:'PS Vita'}},emn=function(){return 'Gaming Sanctuary '+EMU[UP.p[0].s].n};
var upPl=false,upSet=function(){if(window.MK)MK.halaman()};function pasangPlayer(s){upPl=s;upcheck()}
// ---------- 3.0: periksa update diam-diam saat aplikasi dibuka, lalu tampilkan isinya (kabar-*.gz di folder yang sama)
// AUT 1 = menunggu daftar, 2 = menunggu kabar, 0 = tidak sedang memeriksa
var AUT=0,AUN=null,AUW=false;
function upDiam(){if(AUT||mode==='up'||synJalan)return;AUT=1;setTimeout(function(){if(AUT===1)AUT=0},60000);H.upList()}
function upDiamList(s){var L=null;AUT=0;try{L=JSON.parse(s)}catch(e){}if(!Array.isArray(L)||!L.length)return;var z=upUrai(L);if(z.a&&z.a.c<=H.verCode())z.a=null;if(z.d&&z.d.c<=D.ver)z.d=null;var ada=!!(z.a||z.d||z.p);document.documentElement.classList.toggle('adaup',ada);if(!ada)return;AUN=z;
  if(get('uptunda')===[z.a?z.a.c:0,z.d?z.d.c:0,today()].concat(z.p?z.p.map(function(q){return q.s+q.c}):[]).join())return;if(z.k){AUT=2;H.upGet(z.k.id,'d')}else upTanya(null)}
function upKabar(err){AUT=0;var k=null;if(!err)try{k=JSON.parse(H.picked());if(!k||k.fmt!=='gskabar1')k=null}catch(e){k=null}if(AUW){AUW=false;if(mode==='up'){H.upList();return}}upTanya(k)}
function upPoin(L,batas,ada){var o=[];(Array.isArray(L)?L:[]).filter(function(x){return x&&x.c>batas&&x.c<=ada}).sort(function(x,y){return y.c-x.c}).forEach(function(x){var n=x.n&&(x.n[LANG.c]||(LANG.id?x.n.id:x.n.en)||x.n.en||x.n.id);if(Array.isArray(n))n.forEach(function(t){if(typeof t==='string'&&o.indexOf(t)<0)o.push(t)})});return o.slice(0,12)}
function upTanya(k){var z=AUN,n=0,poin=function(L){return L.length?'<ul class="wl" translate="no">'+L.map(function(t){return '<li>'+esc(t)+'</li>'}).join('')+'</ul>':'<p class="wl">Perbaikan dan penyesuaian.</p>'};
  var t=setInterval(function(){if(++n>170){clearInterval(t);return}if($('boot')||fsOn||$('sh').classList.contains('open')||synJalan)return;clearInterval(t);mode='set';
    open('<h3>Ada update baru</h3><div class="body"><p class="upv">Terpasang: aplikasi '+APV+', database '+ver(D.ver)+'</p>'+(z.a?'<div class="sub">Aplikasi '+esc(z.a.v)+'</div>'+poin(upPoin(k&&k.app,H.verCode(),z.a.c)):'')+(z.d?'<div class="sub">Database '+ver(z.d.c)+'</div>'+poin(upPoin(k&&k.data,D.ver,z.d.c)):'')+(z.p?z.p.map(function(q){return '<div class="sub" translate="no">Gaming Sanctuary '+EMU[q.s].n+' '+esc(q.v)+'</div>'+poin(upPoin(k&&k[q.s],+H.mainVer(EMU[q.s].p)||0,q.c))}).join(''):'')+'<p class="wl mu">Koleksi Anda tetap ada setelah update.</p></div><div class="foot"><button class="btn" data-upl="1">Nanti</button><button class="btn p" data-up="1">Update sekarang</button></div>')},350)}
window.onUpList=function(s){if(AUT===1){if(mode!=='up'){upDiamList(s);return}AUT=0}clearTimeout(upT);if(mode!=='up')return;var L=null;try{L=JSON.parse(s)}catch(e){}if(!Array.isArray(L)){uperr('Tidak bisa memeriksa update. Periksa koneksi internet.');return}
  var z=upUrai(L),a=z.a,d=z.d,s2=z.s;
  if(synSaja){if(!s2){uperr('Berkas sinopsis tidak ditemukan di folder update.');return}UP={s:s2};upget('s');return}if(upPl){var ps=(z.p||[]).filter(function(q){return q.s===upPl});if(!ps.length){upPl=false;uperr('Aplikasi emulator tidak ditemukan di folder update.');return}upPl=false;UP={p:ps,saja:true};upget('p');return}if(synOn)s2=null;if(!a&&!d){uperr('Folder update sedang tidak bisa dibaca.');return}if(a&&a.c<=H.verCode())a=null;if(d&&d.c<=D.ver)d=null;UP={a:a,d:d,s:s2,p:z.p};if(z.p)upget('p');else if(d)upget('d');else if(a)upget('a');else if(s2)upget('s');else upview('Aplikasi dan database sudah versi terbaru.',undefined,' ')};
function upget(k){UP.k=k;if(k==='s'){synJalan=true;upview(synTerus(),0);H.upGet(UP.s.id,synIdb?'d':'s');return}upview(k==='d'?'Mengunduh database '+ver(UP.d.c)+'...':k==='p'?'Mengunduh '+emn()+'...':'Mengunduh aplikasi '+esc(UP.a.v)+'...',0);H.upGet(k==='p'?UP.p[0].id:UP[k].id,k==='p'?'p:'+EMU[UP.p[0].s].p:k)}
window.onUpProg=function(n,t){if(mode!=='up'||!UP)return;if(UP.k==='s'){upview(synTerus(n,t),t>0?n/t:0);return}upview((UP.k==='d'?'Mengunduh database ':UP.k==='p'?'Mengunduh '+emn()+' ':'Mengunduh aplikasi '+esc(UP.a.v)+' ')+'<b>'+mbt(n)+(t>0?' dari '+mbt(t):'')+'</b>',t>0?n/t:0)};
window.onUpDone=function(k,err){if(AUT===2){upKabar(err);return}if(!UP)return;if(UP.k==='s'){if(err||!synIdb)synSiap(err);else synSimpan(synSiap);return}if(err){if(mode==='up')uperr('Update tidak terunduh: '+err+'.');else say('Update tidak terunduh: '+err+'.');return}if(k==='d'){if(UP.a||UP.s)put('upn','1');onPicked(true);if(mode==='up'&&!UP.a&&!UP.s)close();return}if(UP.k==='p'){upview(emn()+' siap dipasang.',1);H.mainPasang(EMU[UP.p[0].s].p);return}upview('Aplikasi '+esc(UP.a.v)+' siap dipasang.',1);H.upInstall()};
window.onUpInst=function(s,m){var pl=!!(UP&&UP.k==='p');if(pl&&s==='jadi'){upSet();var nm=emn();UP.p.shift();if(UP.p.length)upget('p');else if(UP.saja){var q=mode==='up';if(q)close();say(nm+' terpasang. Pilih game untuk mulai bermain.')}else if(UP.d)upget('d');else if(UP.a)upget('a');else if(UP.s)upget('s');else upview('Aplikasi dan database sudah versi terbaru.',1,' ');return}if(pl&&s==='tanya'){upview('Ketuk Instal, Pasang, atau Update di layar Android. Setelah selesai, kembali ke sini.',1,'<button class="btn p" data-up="i">Pasang</button>');return}var v=UP&&UP.a?UP.a.v:'',b='<button class="btn p" data-up="i">Pasang</button>';if(s==='izin')upview('Android meminta izin satu kali. Nyalakan izin untuk Gaming Sanctuary, lalu kembali ke sini.',1,b);else if(s==='tolak')upview('Izin belum dinyalakan, jadi update belum terpasang.',1,b);else if(s==='tanya')upview('Ketuk Update atau Pasang di layar Android. Koleksi Anda tetap ada. Setelah selesai, buka lagi aplikasinya.',1,b);else if(s==='jadi')upview(''+(H.mac?'Update terpasang. Aplikasi dimuat ulang sebentar lagi.':'Update terpasang. Tutup lalu buka lagi aplikasinya.')+'',1,' ');else upview(esc(m||'Pemasangan gagal')+'.',1,b)};
window.goBack=function(){
  if(!$('pv').hidden){$('pv').hidden=true;return true}
  if(mode==='d'&&hist.length>1){hist.pop();detail(hist.pop());return true}
  if(close())return true;
  if(fsOn){sn++;return fsClose()}
  if(tab==='find'&&active()&&S.q&&filt()){clearF();run();return true}
  if(tab==='rank'&&filt(P)){clearF(P);ranks();return true}
  if(tab!=='home'){reset();$('q').value='';go('home');return true}return false};
// =====================================================================
// GAMING SANCTUARY 2.0: profil, pencapaian, arcade, efek, cadangan
// =====================================================================
var jget=function(k,d){try{var v=JSON.parse(get(k)||'null');return v&&typeof v==='object'?v:d}catch(e){return d}};
var GX=jget('gs',{}),RT=jget('rt',{}),NT=jget('nt',{});GX.n=GX.n||{};GX.b=GX.b||{};GX.ach=GX.ach||{};GX.xp=+GX.xp||0;
var gsave=function(){put('gs',JSON.stringify(GX))},cntr=function(k,v){GX.n[k]=(GX.n[k]||0)+(v||1);gsave()};
heal([[RT,'rt'],[NT,'nt']]);
var on=function(k,def){var v=get(k);return v?v==='on':!!def};
var KI=null;function kidx(){if(!KI){KI={};for(var i=0;i<N;i++)KI[fk(i)]=i}return KI}
var today=function(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)};
function rng(seed){var a=seed>>>0;return function(){a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
var pickr=function(r,L){return L[Math.floor(r()*L.length)]};
// ---------- suara chip, dibuat langsung tanpa berkas audio
var CUR=null;AUD.cfg.sfx=function(){return on('sfx',1)};AUD.cfg.mus=function(){return on('mus',1)};
function sfx(n){AUD.play(n,CUR)}
var loud=function(){return on('sfx',1)||on('mus',1)},mub=function(){return '<button class="ico mub" data-mu="1" aria-label="'+(loud()?'Matikan suara':'Nyalakan suara')+'">'+ico(loud()?'spk':'mute')+'</button>'};
function mute(){if(loud()){put('sndp',(on('sfx',1)?1:0)+','+(on('mus',1)?1:0));put('sfx','off');put('mus','off');AUD.stop()}else{var p=(get('sndp')||'1,1').split(',');if(p[0]!=='1'&&p[1]!=='1')p=['1','1'];put('sfx',p[0]==='1'?'on':'off');put('mus',p[1]==='1'?'on':'off');sfx('coin');if(CUR)AUD.music(CUR)}
  [].forEach.call(document.querySelectorAll('.mub'),function(b){b.outerHTML=mub()})}
// ---------- hujan piksel
function rain(n){if(calm)return;var c=document.createElement('canvas'),x=c.getContext('2d'),W=c.width=innerWidth,Hh=c.height=innerHeight,cs=getComputedStyle(document.documentElement),P=[],C=[cs.getPropertyValue('--acc').trim(),cs.getPropertyValue('--lcd').trim(),cs.getPropertyValue('--ink').trim()],t0=0;c.className='rain';document.body.appendChild(c);
  for(var i=0;i<(n||90);i++)P.push([W/2+(Math.random()-.5)*W*.5,Hh*.38,(Math.random()-.5)*11,-Math.random()*13-3,4+Math.random()*7,C[i%3]]);
  (function f(t){t0=t0||t;x.clearRect(0,0,W,Hh);P.forEach(function(p){p[0]+=p[2];p[1]+=p[3];p[3]+=.42;p[2]*=.99;x.fillStyle=p[5];x.fillRect(p[0]|0,p[1]|0,p[4],p[4])});if(t-t0<2200)requestAnimationFrame(f);else c.remove()})(performance.now())}
// ---------- pemberitahuan pencapaian
var TQ=[],tbusy=false;function toast(a,b,ic){TQ.push([a,b,ic]);if(!tbusy)tnext()}
function tnext(){var q=TQ.shift(),e=$('ts');if(!q){tbusy=false;e.className='';return}tbusy=true;e.innerHTML='<span class="ti">'+ico(q[2]||'cup')+'</span><span><b>'+esc(q[0])+'</b>'+esc(q[1])+'</span>';e.className='in';sfx('coin');buzz();setTimeout(function(){e.className='';setTimeout(tnext,260)},2600)}
// ---------- profil: XP, level, gelar
var RANKS=[[1,'Pengunjung'],[3,'Penjelajah'],[5,'Kolektor'],[8,'Petarung Arcade'],[12,'Veteran Konsol'],[16,'Pemburu Harta'],[20,'Penjaga Kuil'],[27,'Legenda'],[35,'Dewa Sanctuary']];
function stats(){var K=kidx(),s={fav:cnt(FV),st:[0,0,0,0,0],rated:cnt(RT),notes:cnt(NT),con:{},fam:{},gen:{},dec:{},ser:{},play:[],q:GX.n.q||0,roll:GX.n.roll||0,day:(GX.day||{}).s||0};
  Object.keys(ST).forEach(function(k){var v=ST[k],i=K[k];s.st[v]=(s.st[v]||0)+1;if(i===undefined||v===4)return;s.play.push(i);var c=D.con[i],f=fam(c),y=D.d[i].slice(0,3);s.con[c]=(s.con[c]||0)+1;s.fam[f]=(s.fam[f]||0)+1;if(y)s.dec[y+'0']=(s.dec[y+'0']||0)+1;GT[D.g[i]].forEach(function(g){if(g)s.gen[g]=(s.gen[g]||0)+1});if(D.sL[D.s[i]])s.ser[D.s[i]]=(s.ser[D.s[i]]||0)+1});
  s.xp=GX.xp+s.fav*2+s.st[4]*2+s.st[3]*5+s.st[1]*15+s.st[2]*50+s.rated*5+s.notes*5;s.lv=1;while(s.xp>=30*s.lv*(s.lv+1))s.lv++;s.lo=30*(s.lv-1)*s.lv;s.hi=30*s.lv*(s.lv+1);
  s.rank=RANKS.filter(function(r){return s.lv>=r[0]}).pop()[1];return s}
var AH=[['first','Langkah Pertama','Tandai satu game dengan status apa pun',function(s){return s.st[1]+s.st[2]+s.st[3]+s.st[4]>=1}],
['t1','Kredit Penutup','Tamatkan 1 game',function(s){return s.st[2]>=1}],['t10','Pemburu Tamat','Tamatkan 10 game',function(s){return s.st[2]>=10}],['t50','Mesin Tamat','Tamatkan 50 game',function(s){return s.st[2]>=50}],['t100','Tak Terbendung','Tamatkan 100 game',function(s){return s.st[2]>=100}],
['p25','Jam Terbang','25 game pernah dimainkan atau tamat',function(s){return s.st[1]+s.st[2]>=25}],['p100','Hidup untuk Bermain','100 game pernah dimainkan atau tamat',function(s){return s.st[1]+s.st[2]>=100}],
['w10','Daftar Panjang','10 game di Ingin main',function(s){return s.st[4]>=10}],['n5','Banyak Meja','5 game sedang dimainkan sekaligus',function(s){return s.st[3]>=5}],
['f10','Punya Selera','10 game favorit',function(s){return s.fav>=10}],['c5','Lintas Mesin','Bermain di 5 konsol berbeda',function(s){return cnt(s.con)>=5}],['c12','Museum Berjalan','Bermain di 12 konsol berbeda',function(s){return cnt(s.con)>=12}],
['fam3','Pembawa Damai','Bermain di PlayStation, Nintendo, dan Xbox',function(s){return s.fam.PS&&s.fam.NI&&s.fam.XB}],['g10','Pemakan Segala','Bermain di 10 genre berbeda',function(s){return cnt(s.gen)>=10}],['d4','Penjelajah Waktu','Bermain game dari 4 dekade',function(s){return cnt(s.dec)>=4}],
['s5','Setia pada Series','5 game dari satu series',function(s){return Object.keys(s.ser).some(function(k){return s.ser[k]>=5})}],['r10','Kritikus','Beri nilai 10 game',function(s){return s.rated>=10}],['nt5','Penulis Catatan','Tulis catatan di 5 game',function(s){return s.notes>=5}],
['q1','Koin Pertama','Jawab 1 soal dengan benar di Arcade',function(s){return s.q>=1}],['q100','Ensiklopedia','Jawab 100 soal dengan benar',function(s){return s.q>=100}],['day3','Rutin','Tantangan harian 3 hari berturut-turut',function(s){return s.day>=3}],['day7','Seminggu Penuh','Tantangan harian 7 hari berturut-turut',function(s){return s.day>=7}],
['perf','Sempurna','Jawab benar semua soal tantangan harian',function(){return GX.n.perf>0}],['duel10','Mata Juri','10 kali benar beruntun di Duel Nilai',function(){return (GX.b.duel||0)>=10}],['mem','Ingatan Gajah','Selesaikan Pasangan Kartu dalam 12 langkah atau kurang',function(){return GX.b.mem&&GX.b.mem<=12}],
['roll50','Serahkan pada Takdir','Tekan Acak 50 kali',function(s){return s.roll>=50}],['shake','Gempa Bumi','Pakai goyangan HP untuk mengacak',function(){return GX.n.shake>0}],['cmp','Adu Banteng','Bandingkan dua game',function(){return GX.n.cmp>0}],['bak','Titik Simpan','Simpan cadangan koleksi',function(){return GX.n.bak>0}],['bw1','Menang Perdana','Kalahkan komputer di board game',function(){return GX.n.bw>0}],['bw25','Raja Papan','Kalahkan komputer 25 kali',function(){return GX.n.bw>=25}],['mate','Skakmat','Kalahkan komputer di Catur',function(){return GX.n.w_cat>0}],['line','Tukang Susun','Hapus 40 baris dalam satu permainan Susun Balok',function(){return GX.n.lines>=40}],['anak','Anakonda','Capai panjang 40 di Ular',function(){return GX.n.snake>=40}],['t2k','Dua Ribu Empat Puluh Delapan','Buat kotak 2048',function(){return GX.n.t2048>0}],['cong','Jago Kampung','Menang di Congklak, Ludo, dan Ular Tangga',function(){return GX.n.w_cgk>0&&GX.n.w_lud>0&&GX.n.w_ult>0}],['ph1','Tuan Rumah','Selesaikan 5 permainan di Main bareng',function(){return GX.n.ph>=5}],['pha','Pesta Besar','Coba semua 16 permainan Main bareng',function(){return Object.keys(GX.n).filter(function(k){return k.slice(0,2)==='h_'}).length>=16}],['kar','Raja Kartu','Menang di 4 permainan kartu berbeda',function(){return ['wrn','ckl','gpl','cps','fst','kst','sol','fcl'].filter(function(k){return GX.n['w_'+k]>0}).length>=4}],['jrgn','Juragan Besar','Menang di Juragan Nusantara',function(){return GX.n.w_jrg>0}],['kata','Ahli Kata','Menang di Susun Kata',function(){return GX.n.w_kta2>0}],['tk10','Otak Encer','Selesaikan 10 teka-teki',function(){return GX.n.tk>=10}],['tkv','Serba Bisa','Selesaikan 6 jenis teka-teki berbeda',function(){return (window.TEKA||[]).filter(function(k){return GX.n['w_'+k]>0}).length>=6}],['strk','Tiga Kali Strike','Buat 3 strike di Boling',function(){return GX.n.strike>=3}],['hio','Sekali Pukul','Masukkan bola golf dengan satu pukulan',function(){return GX.n.k_hio>0}],['maze3','Penakluk Labirin','Sampai di labirin ke-3',function(){return GX.n.k_maze>=3}],['v26','Pencoba Baru','Coba semua game ketangkasan dan teka-teki',function(){var L=(window.AKSI||[]).concat(window.TEKA||[]);return L.length>0&&L.every(function(k){return GX.n['k_'+k]>0})}],['all','Penghuni Arcade','Coba semua 16 permainan jadul dan board game',function(){return Object.keys(GX.n).filter(function(k){return k.slice(0,2)==='p_'}).length>=16}],['kon','???','Rahasia. Petunjuk: 30 nyawa',function(){return GX.n.kon>0}]];
var ckT=0;function check(){clearTimeout(ckT);ckT=setTimeout(function(){var s=stats(),nw=AH.filter(function(a){return !GX.ach[a[0]]&&a[3](s)});nw.forEach(function(a){GX.ach[a[0]]=today()});
    if(nw.length>3)toast(nw.length+' pencapaian terbuka','Lihat di profil');else nw.forEach(function(a){toast(a[0]==='kon'?'Kode Rahasia':a[1],a[0]==='kon'?'Tema Virtual Boy terbuka':a[2])});
    if(GX.lv&&s.lv>GX.lv){toast('Naik ke level '+s.lv,s.rank,'star');sfx('up');rain(120)}
    if(nw.length||GX.lv!==s.lv){GX.lv=s.lv;gsave()}lvchip(s)},350)}
function lvchip(s){var e=$('lvc');if(!e)return;s=s||stats();e.innerHTML='<b>'+s.lv+'</b><i><u style="width:'+Math.round((s.xp-s.lo)/(s.hi-s.lo)*100)+'%"></u></i>'}
function gain(x){GX.xp+=x;gsave();check()}
function streak(){var d=GX.day;if(!d)return 0;var y=new Date(d.d+'T12:00:00');return (new Date(today()+'T12:00:00')-y)/864e5<1.5?d.s:0}
var GS=window.GS={$:$,fs:function(t,h,x){fs(t,h,x)},later:function(f,ms){return later(f,ms)},sfx:sfx,buzz:buzz,duck:function(v){AUD.duck(v)},gain:gain,cntr:cntr,check:check,rain:rain,get:get,put:put,ico:ico,fmt:fmt,diff:function(){return diff()},GX:GX,gsave:gsave,calm:calm,
  finish:function(a,b,c,d,e){finish(a,b,c,d,e)},result:function(a,b,c,d,e,f){result(a,b,c,d,e,f)},close:close,sheet:function(h){mode='set';open(h)},max:function(k,v){if(v>(GX.n[k]||0)){GX.n[k]=v;gsave();check()}},stop:null,pause:null,esc:esc,say:function(s){say(s)},start:function(m){start2(m)},pool:function(d){return pool(d)},cover:function(i){return cover(i)},title:function(i){return D.t[i]},year:function(i){return D.d[i].slice(0,4)},hasArt:function(i){return !!bcode(i)},ask:function(a,b,c,d,e){ask(a,b,c,d,e)}};
window.GSX={get:get,put:put,esc:esc,ico:ico,buzz:buzz,say:say,cover:function(i){return cover(i)},fk:function(i){return fk(i)},kidx:function(){return kidx()},today:function(){return today()},sheet:function(h){mode='set';open(h)},tutup:function(){close()},fs:function(t,h,r,f){fs(t,h,r);GS.stop=f},pasangPlayer:function(s){pasangPlayer(s)},boxScan:function(e){bscan(e)}};
// ---------- halaman penuh
var fsOn=false,fsT=[],fsEnd=null;
function fs(t,h,right){fsStop();var e=$('fs');e.innerHTML='<div class="fh"><button class="ico" data-fx="1" aria-label="Kembali">'+ico('back')+'</button><h1>'+esc(t)+'</h1><span class="fr" id="fr">'+(right||'')+'</span>'+(CUR?mub():'')+'</div><div class="fb" id="fb">'+h+'</div>';e.hidden=false;fsOn=true;e.classList.remove('in');void e.offsetWidth;e.classList.add('in')}
function fsStop(){if(GS.stop){var q=GS.stop;GS.stop=null;q()}GS.pause=null;fsT.forEach(clearTimeout);fsT=[]}
var later=function(f,ms){var t=setTimeout(f,ms);fsT.push(t);return t};
function fsClose(){if(!fsOn)return false;fsStop();CUR=null;AUD.stop();fsOn=false;$('fs').hidden=true;$('fs').innerHTML='';if(tab==='home')hx();if(tab==='arc')arcade();return true}
var bar=function(n,v,m,t){return '<div class="br"><span>'+esc(n)+'</span><i><u style="width:'+Math.max(3,Math.round(v/m*100))+'%"></u></i><b>'+(t||fmt(v))+'</b></div>'};
function profile(){var s=stats(),top=function(o,n){return Object.keys(o).sort(function(a,b){return o[b]-o[a]}).slice(0,n)},a=cnt(GX.ach),R=Object.keys(RT),av=R.length?R.reduce(function(x,k){return x+RT[k]},0)/R.length:0;
  var sec=function(t,o,nm,n){var K=top(o,n||6);return K.length?'<h2>'+t+'</h2><div class="pn1">'+K.map(function(k){return bar(nm(k),o[k],o[K[0]])}).join('')+'</div>':''};
  var ser=top(s.ser,6).map(function(k){var all={},pl={};ss[k].forEach(function(i){all[titles()[i]]=1});s.play.forEach(function(i){if(String(D.s[i])===String(k))pl[titles()[i]]=1});return [k,cnt(pl),cnt(all)]});
  fs('Profil','<div class="lvb"><div class="lvn">'+s.lv+'</div><div><b>'+s.rank+'</b><span>'+fmt(s.xp)+' XP, '+fmt(s.hi-s.xp)+' lagi ke level '+(s.lv+1)+'</span><i><u style="width:'+Math.round((s.xp-s.lo)/(s.hi-s.lo)*100)+'%"></u></i></div></div>'+
   '<div class="nums">'+[[s.st[2],'Tamat'],[s.st[1],'Pernah main'],[s.st[3],'Sedang main'],[s.st[4],'Ingin main'],[s.fav,'Favorit'],[av?av.toFixed(1).replace('.',','):'0','Rata-rata nilai saya']].map(function(x){return '<div><b>'+(typeof x[0]==='number'?fmt(x[0]):x[0])+'</b>'+x[1]+'</div>'}).join('')+'</div>'+
   '<h2>Pencapaian <span class="hn">'+a+' dari '+AH.length+'</span></h2><div class="ah">'+AH.map(function(x){var o=GX.ach[x[0]],k=x[0]==='kon'&&o;return '<div class="'+(o?'on':'')+'"><span class="ti">'+ico(o?'cup':'lock')+'</span><span><b>'+(k?'Kode Rahasia':x[1])+'</b>'+(k?'Tema Virtual Boy terbuka':x[2])+'</span></div>'}).join('')+'</div>'+
   (s.play.length?sec('Konsol yang paling sering',s.con,function(k){return D.cons[k]})+sec('Genre favorit',s.gen,function(k){return k})+sec('Dekade',s.dec,function(k){return k+'-an'},8)+
    (ser.length?'<h2>Kemajuan series</h2><div class="pn1">'+ser.map(function(x){return '<button class="sp" data-sr="'+x[0]+'">'+bar(D.sL[x[0]],x[1],x[2],x[1]+'/'+x[2])+'</button>'}).join('')+'</div>':''):'<p class="hint">Tandai game yang pernah Anda mainkan untuk melihat statistik konsol, genre, dan series.</p>'))}
// ---------- rak pajangan
function shelfView(){var s=stats(),K=kidx(),L=s.play.slice().sort(function(a,b){return stOf(b)===2?1:stOf(a)===2?-1:0});Object.keys(FV).forEach(function(k){var i=K[k];if(i!==undefined&&L.indexOf(i)<0)L.push(i)});L=L.slice(0,120);var h='';
  var nc=innerWidth>=1000?7:innerWidth>=600?5:3;for(var i=0;i<L.length;i+=nc)h+='<div class="rkr" style="--n:'+nc+'"><i class="lamp"></i>'+L.slice(i,i+nc).map(function(j){return '<button data-i="'+j+'">'+cover(j)+(stOf(j)===2?'<span class="tro">'+ico('cup')+'</span>':'')+'</button>'}).join('')+'<i class="plank"></i></div>';
  fs('Rak pajangan',L.length?'<div class="rkw">'+h+'</div><p class="hint">Game tamat dipajang paling depan dengan piala.</p>':'<div class="empty"><strong>Rak masih kosong</strong>Tandai game sebagai Pernah main, Tamat, atau Favorit untuk memajangnya di sini.</div>')}
var rkW=innerWidth;window.addEventListener('resize',function(){var o=rkW;rkW=innerWidth;if(fsOn&&$('fs').querySelector('.rkw')&&(o>=600)!==(rkW>=600))shelfView()});
// ---------- soal arcade
var PL=null;function pool(d){if(!PL){PL=ranked('all').map(function(x){var r=rk(x.i);return [x.i,(r.length-5)/2+(r[1]?4:0)+x.c.length+r[0]/200]}).sort(function(a,b){return b[1]-a[1]}).map(function(x){return x[0]})}return PL.slice(0,d===0?350:d===2?4500:1500)}
var diff=function(){return +(get('dif')||1)};
var sameT=function(a,b){return titles()[a]===titles()[b]||yOf(a)>=0&&yOf(a)===yOf(b)};
function others(i,L,r,n){var o=[],g=D.g[i],z=0,near=[];while(near.length<40&&z++<400){var j=pickr(r,L);if(near.indexOf(j)<0&&!sameT(i,j))near.push(j)}near.sort(function(a,b){return (GM[D.g[b]]===GM[g])-(GM[D.g[a]]===GM[g])});near.forEach(function(j){if(o.length<n&&!o.some(function(k){return sameT(j,k)}))o.push(j)});return o}
var mixr=function(a,r){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a};
function mask(t,i){var W=(D.t[i]+' '+(D.sL[D.s[i]]||'')).split(/[^A-Za-z0-9À-ÿ]+/).filter(function(w){return w.length>2&&!/^(the|and|for|game|dari|dan)$/i.test(w)});W.forEach(function(w){t=t.replace(new RegExp('\\b'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+"(?:'s)?\\b",'gi'),'▇▇▇')});return t.replace(/(▇▇▇[\s:,\-–']*){2,}/g,'▇▇▇ ')}
function ask(ty,i,L,r,cb){var ot,o;
  if(ty==='year'){var y=+D.d[i].slice(0,4),Y=[y],z=0;while(Y.length<4&&z++<99){var k=y+Math.floor(r()*13)-6;if(Y.indexOf(k)<0&&k<=YB&&k>1975)Y.push(k)}cb({q:'Tahun berapa game ini rilis di '+D.cons[D.con[i]]+'?',m:'<div class="qg">'+cover(i)+'<b>'+esc(D.t[i])+'</b></div>',o:mixr(Y,r).map(function(k){return [String(k),k===y]})});return}
  if(ty==='dev'){var d=D.vL[D.v[i]].split('; ')[0],V=[d],q=0;while(V.length<4&&q++<200){var e=D.vL[D.v[pickr(r,L)]].split('; ')[0];if(e&&V.indexOf(e)<0&&D.vL[D.v[i]].indexOf(e)<0)V.push(e)}if(!d){ask('year',i,L,r,cb);return}cb({q:'Siapa yang membuat game ini?',m:'<div class="qg">'+cover(i)+'<b>'+esc(D.t[i])+'</b></div>',o:mixr(V,r).map(function(k){return [k,k===d]})});return}
  o=mixr([i].concat(others(i,L,r,3)),r).map(function(j){return [D.t[j],j===i]});
  if(ty==='syn'){syn(i,function(a){if(!a){ask('year',i,L,r,cb);return}cb({q:'Game apa ini?',m:'<div class="qs">'+esc(mask(LANG.id&&a[1]||a[2]||a[1],i))+'</div>',o:o})});return}
  var c=bcode(i),done=false,fail=function(){if(done)return;done=true;ask('syn',i,L,r,cb)};if(!c||get('box')==='off'){fail();return}setTimeout(fail,9000);
  bget(c,false,function(p){if(done)return;if(!p||p==='tunda'||p==='lagi'){fail();return}var im=new Image();im.onload=function(){if(done)return;done=true;var zm=r()<.5,ox=Math.round(20+r()*60),oy=Math.round(30+r()*50);cb({q:'Tebak box art ini',m:'<div class="qi"><img alt="" src="'+esc(p)+'" class="'+(zm?'zm':'bl')+'" style="transform-origin:'+ox+'% '+oy+'%"></div>',o:o,art:1})};im.onerror=fail;im.src=p})}
var MODE={day:['Tantangan harian',['art','syn','year','dev','syn'],0],art:['Tebak Box Art',['art'],3],syn:['Tebak Sinopsis',['syn'],3],mix:['Kuis Sejarah',['year','dev'],3]};
function quiz(m){var M=MODE[m],day=m==='day',r=day?rng(hash('gs'+today())):Math.random,L=day?pool(1).slice(0,900):pool(diff()),n=0,sc=0,ok=0,life=M[2],used={},T=15000;
  if(day&&GX.day&&GX.day.d===today()){result('Tantangan harian','Tantangan hari ini sudah selesai',GX.day.b+' dari 5 benar','Kembali besok untuk soal baru. Rangkaian saat ini: '+GX.day.s+' hari.',null,'day');return}
  fs(M[0],'','');
  var head=function(){$('fr').innerHTML=day?(n+1)+' / 5':'<span class="lf">'+[1,2,3].map(function(k){return '<svg class="i'+(k<=life?' f':'')+'"><use href="#i-fav"/></svg>'}).join('')+'</span>'};
  function next(){if(day?n>=5:life<=0){end();return}head();$('fb').innerHTML='<div class="qw">Menyiapkan soal</div>';var i,z=0;do{i=pickr(r,L)}while((used[i]||!D.d[i])&&z++<50);used[i]=1;var ty=M[1][n%M[1].length],my=++sn;
    ask(ty,i,L,r,function(Q){if(!fsOn||my!==sn)return;var t0=performance.now(),lock=false;
      $('fb').innerHTML='<div class="qt"><u style="animation-duration:'+T+'ms"></u></div><p class="qh">'+Q.q+'</p>'+Q.m+'<div class="qo">'+Q.o.map(function(x,k){return '<button data-q="'+k+'">'+esc(x[0])+'</button>'}).join('')+'</div><div id="qn"></div>';
      var fin=function(k){if(lock)return;lock=true;fsStop();var g=k>=0&&Q.o[k][1],ms=performance.now()-t0;$('fb').classList.add('fin');[].forEach.call($('fb').querySelectorAll('.qo button'),function(b,j){b.className=Q.o[j][1]?'ok':j===k?'no':'dim'});
        if(g){ok++;var p=10+Math.round(Math.max(0,1-ms/T)*10);sc+=p;GX.n.q=(GX.n.q||0)+1;gain(3);sfx('ok')}else{life--;sfx('no');buzz()}head();n++;
        $('qn').innerHTML='<div class="qa"><b>'+(g?'Benar':k<0?'Waktu habis':'Kurang tepat')+'</b><button class="lk" data-i="'+i+'">'+esc(D.t[i])+'</button></div><button class="btn p" data-qn="1">'+((day?n>=5:life<=0)?'Lihat hasil':'Soal berikutnya')+'</button>';$('qn').scrollIntoView({block:'end'})};
      qz={ans:fin,next:function(){$('fb').classList.remove('fin');next()}};later(function(){fin(-1)},T)})}
  function end(){if(day){var y=new Date();y.setDate(y.getDate()-1);var ys=y.getFullYear()+'-'+('0'+(y.getMonth()+1)).slice(-2)+'-'+('0'+y.getDate()).slice(-2);GX.day={d:today(),s:GX.day&&GX.day.d===ys?GX.day.s+1:1,b:ok};if(ok===5)GX.n.perf=(GX.n.perf||0)+1;gain(20+ok*4);if(ok>=4)rain(110);
      result(M[0],ok===5?'Sempurna':ok>=3?'Kerja bagus':ok?'Lumayan':'Belum beruntung',ok+' dari 5 benar','Rangkaian: '+GX.day.s+' hari. Bonus '+(20+ok*4)+' XP.',null,'day');return}
    finish(m,M[0],sc,ok+' jawaban benar')}
  next()}
var sn=0,qz=null;
function finish(m,t,sc,sub,low){var o=GX.b[m]||0,rec=low?(!o||sc<o):sc>o;if(rec&&sc){GX.b[m]=sc;gsave();rain(110);sfx('up')}check();result(t,rec&&sc?'Rekor baru':'Permainan selesai',low?sc+' langkah':fmt(sc)+(m==='duel'||m==='first'?' beruntun':m==='sim'?' ronde':' poin'),sub+(o?'. Rekor sebelumnya: '+fmt(o):''),m,m)}
function result(t,a,b,c,again,m){sn++;fs(t,'<div class="rs"><div class="lcd"><small>'+esc(a)+'</small><strong>'+esc(b)+'</strong></div><p>'+esc(c)+'</p>'+(again?'<button class="btn p" data-ar="'+again+'">Main lagi</button>':'')+(H&&H.share?'<button class="btn" data-sh="'+esc(t+': '+b)+'">Bagikan hasil</button>':'')+'<button class="btn" data-fx="1">Kembali</button></div>')}
// ---------- duel: nilai lebih tinggi / rilis lebih dulu
function duel(m){var fst=m==='first',L=pool(diff()),n=0;fs(fst?'Duluan Mana':'Duel Nilai','');
  function next(){var a,b,z=0,v=function(i){return fst?+(D.d[i]+'-06-15').slice(0,10).replace(/-/g,''):rk(i)[0]};do{a=pickr(Math.random,L);b=pickr(Math.random,L)}while((sameT(a,b)||!D.d[a]||!D.d[b]||(fst?Math.abs(+D.d[a].slice(0,4)-+D.d[b].slice(0,4))<(diff()===2?1:2):Math.abs(v(a)-v(b))<(diff()===2?12:25)))&&z++<300);$('fr').textContent=n+' beruntun';
    $('fb').innerHTML='<p class="qh">'+(fst?'Mana yang rilis lebih dulu?':'Mana yang nilai gabungannya lebih tinggi?')+'</p><div class="du">'+[a,b].map(function(i,k){return '<button data-q="'+k+'">'+cover(i)+'<b>'+esc(D.t[i])+'</b><span class="m">'+esc(D.cons[D.con[i]])+'</span><strong></strong></button>'}).join('<i>VS</i>')+'</div><div id="qn"></div>';
    qz={ans:function(k){if(qz.lk)return;qz.lk=1;var w=fst?(v(a)<v(b)?0:1):(v(a)>v(b)?0:1),g=k===w;[].forEach.call($('fb').querySelectorAll('.du button'),function(e,j){var i=j?b:a;e.classList.add(j===w?'ok':'no');e.querySelector('strong').textContent=fst?date(D.d[i]):dec(rk(i)[0])});
      if(g){n++;GX.n.q=(GX.n.q||0)+1;gain(2);sfx('ok');$('fr').textContent=n+' beruntun';later(next,1300)}else{sfx('no');buzz();later(function(){finish(m,fst?'Duluan Mana':'Duel Nilai',n,'Jawaban yang benar: '+D.t[w?b:a])},1700)}}}}
  next()}
// ---------- susun linimasa
function order(){var L=pool(diff()),n=0,sc=0,R=5;fs('Susun Linimasa','');
  function next(){if(n>=R){finish('ord','Susun Linimasa',sc,sc/10+' urutan tepat');return}n++;$('fr').textContent=n+' / '+R;var G=[],z=0;while(G.length<4&&z++<500){var i=pickr(Math.random,L),y=D.d[i].slice(0,4);if(y&&!G.some(function(j){return D.d[j].slice(0,4)===y||sameT(i,j)}))G.push(i)}var S1=[];
    $('fb').innerHTML='<p class="qh">Ketuk dari yang paling lama ke yang paling baru</p><div class="od">'+G.map(function(i,k){return '<button data-q="'+k+'"><em></em>'+cover(i)+'<span><b>'+esc(D.t[i])+'</b><span class="m">'+esc(D.cons[D.con[i]])+'</span></span></button>'}).join('')+'</div><div id="qn"></div>';
    qz={ans:function(k){if(qz.lk)return;var B=$('fb').querySelectorAll('.od button'),p=S1.indexOf(k);if(p>=0)S1.splice(p,1);else S1.push(k);sfx('flip');[].forEach.call(B,function(b,j){b.firstChild.textContent=S1.indexOf(j)>=0?S1.indexOf(j)+1:''});if(S1.length<4)return;qz.lk=1;
      var T=S1.slice().sort(function(a,b){return D.d[G[a]]<D.d[G[b]]?-1:1}),g=0;T.forEach(function(x,j){var o=S1[j]===x;if(o)g++;B[S1[j]].classList.add(o?'ok':'no')});[].forEach.call(B,function(b,j){b.querySelector('.m').textContent=date(D.d[G[j]])});sc+=g*10;GX.n.q=(GX.n.q||0)+(g===4?1:0);gain(g);sfx(g===4?'ok':'no');$('qn').innerHTML='<div class="qa"><b>'+g+' dari 4 tepat</b></div><button class="btn p" data-qn="1">Lanjut</button>'},next:next}}
  next()}
// ---------- pasangan kartu
function memory(){var L=pool(0).filter(function(i){return bcode(i)}),G=shuffle(L).slice(0,6),C=shuffle(G.concat(G)),up=[],done=0,mv=0;fs('Pasangan Kartu','<p class="qh">Temukan 6 pasang sampul yang sama</p><div class="mm">'+C.map(function(i,k){return '<button data-q="'+k+'"><span class="bk">'+ico('home')+'</span><span class="ft">'+cover(i)+'</span></button>'}).join('')+'</div>','0 langkah');
  qz={ans:function(k){var B=$('fb').querySelectorAll('.mm button');if(up.length>1||B[k].className)return;B[k].className='up';sfx('flip');up.push(k);if(up.length<2)return;mv++;$('fr').textContent=mv+' langkah';var a=up[0],b=up[1];if(C[a]===C[b]){B[a].className=B[b].className='up ok';up=[];done++;sfx('ok');if(done===6){gain(15);later(function(){finish('mem','Pasangan Kartu',mv,'Bonus 15 XP',true)},900)}}else later(function(){B[a].className=B[b].className='';up=[]},850)}}}
var KU=1,AR=[['art','Tebak Box Art','Sampul buram atau diperbesar perlahan terlihat. Tebak secepatnya.','img'],['syn','Tebak Sinopsis','Baca ceritanya dengan judul disensor.','book'],['mix','Kuis Sejarah','Tahun rilis dan pembuat game.','clock'],['duel','Duel Nilai','Pilih game yang nilainya lebih tinggi. Salah sekali, selesai.','sword'],['first','Duluan Mana','Pilih game yang rilis lebih dulu.','flag2'],['ord','Susun Linimasa','Urutkan empat game dari yang paling lama.','rank'],['mem','Pasangan Kartu','Buka kartu dan cari sampul kembar.','cards']];
function start(m){cntr('arc');if(window.ARC&&ARC[m]){ARC[m].go();return}if(m==='duel'||m==='first')duel(m);else if(m==='ord')order();else if(m==='mem')memory();else quiz(m)}
function arcade(){if(!get('sn')){put('sn','1');if(loud())say('Suara dan musik menyala. Matikan lewat ikon speaker.')}var d=GX.day&&GX.day.d===today(),s=stats();
  $('p-arc').innerHTML='<div class="top"><h1>Arcade</h1>'+mub()+'<button class="lvc" data-pf="1" id="lva" aria-label="Profil"><b>'+s.lv+'</b><i><u style="width:'+Math.round((s.xp-s.lo)/(s.hi-s.lo)*100)+'%"></u></i></button></div><button class="dayc" data-ar="day"><span><b>Tantangan harian</b>'+(d?'Selesai, '+GX.day.b+' dari 5 benar. Kembali besok.':'5 soal baru setiap hari')+'</span><span class="dn"><strong>'+(GX.day&&(d||GX.day.s)?streak():0)+'</strong>hari beruntun</span></button>'+
  '<h2>Tingkat kesulitan</h2><div class="seg dfs">'+['Mudah','Normal','Sulit'].map(function(x,k){return '<button data-df="'+k+'" class="'+(diff()===k?'on':'')+'">'+x+'</button>'}).join('')+'</div>'+(window.ARCL?ARCL():'')+'<h2>Kuis game</h2><div class="cab">'+AR.map(function(a){var b=GX.b[a[0]];return '<button data-ar="'+a[0]+'"><span class="ci">'+ico(a[3])+'</span><span><b>'+a[1]+'</b>'+a[2]+(b?'<em>Rekor '+fmt(b)+(a[0]==='mem'?' langkah':a[0]==='duel'||a[0]==='first'?' beruntun':' poin')+'</em>':'')+'</span></button>'}).join('')+'</div>'}
// ---------- rekomendasi
var hs=function(L,sub){return '<div class="hs">'+L.map(function(i){return '<button class="tp" data-i="'+i+'">'+cover(i)+'<b>'+esc(D.t[i])+'</b><i>'+sub(i)+'</i></button>'}).join('')+'</div>'};
var sc1=function(i){return rk(i)[0]?dec(rk(i)[0]):D.d[i].slice(0,4)};
function forYou(){var K=kidx(),g={},s={},h={},n=0,add=function(i,w){GT[D.g[i]].forEach(function(x){if(x)g[x]=(g[x]||0)+w});if(D.sL[D.s[i]])s[D.s[i]]=(s[D.s[i]]||0)+w};
  Object.keys(ST).forEach(function(k){var i=K[k];if(i!==undefined){h[titles()[i]]=1;n++;add(i,ST[k]===2?3:ST[k]===4?1:2)}});Object.keys(FV).forEach(function(k){var i=K[k];if(i!==undefined){h[titles()[i]]=1;n++;add(i,3)}});Object.keys(RT).forEach(function(k){var i=K[k];if(i!==undefined)add(i,(RT[k]-5)/2)});
  if(n<3)return null;var mg=Math.max.apply(0,Object.keys(g).map(function(k){return g[k]}).concat(1)),day=rng(hash(today()+n));
  return ranked('all').slice(0,3500).filter(function(x){return !h[titles()[x.i]]}).map(function(x){var w=0;GT[D.g[x.i]].forEach(function(z){w=Math.max(w,(g[z]||0)/mg)});return [x.i,w*30+(s[D.s[x.i]]?9:0)+x.v/10*.7+day()*7]}).sort(function(a,b){return b[1]-a[1]}).slice(0,14).map(function(x){return x[0]})}
function similar(i){var G=GT[D.g[i]],dv=D.v[i],t=D.sL[D.s[i]]?D.s[i]:-1,y=+D.d[i].slice(0,4)||2000,o=[],seen={};seen[titles()[i]]=1;for(var j=0;j<N;j++){if(D.s[j]===t)continue;var H1=GT[D.g[j]],w=0;for(var a=0;a<G.length;a++)if(G[a]&&H1.indexOf(G[a])>=0)w+=2;if(!w)continue;if(D.v[j]===dv&&D.vL[dv])w+=2.500;var r=rk(j)[0]||0;if(!r)continue;w+=r/220-Math.abs(y-(+D.d[j].slice(0,4)||2000))/9+(D.con[j]===D.con[i]?.6:0)-Math.abs(H1.length-G.length)*.6;o.push([w,j])}
  o.sort(function(a,b){return b[0]-a[0]});var R=[];for(var k=0;k<o.length&&R.length<12;k++){var q=titles()[o[k][1]];if(!seen[q]){seen[q]=1;R.push(o[k][1])}}return R}
// ---------- tambahan di halaman detail
var hearts=function(v){return [1,2,3,4,5].map(function(k){return '<button data-ht="'+k+'" aria-label="Nilai '+k*2+' dari 10" class="'+(v>=k*2?'f':v>=k*2-1?'h':'')+'">'+ico('fav')+'<span>'+ico('fav')+'</span></button>'}).join('')};
function extra(i){var e=$('dx');if(!e)return;var k=fk(i),v=RT[k]||0;
  e.innerHTML='<div class="hr" data-n="'+i+'"><span>Nilai saya</span><div class="ht">'+hearts(v)+'</div><b>'+(v?v+'/10':'')+'</b></div><textarea id="nt" rows="1" maxlength="2000" placeholder="Tulis catatan pribadi" aria-label="Catatan pribadi">'+esc(NT[k]||'')+'</textarea><div class="ac"><button data-cm="'+i+'">'+ico('sword')+'Bandingkan</button>'+(H&&H.share?'<button data-sh="'+esc(D.t[i]+' ('+D.cons[D.con[i]]+(D.d[i]?', '+D.d[i].slice(0,4):'')+')'+(rk(i)[0]?'. Nilai gabungan '+dec(rk(i)[0]):'')+(v?'. Nilai saya '+v+'/10':''))+'">'+ico('share')+'Bagikan</button>':'')+'</div>';
  var t=$('nt'),fit=function(){t.style.height='auto';t.style.height=Math.min(200,t.scrollHeight+2)+'px'};fit();t.addEventListener('input',function(){fit();var x=t.value.trim();if(x)NT[k]=t.value;else delete NT[k];clearTimeout(t.z);t.z=setTimeout(function(){put('nt',JSON.stringify(NT));check()},500)});t.addEventListener('blur',function(){put('nt',JSON.stringify(NT))});
  setTimeout(function(){var m=$('sim');if(!m||+m.dataset.n!==i)return;var S1=similar(i);if(S1.length)m.innerHTML='<div class="sub">Mirip dengan ini</div><div class="strip">'+S1.map(function(j){return stp(j,i,0)}).join('')+'</div>'},260)}
// ---------- bandingkan
var cmA=null;function compare(i){if(cmA===null||cmA===i){cmA=i;say('Sekarang buka game kedua, lalu ketuk Bandingkan.');return}var a=cmA,b=i;cmA=null;$('msg').hidden=true;cntr('cmp');check();var R=[rk(a),rk(b)],
  row=function(n,x,y,w){return '<tr><td class="'+(w===1?'w':'')+'">'+x+'</td><th>'+n+'</th><td class="'+(w===2?'w':'')+'">'+y+'</td></tr>'},num=function(n,k){var x=k<0?RT[fk(a)]||0:R[0][k]||0,y=k<0?RT[fk(b)]||0:R[1][k]||0;return x||y?row(n,x?(k===0?dec(x):x):'Tidak ada',y?(k===0?dec(y):y):'Tidak ada',x>y?1:y>x?2:0):''},t=function(n,f){return row(n,esc(f(a)||NAx),esc(f(b)||NAx))};
  close();fs('Bandingkan','<div class="du st1">'+[a,b].map(function(j){return '<button data-i="'+j+'">'+cover(j)+'<b>'+esc(D.t[j])+'</b></button>'}).join('<i>VS</i>')+'</div><table class="cmp">'+num('Nilai gabungan',0)+num('Metacritic',1)+num('Nilai saya',-1)+t('Konsol',function(j){return D.cons[D.con[j]]})+t('Rilis',function(j){return date(D.d[j])})+t('Genre',function(j){return D.gL[D.g[j]].replace(/; /g,', ')})+t('Developer',function(j){return D.vL[D.v[j]].replace(/; /g,', ')})+t('Publisher',function(j){return D.pL[D.p[j]].replace(/; /g,', ')})+'</table>')}
// ---------- konsol genggam di beranda
// huruf judul di layar mengecil sampai seluruh judul muat
function fitl(){var l=$('lcd'),t=$('l2');if(!l||!l.clientHeight)return;var c=getComputedStyle(l),room=l.clientHeight-parseFloat(c.paddingTop)-parseFloat(c.paddingBottom)-$('l1').offsetHeight-Math.max($('l3').offsetHeight,20)-8,z=36;
  t.style.maxHeight='none';do{z-=2;t.style.fontSize=z+'px'}while(z>16&&t.scrollHeight>room);
  t.style.webkitLineClamp=t.scrollHeight>room?Math.max(1,Math.floor(room/(z*.95))):'none';t.style.maxHeight=room+'px'}
window.fitlcd=fitl;window.addEventListener('resize',fitl);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitl);
var LM=0,RF=0,KS='',GF=null;
function filts(){if(!GF){GF=[['Semua game',null],['Nilai 80 ke atas',function(i){return rk(i)[0]>=800}],['Permata lama, sebelum 2000',function(i){return rk(i)[0]>=750&&D.d[i]&&D.d[i]<'2000'}],['Daftar Ingin main',function(i){return stOf(i)===4}]].concat(FM.map(function(x){return [x[1],function(i){return fam(D.con[i])===x[0]}]}))}return GF}
function gotd(){return pickr(rng(hash('hari'+today())),pool(1).slice(0,1200))}
// 3.1: tombol konsol beranda tertekan sungguhan, dari jari, tetikus, atau papan ketik
var TK={},tkE=function(k){return document.querySelector(k==='a'?'#p-home .ab [data-r]':k==='b'?'#p-home .ab [data-op1]':'#p-home .dp [data-key='+k+']')},tkS=function(k,o){var e=tkE(k),d=/[udlr]/.test(k)&&e&&e.parentNode;if(!e)return;e.classList.toggle('tkn',o);e.classList.toggle('lps',!o);if(d)d.classList.toggle('dk'+k,o)};
function tkTurun(k){if(!tkE(k)||TK[k])return;'udlr'.indexOf(k)>=0&&'udlr'.split('').forEach(function(z){if(z!==k&&!TK[z])tkS(z,false)});TK[k]=Date.now();tkS(k,true);sfx('dn')}
function tkNaik(k){var t=TK[k];if(!t)return;TK[k]=0;setTimeout(function(){if(TK[k])return;tkS(k,false);sfx('lp')},Math.max(0,110-(Date.now()-t)))}
function tkLepas(){Object.keys(TK).forEach(tkNaik)}
window.konsol={turun:tkTurun,naik:tkNaik,lepas:tkLepas,el:tkE};
document.addEventListener('pointerdown',function(e){if(e.button>0||!e.target.closest)return;var b=e.target.closest('#p-home .dp button,#p-home .ab button');if(b)tkTurun(b.dataset.key||(b.dataset.r?'a':'b'))});
['pointerup','pointercancel'].forEach(function(n){document.addEventListener(n,tkLepas)});window.addEventListener('blur',tkLepas);
function lcd(){if(rolling)return;var l=$('lcd');if(!l)return;l.className='lcd';var set=function(a,b,c){$('l1').textContent=a;$('l2').textContent=b;$('l3').textContent=c};
  if(LM===0){if(pick0!==null){set(D.cons[D.con[pick0]]+(D.d[pick0]?', '+D.d[pick0].slice(0,4):''),D.t[pick0],'Acak: '+filts()[RF][0])}else set('Mode Acak',filts()[RF][0],'Atas/bawah: ganti')}
  else if(LM===1){var g=gotd();set('Game hari ini',D.t[g],D.cons[D.con[g]]+', '+D.d[g].slice(0,4))}
  else if(LM===2){var s=stats();set('Level '+s.lv+', '+s.rank,s.st[2]+' tamat',fmt(s.xp)+' XP, '+cnt(GX.ach)+' pencapaian')}
  else{var d=new Date();set(['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'][d.getDay()]+', '+date(today()),('0'+d.getHours()).slice(-2)+(LANG.id?'.':':')+('0'+d.getMinutes()).slice(-2),fmt(N)+' game di '+NCT)}
  [].forEach.call($('ld').children,function(e,k){e.className=k===LM?'on':''});fitl()}
function key(k){KS=(KS+k).slice(-10);buzz();sfx('tap');if(KS==='uuddlrlrba'){KS='';cntr('kon');put('vb','1');put('theme','vb');theme();sfx('secret');rain(160);check();return true}
  if(k==='l'||k==='r'){LM=(LM+(k==='r'?1:3))%4;lcd()}
  if(k==='u'||k==='d'){if(LM===0){var F=filts();pick0=null;RF=(RF+(k==='d'?1:F.length-1))%F.length}else LM=0;lcd()}return false}
function lopen(){if(LM===0){if(pick0!==null&&!rolling)detail(pick0);else roll()}else if(LM===1)detail(gotd());else if(LM===2)profile();else lcd()}
window.onShake=function(){if(fsOn||mode||!$('pv').hidden||rolling)return;if(tab!=='home')go('home');cntr('shake');$('p-home').scrollTop=0;roll()};
// ---------- bagian beranda yang berubah tiap hari
// isi hanya diganti kalau berubah, dan guliran barisnya dipertahankan
function tetap(e,h){if(e.__h===h)return;var q=function(){return e.querySelectorAll('.hs')},L=[].map.call(q(),function(x){return x.scrollLeft});e.innerHTML=h;e.__h=h;[].forEach.call(q(),function(x,k){if(L[k])x.scrollLeft=L[k]})}
function hx(){var e=$('hx');if(!e)return;var K=kidx(),h='',d=GX.day&&GX.day.d===today(),now=Object.keys(ST).filter(function(k){return ST[k]===3&&K[k]!==undefined}).map(function(k){return K[k]});
  h+='<button class="dayc" data-ar="day"><span><b>Tantangan harian</b>'+(d?'Selesai, '+GX.day.b+' dari 5 benar':'5 soal menunggu Anda')+'</span><span class="dn"><strong>'+streak()+'</strong>hari beruntun</span></button>';
  if(GSX.tv)h+=GSX.tv.kartu();
  var u='',z='';if(now.length)u+='<h2>Sedang dimainkan</h2>'+hs(now.slice(0,20),function(i){return esc(ci(D.con[i])[0])});
  var fy=forYou();u+=fy?'<h2>Untuk Anda</h2>'+hs(fy,sc1):'';
  var md=today().slice(4),y=+today().slice(0,4),T=[],seen={};for(var i=0;i<N;i++)if(D.d[i].length===10&&D.d[i].slice(4)===md)T.push(i);T.sort(function(a,b){return (rk(b)[0]||0)-(rk(a)[0]||0)});T=T.filter(function(i){var t=titles()[i];if(seen[t])return false;return seen[t]=1}).slice(0,14);
  if(T.length)z+='<h2>Rilis pada tanggal ini</h2>'+hs(T,function(i){var n=y-+D.d[i].slice(0,4);return n>0?n+' tahun lalu':'Hari ini'});
  tetap(e,h);tetap($('ht'),z);tetap($('hu'),u);hkIsi();lvchip();lcd()}
// ---------- 6.0: Upcoming Release. Daftar bawaan di akan.js, lalu diperbarui sendiri dari jadwal.json di situs pembaruan
// akan: [[tanggal, judul, [konsol], genre, developer, publisher, kode sampul], ...]; nilai: {"Konsol|Judul|Tanggal": [gabungan, Metacritic, GameRankings, OpenCritic, rekomendasi, "media", nilai, ...]}
var JDW=null,AKL=[];
function jdwSah(o){return o&&o.fmt==='gsjadwal1'&&+o.ver>0&&Array.isArray(o.akan)?o:null}
function jdwPakai(){var a=jdwSah(window.AKAN),b=null;try{b=jdwSah(JSON.parse(get('jdw')||'null'))}catch(e){}JDW=b&&(!a||b.ver>=a.ver)?b:a;if(JDW)jdwNilai(JDW.nilai)}
function jdwNilai(o){if(!o||typeof o!=='object'||!RD.r.length)return;var K=Object.keys(o),J={},n=0;if(!K.length)return;K.forEach(function(k){J[k.split('|')[1]]=1});
  for(var i=0;i<N;i++)if(J[D.t[i]]===1){var v=o[D.cons[D.con[i]]+'|'+D.t[i]+'|'+D.d[i]],b=v?base(i):-1;if(b<0||!Array.isArray(v)||v.length<5||v.length>200||!v.every(function(x,k){return k>4&&k%2?typeof x==='string'&&x.length<60:typeof x==='number'&&x>=0&&x<=(k?100:1000)}))continue;
    RD.r[b]=v.map(function(x,k){if(k<5||k%2===0)return x;var m=RD.m.indexOf(x);if(m<0)m=RD.m.push(x)-1;return m});n++}
  if(n)TOP=PO=PL=null}
window.onJadwal=function(s){var o=null;try{o=jdwSah(JSON.parse(s))}catch(e){}if(!o||JDW&&o.ver<=JDW.ver)return;put('jdw',JSON.stringify(o));jdwPakai();if(tab==='home'&&$('p-home').scrollTop<200&&!$('sh').classList.contains('open'))home();else hkIsi()};
function akList(){var t=today(),ada={};return (JDW?JDW.akan:[]).filter(function(a){return Array.isArray(a)&&/^\d{4}-\d\d-\d\d$/.test(a[0])&&a[0]>t&&typeof a[1]==='string'&&a[1].length<200&&Array.isArray(a[2])&&(a[2]=a[2].filter(function(c){return D.cons.indexOf(c)>=0})).length&&!ada[a[0]+a[1]]&&(ada[a[0]+a[1]]=1)}).sort(function(a,b){return a[0]<b[0]?-1:a[0]>b[0]?1:0})}
function akCover(a){var c=ci(D.cons.indexOf(a[2][0])),h=hash(a[1]),b=/^(S\d{2,9}|A\d{2,9}\/[\w\/]{5,90}\.(jpg|png)|N[\w-]{8,60}|W[ec][\w\/.%()',!&+-]{5,200})$/.test(a[6]||'')?a[6]:'',g=String(a[3]||'').split(', ');
  return '<span class="cv"'+(b?' data-b="'+esc(b)+'"':'')+' style="--cb:'+hue(h)+'"><svg viewBox="0 0 60 94" aria-hidden="true"><rect width="60" height="94" fill="'+hue(h)+'"/><svg y="14" width="60" height="80" viewBox="0 0 60 80">'+art(motif(g),h,60,80)+'</svg></svg><svg class="bn" viewBox="0 0 60 14" aria-hidden="true"><rect width="60" height="14" fill="'+c[1]+'"/>'+(c[2]==='k'?'<path stroke="#000" stroke-opacity=".28" stroke-width="1.500" d="M46 3v8M50 3v8M54 3v8"/>':'<circle cx="51" cy="7" r="3.800" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.300"/>')+'<text x="4" y="11" font-family="Px,monospace" font-size="14" fill="#fff">'+esc(c[0])+'</text></svg></span>'}
function akHari(a){return Math.round((Date.parse(a[0])-Date.parse(today()))/864e5)}
function akKartu(a,n){return '<button class="tp" data-ak="'+n+'">'+akCover(a)+'<b translate="no">'+esc(a[1])+'</b><i>'+date(a[0])+'</i></button>'}
function hkIsi(){var e=$('hk');if(!e)return;AKL=akList();tetap(e,AKL.length?'<h2 class="hl"><button data-ak="all"><span translate="no">Upcoming Release</span><i>Lihat semua</i></button></h2><div class="hs">'+AKL.slice(0,40).map(akKartu).join('')+'</div>':'')}
function akKembali(){var y=AKD;akBuka('all');var b=$('sheet').querySelector('.body');$('sheet').scrollTop=y[0];if(b)b.scrollTop=y[1]}
function akBuka(n){mode='set';if(n==='all'){var b='',h='';AKL.forEach(function(a,k){var m=a[0].slice(0,7);if(m!==b){h+=(b?'</div>':'')+'<div class="sub">'+date(m)+'</div><div class="akg">';b=m}h+=akKartu(a,k)});open('<h3 translate="no">Upcoming Release</h3><div class="body">'+h+(b?'</div>':'')+'</div><div class="foot"><button class="btn p" data-a="x">Tutup</button></div>');return}
  var a=AKL[+n];if(!a)return;var bd=$('sheet').querySelector('.body'),asal=$('sh').classList.contains('open')&&$('sheet').querySelector('.akg')?[$('sheet').scrollTop,bd?bd.scrollTop:0]:null;var j=akHari(a),r=function(l,v){return v?'<dt>'+l+'</dt><dd translate="no">'+esc(v)+'</dd>':''};
  open('<h3 translate="no">'+esc(a[1])+'</h3><div class="body akd"><div class="akh">'+akCover(a)+'<div><b>'+date(a[0])+'</b><p>'+(j===1?'Rilis besok':fmt(j)+' hari lagi')+'</p></div></div><dl>'+r('Konsol',a[2].join(', '))+r('Genre',a[3])+r('Developer',a[4])+r('Publisher',a[5])+'</dl><p class="wl mu">Tanggal rilis bisa berubah sewaktu-waktu.</p></div><div class="foot">'+(H&&H.tube?'<button class="btn" data-akt="'+(+n)+'" translate="no">Trailer</button>':'')+'<button class="btn p" data-a="x">Tutup</button></div>');AKD=asal}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-ak],[data-akt]');if(!b)return;sfx('tap');if(b.dataset.akt!==undefined){var a=AKL[+b.dataset.akt];if(a)cariVideo(a[1]+' official trailer');return}akBuka(b.dataset.ak)});
jdwPakai();if(H&&H.jadwal)setTimeout(function(){H.jadwal()},3500);
// ---------- urutan hasil pencarian
var SO=[['','Series lalu tanggal'],['v','Nilai tertinggi'],['n','Terbaru'],['o','Terlama'],['t','Judul A sampai Z'],['m','Nilai saya']];
function sorted(r){var s=S.sort;if(!s)return r;var f={v:function(a,b){return (rk(b)[0]||0)-(rk(a)[0]||0)},n:function(a,b){return D.d[a]<D.d[b]?1:D.d[a]>D.d[b]?-1:0},o:function(a,b){return !D.d[a]?1:!D.d[b]?-1:D.d[a]<D.d[b]?-1:D.d[a]>D.d[b]?1:0},t:function(a,b){return titles()[a]<titles()[b]?-1:1},m:function(a,b){return (RT[fk(b)]||0)-(RT[fk(a)]||0)}}[s];return r.sort(function(a,b){return f(a,b)||a-b})}
// ---------- cadangan koleksi
function backup(){var o={app:'gaming-sanctuary',v:1,tgl:today(),fav:Object.keys(FV),st:ST,rt:RT,nt:NT,gs:GX,theme:get('theme'),vb:get('vb')};H.saveText('Gaming Sanctuary - koleksi '+today()+'.json',JSON.stringify(o))}
window.onSaved=function(ok){if(ok){cntr('bak');check();say('Cadangan koleksi tersimpan.')}else say('Cadangan tidak jadi disimpan.')};
window.onText=function(ok){var o=null;try{o=JSON.parse(H.picked())}catch(e){}if(!ok||!o||o.app!=='gaming-sanctuary'||!Array.isArray(o.fav)){say('Ini bukan file cadangan Gaming Sanctuary. Koleksi tidak diubah.');return}
  var n=0,str=function(k){return typeof k==='string'&&k.length<400},obj=function(x){return x&&typeof x==='object'?x:{}};o.fav.forEach(function(k){if(str(k)&&!FV[k]){FV[k]=1;n++}});Object.keys(obj(o.st)).forEach(function(k){var v=o.st[k];if(str(k)&&v>=1&&v<=4&&v%1===0&&!ST[k]){ST[k]=v;n++}});Object.keys(obj(o.rt)).forEach(function(k){var v=o.rt[k];if(str(k)&&v>=1&&v<=10&&v%1===0&&!RT[k])RT[k]=v});Object.keys(obj(o.nt)).forEach(function(k){if(str(k)&&typeof o.nt[k]==='string'&&!NT[k])NT[k]=o.nt[k].slice(0,2000)});
  var g=obj(o.gs);GX.xp=Math.max(GX.xp,Math.min(+g.xp||0,1e7));Object.keys(obj(g.ach)).forEach(function(k){if(AH.some(function(a){return a[0]===k})&&!GX.ach[k])GX.ach[k]=String(g.ach[k]).slice(0,10)});Object.keys(obj(g.n)).forEach(function(k){GX.n[k]=Math.max(GX.n[k]||0,+g.n[k]||0)});Object.keys(obj(g.b)).forEach(function(k){var v=+g.b[k]||0;if(v)GX.b[k]=GX.b[k]?(k==='mem'||k==='sol'||k==='fcl'||/^mine/.test(k)?Math.min(GX.b[k],v):Math.max(GX.b[k],v)):v});if(!GX.day&&g.day&&/^\d{4}-\d\d-\d\d$/.test(g.day.d))GX.day={d:g.day.d,s:+g.day.s||0,b:+g.day.b||0};if(o.vb==='1')put('vb','1');
  heal([[FV,'fav',1],[ST,'st'],[RT,'rt'],[NT,'nt']]);put('fav',JSON.stringify(Object.keys(FV)));put('st',JSON.stringify(ST));put('rt',JSON.stringify(RT));put('nt',JSON.stringify(NT));gsave();check();close();if(tab==='fav')favs();hx();say('Cadangan dipulihkan. '+fmt(n)+' game ditambahkan ke koleksi.')};
// ---------- efek
function fx(){$('crt').hidden=!on('crt')}
var TG=[['sfx','Efek suara','Setiap permainan punya bunyi sendiri',1],['mus','Musik latar','Lagu 8-bit saat bermain',1],['hap','Getaran','',1],['shk','Goyangkan HP untuk Acak',''],['crt','Efek layar tabung','Garis halus seperti TV lama'],['boot','Animasi pembuka','',1]];if(H&&(H.mac||H.ios))TG=TG.filter(function(x){return x[0]!=='hap'&&x[0]!=='shk'});
var UPT=[['upc','Beri tahu kalau ada update','Diperiksa saat aplikasi dibuka',1]];
var tog=function(L){return L.map(function(x){var o=on(x[0],x[3]);return '<button class="op sw'+(o?' on':'')+'" data-tg="'+x[0]+'" role="switch" aria-checked="'+o+'"><span>'+x[1]+(x[2]?'<em>'+x[2]+'</em>':'')+'</span><b class="tgl"></b></button>'}).join('')};
var lgs=function(){return '<div class="lgs" translate="no">'+LANG.list.map(function(x){return '<button data-lg="'+x[0]+'" lang="'+(x[0]==='zh'?'zh-Hans':x[0])+'" class="'+(LANG.c===x[0]?'on':'')+'" aria-pressed="'+(LANG.c===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'};
function welcome(){mode='set';open('<h3>Selamat datang di Gaming Sanctuary</h3><div class="body"><div class="sub s0">'+(LANG.id?'Bahasa / Language':'Bahasa')+'</div>'+lgs()+'<p class="wl">'+(cnt(FV)+cnt(ST)?'Database Game kini menjadi Gaming Sanctuary 2.0. Koleksi lama Anda tetap ada di sini.':'Ensiklopedia '+fmt(N)+' game konsol, komputer klasik, dan PC, lengkap dengan arcade dan koleksi pribadi.')+'</p><ul class="wl"><li><b>Arcade:</b> 70 permainan, termasuk ketangkasan, teka-teki, kartu, board game, dan 16 untuk main bareng, tujuh kuis, dan tantangan harian.</li><li><b>Profil:</b> level, XP, dan '+AH.length+' pencapaian.</li><li><b>Koleksi:</b> Ingin main, Sedang main, nilai hati, catatan, dan rak pajangan.</li><li><b>Konsol di beranda:</b> tombol arahnya bisa ditekan.</li></ul><div class="sub">Pilih efek</div>'+tog(TG.filter(function(x){return /sfx|mus|hap/.test(x[0])}))+'<p class="wl mu">Bisa diubah kapan saja di Pengaturan.</p></div><div class="foot"><button class="btn p" data-a="x">Masuk</button></div>')}
document.addEventListener('click',function(e){var t=e.target,b;
  if(b=pk(t,'data-key')){key(b.dataset.key);return}
  if(pk(t,'data-fx')){sfx('tap');sn++;fsClose();return}
  if(pk(t,'data-mu')){mute();return}
  if(pk(t,'data-pf')){sfx('tap');profile();return}
  if(pk(t,'data-rk')){sfx('tap');shelfView();return}
  if(b=pk(t,'data-ar')){sfx('coin');start2(b.dataset.ar);return}
  if(b=pk(t,'data-df')){put('dif',b.dataset.df);sfx('tap');arcade();return}
  if(b=pk(t,'data-q')){if(qz)qz.ans(+b.dataset.q);return}
  if(pk(t,'data-qn')){sfx('tap');if(qz&&qz.next)qz.next();return}
  if(b=pk(t,'data-cm')){compare(+b.dataset.cm);return}
  if(b=pk(t,'data-sh')){H.share(b.dataset.sh.split('\n').map(window.TR).join('\n')+'\n\n'+window.TR('Dari Gaming Sanctuary'));return}
  if(b=pk(t,'data-ht')){var i=+b.closest('.hr').dataset.n,k=fk(i),r=b.getBoundingClientRect(),v=+b.dataset.ht*2-(e.clientX&&e.clientX-r.left<r.width/2?1:0);if(RT[k]===v)delete RT[k];else RT[k]=v;put('rt',JSON.stringify(RT));buzz();sfx('tap');var q=b.closest('.hr');q.querySelector('.ht').innerHTML=hearts(RT[k]||0);q.lastChild.textContent=RT[k]?RT[k]+'/10':'';check();return}
  if(b=pk(t,'data-tg')){var x=TG.concat(UPT).filter(function(z){return z[0]===b.dataset.tg})[0],o=!on(x[0],x[3]);put(x[0],o?'on':'off');b.classList.toggle('on',o);b.setAttribute('aria-checked',o);fx();if(x[0]==='shk'&&H&&H.shake)H.shake(o);if(x[0]==='mus'){if(!o)AUD.stop();else if(CUR)AUD.music(CUR)}[].forEach.call(document.querySelectorAll('.mub'),function(q){q.outerHTML=mub()});if(o)sfx('coin');return}
  if(pk(t,'data-so')){mode='set';open('<h3>Urutkan hasil</h3><div class="body">'+SO.map(function(z){return '<button class="op'+((S.sort||'')===z[0]?' on':'')+'" data-sv="'+z[0]+'"><b class="bxk"></b><span>'+z[1]+'</span></button>'}).join('')+'</div>');return}
  if(b=pk(t,'data-sv')){S.sort=b.dataset.sv;put('sort',S.sort);close();run();return}
  if(b=pk(t,'data-up')){var uz=b.dataset.up;if(uz==='f')H.upOpen();else if(uz==='i'){if(UP&&UP.k==='p')H.mainPasang(EMU[UP.p[0].s].p);else H.upInstall()}else{if(mode!=='up')upPl=false;upcheck()}return}
  if(pk(t,'data-upl')){if(AUN)put('uptunda',[AUN.a?AUN.a.c:0,AUN.d?AUN.d.c:0,today()].concat(AUN.p?AUN.p.map(function(q){return q.s+q.c}):[]).join());close();return}
  if(pk(t,'data-sy')){synMulai();return}
  if(pk(t,'data-bk')){backup();return}
  if(pk(t,'data-rs2')){H.openText();return}});
function start2(m){if(m==='syn'&&!synOn&&synBisa){synTawar();return}sn++;$('msg').hidden=true;CUR=m;AUD.duck(false);AUD.music(m);start(m)}
S.sort=get('sort')||'';
synCek(function(){if(synOn||!synBisa)return;var e=$('syn');if(get('sya')===String(SYV))return;var t=setInterval(function(){if($('boot')||fsOn||$('sh').classList.contains('open'))return;clearInterval(t);if(synOn||synJalan)return;put('sya',String(SYV));synTawar()},700)});
theme();fx();home();fitl();navs();chips();
if(H&&H.shake&&on('shk'))H.shake(true);check();
if(H&&H.upList){if(get('upn')==='1'){put('upn','');setTimeout(upcheck,1200)}else if(on('upc',1))setTimeout(upDiam,1200)}
(function(){var b=$('boot');if(!b)return;var end=function(){b.classList.add('out');setTimeout(function(){b.remove()},350)};if(get('boot')==='off'||calm){b.remove();return}b.addEventListener('click',end);b.classList.add('go');sfx('boot');setTimeout(end,1500)})();
try{var cr=H&&H.crash?H.crash():'';if(cr){mode='set';open('<h3>Aplikasi sempat tertutup sendiri</h3><div class="body"><p style="margin:0 0 10px;color:var(--mut)">Kirim tangkapan layar catatan ini supaya penyebabnya bisa diperbaiki. Data dan koleksi Anda tetap aman.</p><pre class="cr">'+esc(cr.slice(0,1500))+'</pre></div><div class="foot"><button class="btn p" data-a="x">Tutup</button></div>')}else if(get('v')!=='2.0'){put('v','2.0');welcome()}else{var lg=sessionStorage.getItem('lg');if(lg){sessionStorage.removeItem('lg');if(lg==='w')welcome();else setting()}}}catch(e){}
try{var u=sessionStorage.getItem('up');if(u){sessionStorage.removeItem('up');say('Update berhasil: '+u)}}catch(e){}
})();

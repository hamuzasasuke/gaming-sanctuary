// Gaming Sanctuary. (c) 2026 Hamza Agung Sedayu. Hak cipta dilindungi.
// =====================================================================
// GAMING SANCTUARY 2.3: semua suara dan musik dibuat langsung di perangkat, tanpa berkas audio.
// AUD.play(nama,game)  AUD.music(game)  AUD.stop()  AUD.duck(ya)
// Langkah bunyi: [gelombang, nada awal, nada akhir, lama, keras, tunda]
//   gelombang: s kotak, t segitiga, i sinus, w gergaji, b lonceng, n desis (nada = batas saringan)
// =====================================================================
(function(){'use strict';
var AC=null,BUS=null,MG=null,NB={},cfg={sfx:function(){return true},mus:function(){return true}};
function noise(c){var k=c.sampleRate;if(NB[k])return NB[k];var b=c.createBuffer(1,k,k),d=b.getChannelData(0),s=12345;for(var i=0;i<k;i++){s=(s*1103515245+12345)&0x7fffffff;d[i]=s/0x3fffffff-1}return NB[k]=b}
function ctx(){if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();var m=AC.createDynamicsCompressor();m.threshold.value=-14;m.ratio.value=5;m.connect(AC.destination);BUS=AC.createGain();BUS.gain.value=.9;BUS.connect(m);MG=AC.createGain();MG.gain.value=0;MG.connect(m)}if(AC.state==='suspended'&&!document.hidden)AC.resume();return AC}
var TY={s:'square',t:'triangle',i:'sine',w:'sawtooth',b:'sine',c:'sine'},LV={s:.055,t:.17,i:.16,w:.06,b:.15,c:.15,n:.2};
function voice(c,out,t,s,mul){var w=s[0],f0=s[1]*(w==='n'?1:mul),f1=(s[2]||s[1])*(w==='n'?1:mul),d=s[3],v=LV[w]*(s[4]===undefined?1:s[4]);t+=s[5]||0;var g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0008,t+d);g.connect(out);
  if(w==='n'){var b=c.createBufferSource(),q=c.createBiquadFilter();b.buffer=noise(c);b.loop=true;q.type=f0>3000?'highpass':'lowpass';q.frequency.setValueAtTime(f0,t);q.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+d);b.connect(q);q.connect(g);b.start(t,(f0%700)/900);b.stop(t+d+.02);return}
  (w==='b'?[[1,1],[2.760,.35],[5.400,.12]]:w==='c'?[[1,1],[2.760,.28]]:[[1,1]]).forEach(function(p){var o=c.createOscillator(),h=g;o.type=TY[w];o.frequency.setValueAtTime(f0*p[0],t);if(f1!==f0)o.frequency.exponentialRampToValueAtTime(Math.max(20,f1*p[0]),t+d);if(p[1]<1){h=c.createGain();h.gain.value=p[1];h.connect(g)}o.connect(h);o.start(t);o.stop(t+d+.02)})}
// ---------- bunyi umum: rangkaian [nada, lama]
var SEQ={tap:[[620,.03]],dn:[[150,.022]],lp:[[245,.014]],ok:[[660,.07],[990,.12]],no:[[220,.12],[150,.2]],coin:[[988,.06],[1319,.22]],up:[[523,.09],[659,.09],[784,.09],[1047,.25]],boot:[[262,.09],[392,.09],[523,.09],[784,.28]],roll:[[440,.025]],flip:[[520,.04]],land:[[180,.05]],secret:[[784,.08],[740,.08],[622,.08],[440,.08],[415,.08],[659,.08],[831,.08],[1047,.2]],p0:[[330,.22]],p1:[[440,.22]],p2:[[554,.22]],p3:[[659,.22]]};
var seq=function(L,w,v){var t=0;return L.map(function(n){var s=[w||'s',n[0],n[2]||n[0],n[1]*(w==='b'?2.2:1),v||1,t];t+=n[1]*.9;return s})};
var ar=function(w,L,d,v){return seq(L.map(function(f,i){return [f,i===L.length-1?d*2.6:d]}),w,v)};
var knock=function(f,v,at){return [['t',f,f*.55,.07,v||1,at||0],['n',f*6,f*2,.03,(v||1)*.5,at||0]]},boom=function(d,v){return [['n',900,50,d,1.600*(v||1),0],['i',130,32,d*.9,1.500*(v||1),0]]};
// ---------- bunyi khas: ins = warna suara dasar, tr = pergeseran nada; selebihnya bunyi khusus
var SET={
blk:{ins:'s',tr:1,tap:[['s',240,200,.03,.8]],flip:[['s',430,640,.05]],land:knock(150,1.200),ok:ar('s',[523,659,784,1047],.045),up:ar('s',[523,659,784,1047,1319,1568,2093],.05),no:ar('s',[392,349,311,262,196],.12)},
snk:{ins:'t',tr:1.200,tap:[['t',300,340,.03]],ok:[['s',320,960,.09,1],['s',960,1280,.05,.7,.07]],coin:ar('s',[880,1109,1319,1760],.05),no:[['w',420,70,.5,1.200]]},
brk:{ins:'s',tr:.9,rnd:'roll',roll:[['s',880,1180,.055]],flip:[['t',250,330,.07,1.200]],tap:[['t',520,500,.03,.7]],coin:ar('t',[659,880,1175],.05),no:[['w',500,60,.45]],up:ar('s',[440,554,659,880,1109],.07)},
png:{ins:'s',tr:.8,tap:[['s',240,240,.03]],flip:[['s',480,480,.05]],coin:[['s',240,240,.28]],no:[['s',160,120,.4]]},
aln:{ins:'w',tr:1,roll:[['w',1500,260,.09,.45]],flip:[['n',1400,120,.16,.9],['s',300,70,.12,.6]],coin:[['s',1200,500,.1],['s',500,1400,.16,1,.1]],no:boom(.7),up:ar('w',[330,440,554,659,880],.07)},
2048:{ins:'i',tr:1,tap:[['n',700,300,.05,.5]],flip:[['i',300,620,.08,1.100],['i',620,740,.06,.6,.05]],up:ar('b',[523,659,784,1047,1319],.09),no:ar('i',[440,392,330,262],.14)},
mine:{ins:'t',tr:1,flip:[['n',2400,700,.045,.8],['t',210,150,.05,.7]],tap:[['t',760,1240,.06]],no:boom(.95,1.100),up:ar('t',[392,494,587,784,988],.09,1.200)},
sim:{ins:'s',tr:1,p0:[['t',330,330,.3,1.300],['s',330,330,.3,.4]],p1:[['t',440,440,.3,1.300],['s',440,440,.3,.4]],p2:[['t',554,554,.3,1.200],['s',554,554,.3,.4]],p3:[['t',659,659,.3,1.200],['s',659,659,.3,.4]],no:[['s',82,78,.8,1.500]]},
ttt:{ins:'t',tr:1.100,flip:[['n',3600,5200,.09,.5],['t',480,560,.05,.6,.05]]},
c4:{ins:'t',tr:.9,flip:[['i',760,240,.16,.9]].concat(knock(300,1,.15),knock(260,.5,.25))},
rev:{ins:'i',tr:1.250,flip:knock(720,.8).concat(knock(980,.6,.07)),ok:knock(720,1)},
dam:{ins:'t',tr:.8,flip:knock(380,1.100),ok:knock(380,1.200).concat(knock(300,1.200,.11),knock(240,1,.22))},
cat:{ins:'t',tr:.7,tap:knock(520,.5),flip:knock(210,1.300),ok:knock(260,1.300).concat([['n',1800,300,.12,.6,.05],['t',150,90,.14,1,.06]]),up:ar('t',[262,330,392,523,659,784],.11,1.200),no:ar('t',[330,311,262,220,175],.16,1.200)},
cgk:{ins:'b',tr:1,rnd:'roll',roll:[['b',880,880,.13,.9],['n',2600,1500,.02,.4]],flip:[['b',440,440,.4,1]],up:ar('b',[523,587,784,880,1175],.12),no:ar('b',[440,392,294,262],.18)},
lud:{ins:'t',tr:1,rnd:'tap',roll:[['n',2100,900,.03,.9],['t',190,140,.025,.7]],tap:[['i',700,880,.06,.9]],ok:[['w',600,150,.22]].concat(ar('t',[523,784],.07).map(function(s){s=s.slice();s[5]+=.2;return s})),coin:ar('b',[784,1047,1319],.09)},
ult:{ins:'i',tr:1.100,roll:[['n',1700,800,.03,.9],['t',230,170,.025,.7]],tap:[['t',480,560,.05,.9]],ok:ar('t',[392,440,494,523,587,659,698,784],.045),no:[['w',880,110,.75,1],['i',900,120,.75,.5,.03]],up:ar('b',[523,659,784,1047],.12)},
tar:{ins:'t',tr:.7,rnd:'flip',flip:[['t',150,105,.06,1.400],['n',500,200,.04,.5]],ok:[['s',2100,2300,.35,.6],['s',2140,2350,.35,.5]]},
ref:{ins:'s',tr:1.200,ok:[['s',1319,1319,.16,1.100],['b',1976,1976,.3,.7]],coin:ar('s',[784,1175,1568],.05),no:[['w',190,90,.35,1.300]],tap:[['i',500,500,.09]]},
hok:{ins:'t',tr:1.300,flip:knock(840,1.200),tap:knock(520,.7),coin:[['w',233,233,.55,1.200],['w',294,294,.55,1]]},
pg2:{ins:'i',tr:1,tap:[['i',392,392,.05]],flip:[['i',784,700,.08,1.100]],coin:ar('i',[523,659,784],.08)},
hit:{ins:'s',tr:1.500,coin:ar('t',[1047,1319,1568],.045),no:[['s',207,196,.16],['s',156,147,.24,1,.15]]},
sut:{ins:'b',tr:.8,tap:[['t',340,420,.05]],coin:[['b',196,190,.9,1.300],['n',500,200,.12,.5]],no:[['b',294,277,.5]]},
gar:{ins:'t',tr:1.150,flip:[['n',4200,3300,.1,.45],['t',330,390,.06,.6]],coin:ar('i',[587,784,1175],.06)},
psg:{ins:'b',tr:1.200,flip:[['n',2600,600,.075,.8]],coin:ar('b',[659,784,988,1319],.06)},
kpl:{ins:'w',tr:.7,no:[['n',1900,260,.4,.8],['i',500,180,.18,.6]],coin:boom(.38,.9),up:boom(.6).concat([['w',330,55,.9,.8,.15]]),flip:[['i',620,620,.05],['i',930,930,.18,.5,.05]]},
cpt:{ins:'s',tr:.9,p0:[['w',220,220,.3,1.300]],p1:[['w',277,277,.3,1.300]],p2:[['w',330,330,.3,1.200]],p3:[['w',415,415,.3,1.200]],ok:ar('s',[659,831,988,1319],.06),no:[['s',131,117,.5,1.300]]},
gbr:{ins:'i',tr:1.300,tap:[['n',3500,4200,.05,.4],['i',660,700,.04,.5]],flip:[['n',2000,900,.08,.6]],coin:ar('i',[523,784,1047],.07)},
kta:{ins:'b',tr:1.400,coin:[['b',1319,1319,.35,1.100]],flip:[['n',800,2600,.13,.8]],tap:[['i',880,880,.06]]},
mta:{ins:'t',tr:.6,flip:ar('t',[196,208,196],.07,1.100),coin:ar('t',[220,277,330,440],.09,1.200),no:ar('s',[330,311,294,277],.13)},
bom:{ins:'t',tr:1,roll:[['t',1250,900,.022,.9],['n',5000,4000,.012,.5]],flip:[['s',300,420,.05]],no:boom(1.200,1.300)},
jri:{ins:'b',tr:1,p0:[['b',392,392,.4]],p1:[['b',494,494,.4]],p2:[['b',587,587,.4]],p3:[['b',784,784,.4]],up:ar('b',[392,494,587,784,988],.08)},
jjr:{ins:'s',tr:1.100,roll:[['s',740,700,.022,.8]],ok:ar('s',[523,523,784,1047],.08),flip:[['n',1500,3000,.09,.7]]},
wrn:{ins:'s',tr:1.050,flip:[['n',2300,700,.07,.9],['s',523,659,.05,.7,.03]],roll:[['n',1800,900,.06,.8]],no:[['w',330,180,.22]],coin:ar('s',[784,988,1319],.05)},
ckl:{ins:'t',tr:.85,flip:[['n',2000,600,.07,.9]],roll:[['n',1500,700,.05,.8],['n',1500,700,.05,.8,.07],['n',1500,700,.05,.8,.14]],ok:ar('t',[392,523,659],.06)},
gpl:{ins:'t',tr:.72,flip:knock(620,1.300).concat(knock(560,.4,.04)),no:knock(200,1).concat(knock(200,.8,.12))},
cps:{ins:'s',tr:.68,flip:[['n',1700,300,.09,1.200],['t',170,110,.07,.9]],ok:[['n',1400,200,.14,1.400],['t',140,80,.12,1.300]].concat(ar('s',[392,523,659],.05))},
fst:{ins:'i',tr:.92,flip:[['n',2600,1100,.06,.8]],roll:[['n',1300,2400,.07,.8]],tap:[['i',587,587,.05]]},
kst:{ins:'w',tr:.62,flip:[['n',2200,1000,.06,.8]],no:[['w',233,220,.5,1],['w',247,233,.5,1]],coin:ar('t',[523,698,880],.06)},
sol:{ins:'i',tr:1.180,flip:[['n',2700,900,.055,.75]],roll:[['n',1900,1200,.05,.7]],coin:[['b',1047,1047,.25,.9]]},
fcl:{ins:'t',tr:1.240,flip:[['n',3000,1200,.05,.7],['t',330,300,.03,.5]],coin:[['b',880,880,.25,.9]]},
kta2:{ins:'t',tr:1.080,tap:knock(900,.6),ok:ar('i',[523,659,880],.06),coin:ar('b',[659,784,988,1319],.07),roll:[['n',900,700,.05,.8],['n',1000,800,.05,.8,.06],['n',1100,800,.05,.8,.12]]},
jrg:{ins:'s',tr:.96,tap:[['n',2000,900,.03,.9],['t',190,140,.03,.8,.05]],ok:[['b',1568,1568,.12],['b',2093,2093,.3,.9,.08]],coin:ar('b',[1319,1568],.07),no:[['w',294,196,.3]]},
hlm:{ins:'i',tr:.8,flip:[['t',392,523,.06,1],['t',523,659,.06,.9,.06]]},
ddm:{ins:'t',tr:.66,flip:knock(440,1.100),ok:knock(440,1.100).concat(knock(330,1.200,.1))},
mul:{ins:'b',tr:.72,flip:knock(500,1.200),ok:ar('b',[392,494,587],.07)},
gmk:{ins:'i',tr:.7,flip:knock(1100,.9)},
// 2.6 ketangkasan
kpk:{ins:'i',tr:1.420,flip:[['n',900,2200,.08,.9],['i',420,640,.06,.6]],coin:[['b',1175,1175,.18,.8]],no:boom(.3,.8).concat([['w',500,90,.3,.8]])},
mnr:{ins:'t',tr:.9,land:knock(190,1.300),coin:ar('b',[523,784],.06),up:ar('b',[523,659,784,1047],.05),no:[['n',1200,90,.6,1.100],['t',200,60,.5,1]]},
blp:{ins:'w',tr:.78,flip:[['n',2600,600,.2,.7]],coin:ar('s',[988,1480],.05),no:boom(.45,1).concat([['w',300,90,.3,.9]])},
lbr:{ins:'s',tr:1.340,roll:[['s',520,700,.035,.6]],up:ar('t',[392,523,392,523,784],.06),coin:[['s',400,1600,.18,1]],no:ar('w',[494,466,440,415,330,247],.07)},
nyb:{ins:'t',tr:1.500,flip:[['t',560,820,.05,1]],coin:ar('b',[988,1319],.05),no:[['w',900,300,.12,1],['w',700,160,.3,1,.12]]},
awn:{ins:'i',tr:1.250,flip:[['i',330,740,.11,1]],land:[['n',1400,400,.12,.9]],up:[['i',300,1500,.28,1.100]],coin:[['b',1397,1397,.2,.8]],no:[['i',900,90,.8,1.100]]},
bbl:{ins:'b',tr:1.080,flip:[['n',700,1900,.08,.8]],tap:[['i',500,540,.03,.8]],land:[['i',260,220,.05,1]],ok:[['i',600,1200,.05,1],['i',760,1500,.05,1,.05],['i',900,1800,.06,1,.1]],up:ar('i',[523,659,784,1047,1319,1568],.045)},
pnb:{ins:'s',tr:1.620,tap:[['t',900,860,.03,.8]],land:knock(150,.9),flip:[['b',740,740,.22,1],['s',740,760,.05,.6]],coin:ar('b',[880,1320],.05),up:ar('s',[660,880,1100,1320,1760],.05),no:[['t',300,70,.7,1.200]]},
glf:{ins:'t',tr:1.020,flip:knock(1300,1),tap:knock(700,.5),coin:[['i',500,300,.06,1],['t',220,180,.09,1.200,.08]],up:[['i',500,300,.06,1]].concat(ar('b',[659,784,1047],.08))},
bwl:{ins:'t',tr:.58,roll:[['n',260,180,.8,1.300]],ok:knock(620,1.200).concat(knock(540,.8,.04)),land:[['n',300,120,.4,1.100]],coin:ar('t',[440,554],.07),up:ar('s',[523,659,784,1047,1319],.07)},
lri:{ins:'s',tr:.62,flip:[['s',300,620,.09,.8]],coin:[['s',1100,1100,.04],['s',1480,1480,.12,1,.04]],up:ar('s',[784,784,1047],.05),no:[['s',200,90,.35,1.200]]},
// 2.6 teka-teki
sdk:{ins:'b',tr:.66,flip:[['b',520,520,.12,.9]],tap:[['i',640,640,.03,.7]],no:[['t',196,185,.18,1]]},
nng:{ins:'t',tr:1.380,flip:[['n',1500,800,.03,.8],['t',420,440,.03,.8]],coin:[['b',1047,1047,.25,.8]]},
gsr:{ins:'t',tr:.76,flip:[['n',800,500,.07,1],['t',240,200,.05,.9,.04]],roll:[['n',900,500,.05,1],['n',1000,500,.05,1,.07],['n',1100,500,.05,1,.14]]},
skb:{ins:'s',tr:.56,roll:[['t',210,190,.025,.6]],land:[['n',420,220,.12,1]],coin:[['n',420,220,.08,.8]].concat(ar('b',[784,1175],.06)),no:[['t',130,110,.1,1.200]]},
lmp:{ins:'b',tr:1.540,flip:[['s',1400,1500,.02,.5],['i',330,392,.1,1]]},
pip:{ins:'i',tr:.62,flip:[['n',2400,1200,.04,.7],['t',300,360,.05,1]],coin:[['i',250,700,.16,1],['i',300,840,.14,.8,.1]]},
hrf:{ins:'s',tr:.88,ok:ar('b',[784,988],.05),no:[['w',220,150,.22,1]],tap:[['i',700,700,.03]]},
lma:{ins:'t',tr:1.480,flip:[['t',820,860,.025,.8]],ok:[['b',440,440,.14,.8],['b',554,554,.14,.8,.09],['b',659,659,.2,.8,.18]],no:[['s',170,150,.1,1],['s',160,140,.12,1,.11]]},
crk:{ins:'i',tr:1.660,tap:[['i',880,880,.03,.8]],ok:ar('b',[659,880,1109],.05),no:[['i',300,240,.12,.8]]},
tbg:{ins:'i',tr:.54,tap:[['i',360,520,.06,1]],flip:[['i',700,340,.07,1],['i',900,420,.06,.8,.07]],coin:ar('b',[698,880,1175],.06),no:[['i',220,190,.14,1]]},
prm:{ins:'b',tr:1.300,flip:[['n',3200,4200,.05,.6]],ok:ar('b',[784,988,1175],.04),coin:ar('b',[880,1109,1319,1760],.04),up:ar('b',[988,1245,1480,1976,2349],.04),no:[['i',260,220,.12,.9]]},
isi:{ins:'t',tr:.84,land:knock(330,1.100),tap:[['i',520,600,.04,.9]],ok:ar('t',[587,784,988],.05,1.100),up:ar('t',[587,784,988,1175,1568],.05,1.100),no:ar('t',[330,277,220],.15)},
mjg:{ins:'b',tr:.5,tap:knock(980,.8),ok:knock(980,1).concat(knock(1180,.9,.06),[['b',1319,1319,.2,.5,.08]]),roll:[['n',2200,900,.05,.9],['n',2000,900,.05,.9,.07],['n',2300,900,.05,.9,.13],['n',1900,900,.05,.9,.2]],no:[['t',240,220,.08,1]]},
day:{ins:'b',tr:.9},art:{ins:'t',tr:1.120},syn:{ins:'i',tr:.84},mix:{ins:'s',tr:.75},duel:{ins:'w',tr:1.260},first:{ins:'t',tr:.94},ord:{ins:'b',tr:1.120},mem:{ins:'i',tr:1.330}};
SET['2048']=SET[2048];
var LVI={s:1,t:1.100,i:1.050,w:.9,b:.95};
function steps(n,id){var S=id&&SET[id];if(S&&S[n])return S[n];var b=SEQ[n]||SEQ.tap;if(!S)return seq(b);return seq(b.map(function(x){return [x[0]*(/^p\d/.test(n)?1:S.tr),x[1]]}),S.ins,LVI[S.ins])}
var PT=[1,1.125,1.250,1.500,1.667],lastT={};
function play(n,id){if(!cfg.sfx())return;try{var c=ctx(),t=c.currentTime+.005,k=n+id;if(t-(lastT[k]||0)<.028)return;lastT[k]=t;var S=id&&SET[id],m=S&&S.rnd===n?PT[Math.floor(Math.random()*5)]:1;steps(n,id).forEach(function(s){voice(c,BUS,t,s,m)})}catch(e){}}
// =====================================================================
// MUSIK: disusun dari benih nama game, jadi setiap game punya lagu sendiri yang selalu sama
// =====================================================================
var STY={aksi:{sc:[0,2,3,5,7,8,10],pg:[[0,5,2,6],[0,3,5,4],[0,6,5,6]],pb:[[5,6,0,0],[3,6,2,4]],bp:[132,152],lead:'s',arp:1,bass:[0,2,4,6,8,10,12,14],dr:2,oc:0},
santai:{sc:[0,2,4,5,7,9,11],pg:[[0,5,3,4],[0,2,3,4],[0,3,0,4]],pb:[[3,4,2,5],[5,3,1,4]],bp:[88,108],lead:'t',arp:1,bass:[0,6,8,14],dr:1,oc:0},
klasik:{sc:[0,2,3,5,7,8,11],pg:[[0,3,4,0],[0,4,5,4],[0,5,3,4]],pb:[[2,6,0,4],[3,0,4,4]],bp:[84,100],lead:'t',arp:2,bass:[0,8],dr:0,oc:0},
tradisi:{sc:[0,1,3,7,8],pg:[[0,2,3,0],[0,3,1,0],[0,4,3,2]],pb:[[3,4,2,3],[2,1,3,0]],bp:[96,112],lead:'b',arp:3,bass:[0],dr:3,oc:0},
tegang:{sc:[0,1,3,5,7,8,10],pg:[[0,0,1,0],[0,5,1,0],[0,1,5,4]],pb:[[3,3,1,1],[5,5,1,4]],bp:[92,112],lead:'i',arp:0,bass:[0,3,6,8,11,14],dr:4,oc:-12},
pesta:{sc:[0,2,4,5,7,9,10],pg:[[0,3,0,4],[0,6,3,0],[0,4,3,0]],pb:[[3,0,3,4],[5,3,6,4]],bp:[116,134],lead:'s',arp:1,bass:[0,3,6,8,10,12,14],dr:2,oc:0},
kuis:{sc:[0,2,4,7,9],pg:[[0,3,1,2],[0,1,3,2],[0,2,3,1]],pb:[[3,2,1,2],[1,3,0,2]],bp:[104,122],lead:'t',arp:1,bass:[0,4,6,8,12,14],dr:1,oc:0}};
var MAP={blk:'aksi',brk:'aksi',aln:'aksi',snk:'aksi',png:'aksi',hok:'aksi',pg2:'aksi',tar:'aksi',2048:'santai',c4:'santai',ttt:'santai',gar:'santai',psg:'santai',mem:'santai',cat:'klasik',dam:'klasik',rev:'klasik',cgk:'tradisi',lud:'tradisi',ult:'tradisi',sut:'tradisi',mine:'tegang',kpl:'tegang',mta:'tegang',ref:'tegang',gbr:'pesta',kta:'pesta',jjr:'pesta',jri:'pesta',hit:'pesta',cpt:'pesta',wrn:'pesta',ckl:'santai',gpl:'pesta',cps:'aksi',fst:'santai',kst:'tegang',sol:'santai',fcl:'klasik',kta2:'santai',jrg:'pesta',hlm:'santai',ddm:'tradisi',mul:'tradisi',gmk:'klasik',kpk:'tegang',mnr:'santai',blp:'aksi',lbr:'aksi',nyb:'pesta',awn:'santai',bbl:'santai',pnb:'aksi',glf:'santai',bwl:'pesta',lri:'aksi',sdk:'klasik',nng:'santai',gsr:'klasik',skb:'tegang',lmp:'santai',pip:'santai',hrf:'kuis',lma:'kuis',crk:'santai',tbg:'santai',prm:'pesta',isi:'santai',mjg:'tradisi',day:'kuis',art:'kuis',syn:'kuis',mix:'kuis',duel:'kuis',first:'kuis',ord:'kuis'};
var RY=[[0,4,6,8,12],[0,3,6,8,11,14],[0,2,4,8,10,12],[0,4,8,10,12,14],[0,6,8,12,14],[0,3,4,8,11,12]];
function rng(s){var a=2166136261;for(var i=0;i<s.length;i++){a^=s.charCodeAt(i);a=Math.imul(a,16777619)}return function(){a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// menghasilkan daftar nada: {t (detik), s (langkah bunyi)} dan panjang lagu
function compose(id){var st=STY[MAP[id]],r=rng('lagu-'+id),pk=function(L){return L[Math.floor(r()*L.length)]},n=st.sc.length,key=45+Math.floor(r()*8),bpm=Math.round(st.bp[0]+r()*(st.bp[1]-st.bp[0])),q=60/bpm/4,E=[],hz=function(m){return 440*Math.pow(2,(m-69)/12)};
  var note=function(d,o){var k=Math.floor(d/n);return key+12*(o+k)+st.sc[d-k*n]},add=function(b,p,s){E.push({t:(b*16+p)*q,s:s})},ch=n<6?[0,2,4]:[0,2,4];
  var motif=function(R1,hi){var last=0;return R1.map(function(p,i){var strong=p%8===0;if(strong)last=pk(i?[0,2,4,2]:[0,2,4])+(hi?2:0);else last+=pk([1,-1,1,-1,2,-2]);last=Math.max(-2,Math.min(8,last));return [p,last]})};
  var A=motif(pk(RY)),A2=motif(pk(RY)),B=motif(pk(RY),1),B2=motif(pk(RY),1),pa=pk(st.pg),pb=pk(st.pb),form=[pa,pa,pb,pa];
  form.forEach(function(P,f){P.forEach(function(d,i){var b=f*4+i,M=f===2?(i%2?B2:B):i===1&&f?A2:A,end=i===3;
    // melodi
    var L=end?[[0,4],[4,2],[8,0]]:M;L.forEach(function(x,j){var nx=j+1<L.length?L[j+1][0]:16,len=Math.min(nx-x[0],end&&j===2?8:4)*q*.92,m=note(d%n+x[1]+(d>4?-n:0),2)+st.oc,h=hz(m);if(m>90)h/=2;add(b,x[0],[st.lead==='b'?'c':st.lead,h,h,Math.max(.09,len*(st.lead==='b'?1.8:1)),st.lead==='s'?.62:st.lead==='b'?.6:.62]);if(f===3&&st.lead!=='b')add(b,x[0]+1.500,[st.lead,h,h,.1,.18])});
    // iringan
    var p;if(st.arp===1)for(p=0;p<16;p+=2){var a=hz(note(d+ch[(p/2)%3],1));add(b,p,['s',a,a,q*1.5,.2])}if(st.arp===2)for(p=0;p<16;p+=2){a=hz(note(d+[0,4,2,4][(p/2)%4],1));add(b,p,['t',a,a,q*2.2,.32])}if(st.arp===3)for(p=0;p<16;p++){if((p*7+f)%3===0)continue;a=hz(note(d+[0,2,1,3][(p+(p>>2))%4],2));add(b,p,['i',a,a*.995,.13,.2])}
    if(st.arp===0&&i%2===0){a=hz(note(d,1));add(b,0,['i',a,a,q*26,.3]);a=hz(note(d+4,1));add(b,0,['i',a,a*1.003,q*26,.22])}
    // bas
    st.bass.forEach(function(p,j){var o=j%2&&st.bass.length>4?1:0,a=hz(note(d,0)+(o?12:0)-(st.arp===3?0:0));if(st.arp===3){add(b,p,['i',a,a*.997,q*13,.62]);if(i%2===0)add(b,p,['b',a/2,a/2,q*24,.6])}else add(b,p,['t',a,a,q*(st.bass.length>4?1.7:5),.62])});
    // perkusi
    var K=function(p,v){add(b,p,['i',150,55,.09,.72*(v||1)])},S=function(p,v){add(b,p,['n',2600,700,.09,.3*(v||1)])},H=function(p,v){add(b,p,['n',7000,7500,.025,.17*(v||1)])};
    if(st.dr===1){K(0);K(8,.8);for(p=4;p<16;p+=8)H(p,1.400);H(14,.8)}if(st.dr===2){K(0);K(6,.7);K(8);S(4);S(12);for(p=2;p<16;p+=4)H(p,1.200);if(end){S(14,.8);S(15,.6)}}if(st.dr===3){[0,3,6,8,10,13].forEach(function(p){add(b,p,['t',p%8?230:165,p%8?170:95,.09,p%8?.35:.6])})}if(st.dr===4){K(0,.9);K(1.500,.5);H(8,.8);if(i===3)S(12,.5)}
  })});return {E:E,len:16*16*q,bpm:bpm,key:key,sty:MAP[id]}}
var CA={},ORD=[],cur=null,want=null,duckd=false,VOL=.5;
var OC=function(l,r){return new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,Math.ceil(l*r),r)};
function render(id){if(CA[id])return Promise.resolve(CA[id]);var S=compose(id),sr=22050,tail=1.5,c=OC(S.len+tail,sr);S.E.forEach(function(e){voice(c,c.destination,e.t,e.s,1)});
  return new Promise(function(ok,no){c.oncomplete=function(e){ok(e.renderedBuffer)};var p=c.startRendering();if(p&&p.catch)p.catch(no)}).then(function(b){var N=Math.round(S.len*sr),o=ctx().createBuffer(1,N,sr),x=b.getChannelData(0),y=o.getChannelData(0),i,sum=0;for(i=0;i<N;i++)y[i]=x[i];for(i=N;i<x.length;i++)y[i-N]+=x[i];for(i=0;i<N;i++)sum+=y[i]*y[i];var g=.105/Math.max(.001,Math.sqrt(sum/N)),pk=0;for(i=0;i<N;i++){y[i]*=g;pk=Math.max(pk,Math.abs(y[i]))}if(pk>.95)for(i=0;i<N;i++)y[i]*=.95/pk;CA[id]=o;ORD.push(id);if(ORD.length>4)delete CA[ORD.shift()];return o})}
function fade(v,s){var c=ctx(),t=c.currentTime;MG.gain.cancelScheduledValues(t);MG.gain.setValueAtTime(MG.gain.value,t);MG.gain.linearRampToValueAtTime(v,t+s)}
function kill(){if(!cur)return;var s=cur.src;cur=null;try{fade(0,.25);s.stop(AC.currentTime+.3)}catch(e){}}
function music(id){if(want===id&&cur)return;want=id;if(!MAP[id]||!cfg.mus()){kill();return}try{ctx();if(cur&&cur.id!==id)kill();render(id).then(function(b){if(want!==id||!cfg.mus()||cur&&cur.id===id)return;var c=ctx(),s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.loop=true;g.connect(MG);s.connect(g);s.start(c.currentTime+.05);cur={id:id,src:s};fade(duckd?VOL*.3:VOL,1.200)}).catch(function(){})}catch(e){}}
function stop(){want=null;duckd=false;if(AC)kill()}
function duck(v){duckd=!!v;if(cur)fade(v?VOL*.3:VOL,.3)}
document.addEventListener('visibilitychange',function(){if(!AC)return;if(document.hidden)AC.suspend();else AC.resume()});
window.AUD={cfg:cfg,play:play,music:music,stop:stop,duck:duck,steps:steps,voice:voice,compose:compose,render:render,OC:OC,SET:SET,MAP:MAP,SEQ:SEQ,now:function(){return cur&&cur.id},ctx:function(){return AC},vol:function(){return MG?MG.gain.value:0}};
})();

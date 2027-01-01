// Gaming Sanctuary. (c) 2026 Hamza Agung Sedayu. Jembatan ke halaman, nama fungsinya sama dengan versi Android.
const {contextBridge,ipcRenderer}=require('electron');
const s=(n,...a)=>ipcRenderer.sendSync('s',n,a),v=(n,...a)=>{ipcRenderer.send('v',n,a)},N={mac:true};if(process.platform==='win32')N.win=true;if(process.platform==='darwin'||process.env.GS_VULKAN)N.vulkan=true;
for(const n of ['crash','boxSize','dark','get','saved','picked','commit','verCode','synVer','syn','tvAsal','set','boxClear'])N[n]=(...a)=>s(n,...a);
for(const n of ['box','bars','skin','open','tube','jelajah','share','saveText','openText','jadwal','upList','upGet','upInstall','upOpen','pick'])N[n]=(...a)=>v(n,...a);
// perintah pemutar trailer diteruskan ke desktop.js di halaman yang sama
for(const n of ['trailer','tvNyala','tvMuat','tvLetak','tvTutup','tvJeda','tvPenuh'])N[n]=(...a)=>window.postMessage({gsTv:[n,a]},'*');
// emulator: mesin dan pemutarnya ada di emu/, dimuat ke halaman yang sama
const EMU=s('emuAsal');const PK={'id.hamza.gsds':'nds','id.hamza.gspsp':'psp','id.hamza.gsn64':'n64','id.hamza.gsdc':'dc','id.hamza.gsgc':'gc','id.hamza.gs3ds':'3ds','id.hamza.gsps2':'ps2','id.hamza.gsps3':'ps3'},ADA=s('mesinAda')||[];N.mainVer=p=>p==='id.hamza.gsnsw'?s('luarNama')?1:0:p==='id.hamza.gsplayer'||p==='id.hamza.gsps1'||ADA.includes(PK[p])?1:0;N.mainVerN=()=>'';N.mainBisa=()=>false;N.mainSys=()=>['gba','ps1',...ADA,'nsw'].join(',');for(const n of ['emuDaftar','emuTulis','emuHapus','jalur','emuJalur','fwAda','fwHapus','luarNama','nswInfo'])N[n]=(...a)=>s(n,...a);for(const n of ['mesinBuka','mesinTutup','fwPilih','luarPilih','luarMulai','sedangMain'])N[n]=(...a)=>v(n,...a);for(const n of ['mainMulai','mainUrus','mainLepas'])N[n]=(...a)=>window.postMessage({gsMain:[n,a]},'*');N.mainPilih=(...a)=>v('mainPilih',...a);N.mainFolder=(...a)=>v('mainFolder',...a);
window.addEventListener('DOMContentLoaded',()=>{try{indexedDB.deleteDatabase('gs-sinopsis')}catch(e){}const e=document.createElement('script');e.src=EMU+'main.js';document.head.appendChild(e)});
N.haptic=()=>{};N.shake=()=>{};contextBridge.exposeInMainWorld('Native',N);

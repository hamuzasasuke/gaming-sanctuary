// Gaming Sanctuary. (c) 2026 Hamza Agung Sedayu. Jembatan ke halaman, nama fungsinya sama dengan versi Android.
const {contextBridge,ipcRenderer}=require('electron');
const s=(n,...a)=>ipcRenderer.sendSync('s',n,a),v=(n,...a)=>{ipcRenderer.send('v',n,a)},N={mac:true};if(process.platform==='win32')N.win=true;
for(const n of ['crash','boxSize','dark','get','saved','picked','commit','verCode','tvAsal','set','boxClear'])N[n]=(...a)=>s(n,...a);
for(const n of ['box','bars','skin','open','tube','share','saveText','openText','upList','upGet','upInstall','upOpen','pick'])N[n]=(...a)=>v(n,...a);
// perintah pemutar trailer diteruskan ke desktop.js di halaman yang sama
for(const n of ['trailer','tvNyala','tvMuat','tvLetak','tvTutup','tvJeda','tvPenuh'])N[n]=(...a)=>window.postMessage({gsTv:[n,a]},'*');
// emulator: mesin dan pemutarnya ada di emu/, dimuat ke halaman yang sama
const EMU=s('emuAsal');N.mainVer=p=>p==='id.hamza.gsplayer'||p==='id.hamza.gsps1'?1:0;N.mainVerN=()=>'';N.mainBisa=()=>false;N.mainSys=()=>'gba,ps1';for(const n of ['mainMulai','mainUrus','mainLepas'])N[n]=(...a)=>window.postMessage({gsMain:[n,a]},'*');N.mainPilih=(...a)=>v('mainPilih',...a);N.mainFolder=(...a)=>v('mainFolder',...a);
window.addEventListener('DOMContentLoaded',()=>{const e=document.createElement('script');e.src=EMU+'main.js';document.head.appendChild(e)});
N.haptic=()=>{};N.shake=()=>{};contextBridge.exposeInMainWorld('Native',N);

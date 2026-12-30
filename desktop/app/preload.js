// Gaming Sanctuary. (c) 2026 Hamza Agung Sedayu. Jembatan ke halaman, nama fungsinya sama dengan versi Android.
const {contextBridge,ipcRenderer}=require('electron');
const s=(n,...a)=>ipcRenderer.sendSync('s',n,a),v=(n,...a)=>{ipcRenderer.send('v',n,a)},N={mac:true};if(process.platform==='win32')N.win=true;
for(const n of ['crash','boxSize','dark','get','saved','picked','commit','verCode','tvAsal','set','boxClear'])N[n]=(...a)=>s(n,...a);
for(const n of ['box','bars','skin','open','tube','share','saveText','openText','upList','upGet','upInstall','upOpen','pick'])N[n]=(...a)=>v(n,...a);
// perintah pemutar trailer diteruskan ke desktop.js di halaman yang sama
for(const n of ['trailer','tvNyala','tvMuat','tvLetak','tvTutup','tvJeda','tvPenuh'])N[n]=(...a)=>window.postMessage({gsTv:[n,a]},'*');
N.haptic=()=>{};N.shake=()=>{};contextBridge.exposeInMainWorld('Native',N);

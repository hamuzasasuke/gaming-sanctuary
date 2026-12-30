// Gaming Sanctuary. (c) 2026 Hamza Agung Sedayu.
// Update isi aplikasi memakai APK yang sama dengan Android. Tanda tangan APK (v3) diperiksa terhadap kunci pemilik sebelum isinya dipakai.
const c=require('crypto'),z=require('zlib'),fs=require('fs'),path=require('path');
const CERT='0732be69c2b03367bd1262724669c027b60375375d89b743de34721739ac1fac',PKG='id.hamza.databasegame';
const sha=b=>c.createHash('sha256').update(b).digest();
function rd(b){let p=0;return {u32(){const v=b.readUInt32LE(p);p+=4;return v},lp(){const n=this.u32();if(p+n>b.length)throw Error('format');const r=b.subarray(p,p+n);p+=n;return r},get more(){return p<b.length}}}
const seq=b=>{const r=rd(b),o=[];while(r.more)o.push(r.lp());return o};
function layout(b){let e=b.length-22;for(;e>=0&&e>b.length-66000;e--)if(b.readUInt32LE(e)===0x06054b50)break;if(e<0||b.readUInt32LE(e)!==0x06054b50)throw Error('bukan berkas aplikasi');
  const cd=b.readUInt32LE(e+16),n=b.readUInt16LE(e+10),cs=b.readUInt32LE(e+12);if(cd+cs!==e)throw Error('format');return {e,cd,n}}
function verify(b){const {e,cd}=layout(b);if(cd<32||b.toString('latin1',cd-16,cd)!=='APK Sig Block 42')throw Error('tanda tangan tidak ada');
  const n=Number(b.readBigUInt64LE(cd-24)),st=cd-n-8;if(st<0||Number(b.readBigUInt64LE(st))!==n)throw Error('format');let p=st+8,v3=null;
  while(p<cd-24){const l=Number(b.readBigUInt64LE(p));if(l<4||p+8+l>cd-24)throw Error('format');if(b.readUInt32LE(p+8)===0xf05368c0)v3=b.subarray(p+12,p+8+l);p+=8+l}
  if(!v3)throw Error('tanda tangan tidak ada');const S=seq(rd(v3).lp());if(S.length!==1)throw Error('tanda tangan tidak dikenal');
  const r=rd(S[0]),sd=r.lp();r.u32();r.u32();const sigs=seq(r.lp()),pub=r.lp(),q=rd(sd),dg=seq(q.lp()),certs=seq(q.lp());
  if(sha(certs[0]).toString('hex')!==CERT)throw Error('tanda tangan bukan milik Gaming Sanctuary');
  const key=new c.X509Certificate(certs[0]).publicKey;if(!key.export({type:'spki',format:'der'}).equals(pub))throw Error('kunci tidak cocok');
  const A={0x0101:{h:'sha256',k:{key,padding:c.constants.RSA_PKCS1_PSS_PADDING,saltLength:32}},0x0103:{h:'sha256',k:key},0x0201:{h:'sha256',k:key}};let al=0;
  for(const x of sigs){const y=rd(x),a=y.u32(),s=y.lp();if(!A[a])continue;if(!c.verify(A[a].h,sd,A[a].k,s))throw Error('tanda tangan rusak');al=a}
  if(!al)throw Error('tanda tangan tidak dikenal');let want=null;for(const x of dg){const y=rd(x),a=y.u32(),d=y.lp();if(a===al)want=d}if(!want)throw Error('format');
  const eo=Buffer.from(b.subarray(e));eo.writeUInt32LE(st,16);const H=[];let cnt=0;for(const t of [b.subarray(0,st),b.subarray(cd,e),eo])for(let i=0;i<t.length;i+=1048576){const k=t.subarray(i,i+1048576),h=Buffer.alloc(5);h[0]=0xa5;h.writeUInt32LE(k.length,1);H.push(c.createHash('sha256').update(h).update(k).digest());cnt++}
  const h=Buffer.alloc(5);h[0]=0x5a;h.writeUInt32LE(cnt,1);if(!sha(Buffer.concat([h,...H])).equals(want))throw Error('isi berkas berubah');return true}
function entries(b){const {cd,n}=layout(b),o=[];let p=cd;for(let i=0;i<n;i++){if(b.readUInt32LE(p)!==0x02014b50)throw Error('format');const m=b.readUInt16LE(p+10),cs=b.readUInt32LE(p+20),us=b.readUInt32LE(p+24),nl=b.readUInt16LE(p+28),xl=b.readUInt16LE(p+30),kl=b.readUInt16LE(p+32),lo=b.readUInt32LE(p+42);o.push({name:b.toString('utf8',p+46,p+46+nl),m,cs,us,lo});p+=46+nl+xl+kl}return o}
function read(b,x){if(x.us>90e6)throw Error('terlalu besar');const s=x.lo+30+b.readUInt16LE(x.lo+26)+b.readUInt16LE(x.lo+28),d=b.subarray(s,s+x.cs),r=x.m===8?z.inflateRawSync(d,{maxOutputLength:90e6}):Buffer.from(d);if(r.length!==x.us)throw Error('format');return r}
// AndroidManifest biner: ambil paket dan versionCode
function info(b){const x=entries(b).find(e=>e.name==='AndroidManifest.xml');if(!x)throw Error('bukan file aplikasi ini');const a=read(b,x);let p=8,S=[],o={};
  while(p+8<=a.length){const t=a.readUInt16LE(p),hs=a.readUInt16LE(p+2),sz=a.readUInt32LE(p+4);if(sz<8)break;
    if(t===1){const n=a.readUInt32LE(p+8),u8=a.readUInt32LE(p+16)&256,base=p+a.readUInt32LE(p+20);for(let i=0;i<n;i++){let q=base+a.readUInt32LE(p+hs+i*4);if(u8){q+=a[q]&128?2:1;let l=a[q++];if(l&128)l=(l&127)<<8|a[q++];S.push(a.toString('utf8',q,q+l))}else{let l=a.readUInt16LE(q);q+=2;S.push(a.toString('utf16le',q,q+l*2))}}}
    else if(t===0x102&&S[a.readUInt32LE(p+20)]==='manifest'){const as=a.readUInt16LE(p+24),ac=a.readUInt16LE(p+28);for(let i=0;i<ac;i++){const q=p+16+as+i*20,k=S[a.readUInt32LE(q+4)],raw=a.readUInt32LE(q+8),d=a.readUInt32LE(q+16);if(k==='versionCode')o.code=d;if(k==='package')o.pkg=S[raw];if(k==='versionName')o.name=S[raw]}break}
    p+=sz}
  if(o.pkg!==PKG||!o.code)throw Error('bukan file aplikasi ini');return o}
function extract(b,to){for(const x of entries(b)){if(!x.name.startsWith('assets/')||x.name.endsWith('/'))continue;const r=x.name.slice(7);if(r.split('/').some(s=>s==='..'||s==='')||/[\\:]/.test(r))throw Error('format');const f=path.join(to,r);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,read(b,x))}if(!fs.existsSync(path.join(to,'index.html'))||!fs.existsSync(path.join(to,'desktop.js')))throw Error('versi ini belum mendukung Mac')}
module.exports={verify,info,extract};

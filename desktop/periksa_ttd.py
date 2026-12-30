# memeriksa ulang tanda tangan ad-hoc tanpa macOS: sidik setiap halaman kode, Info.plist, CodeResources, dan semua berkas sumber daya
import struct,hashlib,os,plistlib,glob,sys
def slices(b):
    if b[:4]==b'\xca\xfe\xba\xbe':
        n=struct.unpack('>I',b[4:8])[0]; return [b[o:o+s] for _,_,o,s,_ in (struct.unpack('>5I',b[8+i*20:28+i*20]) for i in range(n))]
    return [b] if b[:4]==b'\xcf\xfa\xed\xfe' else []
def cek(f,bundle=None,res=None):
    out=[]
    for m in slices(open(f,'rb').read()):
        n=struct.unpack('<I',m[16:20])[0]; p=32; sig=None
        for _ in range(n):
            c,s=struct.unpack('<2I',m[p:p+8])
            if c==0x1d: sig=struct.unpack('<2I',m[p+8:p+16])
            p+=s
        if not sig: return 'TANPA TANDA TANGAN'
        s=m[sig[0]:sig[0]+sig[1]]; cnt=struct.unpack('>I',s[8:12])[0]; ok=0
        for i in range(cnt):
            t,o=struct.unpack('>2I',s[12+i*8:20+i*8]); q=s[o:]
            if q[:4]!=b'\xfa\xde\x0c\x02': continue
            ln,ver,fl,ho,io,ns,nc,lim=struct.unpack('>8I',q[4:36]); hs,ht,pf,ps=q[36:40]; H={1:hashlib.sha1,2:hashlib.sha256}[ht]; P=1<<ps
            for k in range(nc):
                if H(m[k*P:min((k+1)*P,lim)]).digest()[:hs]!=q[ho+k*hs:ho+k*hs+hs]: return f'HALAMAN {k} SALAH'
            sp=lambda k:q[ho-k*hs:ho-k*hs+hs]
            for k,x in ((1,bundle),(3,res)):
                if x and ns>=k and H(open(x,'rb').read()).digest()[:hs]!=sp(k): return f'SLOT {k} SALAH'
            ok+=1
        out.append(ok)
    return out
def bundel(d):
    fw=d.endswith('.framework'); C=d+'/Versions/A' if fw else d+'/Contents'; I=C+('/Resources/Info.plist' if fw else '/Info.plist'); ex=plistlib.load(open(I,'rb'))['CFBundleExecutable']; cr=C+'/_CodeSignature/CodeResources'; r=cek(C+('/' if fw else '/MacOS/')+ex,I,cr); bad=[]; F=plistlib.load(open(cr,'rb'))['files2']
    for k,v in F.items():
        p=C+'/'+k
        if isinstance(v,dict) and 'symlink' in v: bad+= [k] if os.readlink(p)!=v['symlink'] else []
        elif isinstance(v,dict) and 'hash2' in v and 'cdhash' not in v: bad+= [k] if hashlib.sha256(open(p,'rb').read()).digest()!=v['hash2'] else []
    seen=set(F); mis=[]
    for a,_,fs in os.walk(C+('/Resources' if not fw else '')):
        for n in fs:
            k=os.path.relpath(a+'/'+n,C)
            if k not in seen and not k.startswith('_CodeSignature') and k not in('Info.plist','PkgInfo',ex) and not os.path.islink(a+'/'+n): mis.append(k)
    return r,len(F),'berkas salah',bad[:3],'tidak tercatat',mis[:3]
for A in glob.glob('hasil/*/Gaming Sanctuary.app'):
    print(A); print(' utama',*bundel(A))
    for x in sorted(glob.glob(A+'/Contents/Frameworks/*')): print('  ',os.path.basename(x),*bundel(x))
    for x in glob.glob(A+'/Contents/Frameworks/Electron Framework.framework/Versions/A/*/*'):
        if os.path.isfile(x) and slices(open(x,'rb').read(4)+b'\0'*4 if 0 else open(x,'rb').read()): print('  ',os.path.basename(x),cek(x))

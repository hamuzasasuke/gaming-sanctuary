# langsung.py <folder mesin> <folder contoh> <daftar>: bicara langsung ke gs-mesin tanpa aplikasi. Tiap baris daftar: nama inti konsol game opsi=nilai...
import sys,socket,os,struct,subprocess,time,base64,shutil,zlib,tempfile
M,C,L=sys.argv[1:4]; EKS='.dll' if os.name=='nt' else '.dylib' if sys.platform=='darwin' else '.so'
def png(f,w,h,b):
    r=b''.join(b'\0'+bytes(x for i in range(0,w*4,4) for x in b[y*w*4+i:y*w*4+i+3]) for y in range(h)); k=lambda t,d:struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d)); open(f,'wb').write(b'\x89PNG\r\n\x1a\n'+k(b'IHDR',struct.pack('>IIBBBBB',w,h,8,2,0,0,0))+k(b'IDAT',zlib.compress(r))+k(b'IEND',b''))
def uji(nama,inti,ko,game,op):
    D=tempfile.mkdtemp(); D2=D+'/s'; shutil.copytree(f'{M}/sistem/{ko}',D2) if os.path.isdir(f'{M}/sistem/{ko}') else os.makedirs(D2); lg=open(D+'/l','w+b')
    if ko=='ps2': os.makedirs(D2+'/pcsx2/bios',exist_ok=True); shutil.copy(f'{C}/ps2/contoh.rom',D2+'/pcsx2/bios/contoh.bin'); game=''
    elif ko=='ps3':
        r=D2+'/rpcs3/dev_flash'; os.makedirs(r+'/sys/external'); os.makedirs(r+'/vsh/etc'); open(r+'/vsh/etc/version.txt','w').write('release:04.9300:\n'); [open(r+'/sys/external/'+n+'.sprx','w').close() for n in ('liblv2','libsysmodule')]
        game=D+'/cube.elf'; subprocess.check_call(['curl','-fsSLo',game,'https://raw.githubusercontent.com/RPCS3/rpcs3/master/bin/test/gs_gcm_cube.elf'])
    else: game=f'{C}/{game}'
    p=subprocess.Popen([M+('/gs-mesin.exe' if os.name=='nt' else '/gs-mesin'),f'{M}/inti/{inti}_libretro{EKS}',D2,D2,'k'*16],stdin=subprocess.PIPE,stdout=subprocess.PIPE,stderr=lg,cwd=D2,env={**os.environ,**dict(x[4:].split('=',1) for x in op if x[:4]=='env:'),**({'DYLD_INSERT_LIBRARIES':os.environ['GS_INTIP']} if os.environ.get('GS_INTIP') else {})})
    H=[nama]
    try:
        b=b'?'
        while b and not b.startswith(b'PORT '): b=p.stdout.readline()
        port=int(b.split()[1]); s=socket.create_connection(('127.0.0.1',port)); s.settimeout(90); s.setsockopt(6,1,1)
        s.sendall(f'GET /{"k"*16} HTTP/1.1\r\nHost: 127.0.0.1:{port}\r\nOrigin: file://\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: {base64.b64encode(b"a"*16).decode()}\r\nSec-WebSocket-Version: 13\r\n\r\n'.encode()); f=s.makefile('rb',1<<20)
        while f.readline().strip(): pass
        def baca():
            a=f.read(2); n=a[1]&127; n=struct.unpack('>H',f.read(2))[0] if n==126 else struct.unpack('>Q',f.read(8))[0] if n==127 else n; return f.read(n)
        def q(b):
            n=len(b); s.sendall(bytes([0x82])+(bytes([128|n]) if n<126 else bytes([128|126])+struct.pack('>H',n))+b'\0\0\0\0'+b); return baca()
        for o in [x for x in op if x[:4]!='env:']: k,v=o.split('=',1); q(b'O'+k.encode()+b'\0'+v.replace('_',' ').encode()+b'\0') if k=='pcsx2_renderer' else q(b'O'+k.encode()+b'\0'+v.encode()+b'\0')
        t=time.time(); r=q(b'L'+game.encode()+b'\0'); H.append(f'muat={r[0]} {time.time()-t:.1f}dtk'); 
        if r[0]:
            J=b'J'+bytes([1,1,0])+b'\0'*22; W=[]; t=time.time(); u=None
            for i in range(420):
                time.sleep(.07 if ko=='ps3' else .012)
                d=q(J); w,h,ns=struct.unpack('<III',d[4:16])
                if w: u=(w,h,d[44+ns*4:])
                if i%60==59 and u: W.append(len(set(struct.unpack(f'<{u[0]*u[1]}I',u[2]))))
            H.append(f'{u and u[:2]} warna={W} {(time.time()-t)/420*1000:.1f}ms'); u and png(f'keluar/langsung-{nama}.png',*u); q(b'Q'); p.wait(20)
    except Exception as e: H.append('GALAT '+repr(e)[:200])
    p.kill(); lg.seek(0); t=lg.read().decode('utf8','replace'); print(' '.join(H),flush=True); print('   '+'\n   '.join([x[:260] for x in t.splitlines() if x.strip()][-int(os.environ.get('BARIS','14')):]),flush=True)
os.makedirs('keluar',exist_ok=True)
for b in open(L):
    b=b.split()
    if b and b[0][0]!='#': uji(b[0],b[1],b[2],b[3],b[4:])

# menyusun folder mesin: susun-mesin.py <win32|darwin|linux> <x64|arm64> <tujuan> [folder inti yang sudah ada]
import sys,os,shutil,zipfile,urllib.request,io,json,hashlib
PS3M=('https://github.com/hamuzasasuke/gaming-sanctuary/releases/download/mesin-ps3-3/rpcs3_libretro.dylib.zip','13a25c7266f218f1e979679c424ea9fa4186bee08b44105a0738aa350a9fd8bd')
P,A,O=sys.argv[1:4]; ADA=sys.argv[4] if len(sys.argv)>4 else None; H=os.path.dirname(os.path.abspath(__file__)); D={'win32':('windows/x86_64','dll'),'linux':('linux/x86_64','so'),'darwin':('apple/osx/'+('arm64' if A=='arm64' else 'x86_64'),'dylib')}[P]
shutil.rmtree(O,ignore_errors=True); os.makedirs(O+'/inti'); x='.exe' if P=='win32' else ''; shutil.copy(f'{H}/mesin/hasil/gs-mesin-{P}-{A}{x}',O+'/gs-mesin'+x); os.chmod(O+'/gs-mesin'+x,0o755); cat={}
for c in ('melondsds','ppsspp','mupen64plus_next','flycast','dolphin','azahar','pcsx2','rpcs3'):
    n=f'{c}_libretro.{D[1]}'
    if ADA: shutil.copy(f'{ADA}/{n}',O+'/inti/')
    else:
        for k in range(4):
            # PS3 di Mac Apple Silicon: rakitan sendiri dari cabang ps3 (tambalan RPCS3 issue 20216), sidiknya dikunci
            try: b=urllib.request.urlopen(PS3M[0] if (P,A,c)==('darwin','arm64','rpcs3') else f'https://buildbot.libretro.com/nightly/{D[0]}/latest/{n}.zip',timeout=180).read(); break
            except Exception as e: print(n,e); assert k<3
        if (P,A,c)==('darwin','arm64','rpcs3'): assert hashlib.sha256(b).hexdigest()==PS3M[1],'sidik mesin PS3'
        zipfile.ZipFile(io.BytesIO(b)).extract(n,O+'/inti')
        if (P,A,c)==('darwin','arm64','rpcs3'): zipfile.ZipFile(io.BytesIO(b)).extract('libzstd.1.dylib',O+'/inti'); os.chmod(O+'/inti/libzstd.1.dylib',0o755)
    os.chmod(O+'/inti/'+n,0o755); cat[n]=hashlib.sha256(open(O+'/inti/'+n,'rb').read()).hexdigest()
if P=='darwin' and not ADA:
    # RPCS3 di Mac memakai MoltenVK (Apache-2.0) dari rilis resmi Khronos
    import tarfile
    b=urllib.request.urlopen('https://github.com/KhronosGroup/MoltenVK/releases/latest/download/MoltenVK-macos.tar',timeout=300).read(); t=tarfile.open(fileobj=io.BytesIO(b)); m=[x for x in t.getmembers() if x.isfile() and '/dynamic/' in x.name and 'macos' in x.name.split('/dynamic/')[1] and x.name.split('/')[-1] in ('MoltenVK','libMoltenVK.dylib')]; print([x.name for x in m]); os.makedirs(O+'/Frameworks/MoltenVK.framework'); open(O+'/Frameworks/MoltenVK.framework/MoltenVK','wb').write(t.extractfile(max(m,key=lambda x:x.size)).read()); os.chmod(O+'/Frameworks/MoltenVK.framework/MoltenVK',0o755)
if (P,A)==('darwin','arm64') and not ADA: import subprocess; subprocess.check_call([sys.executable,H+'/penggerak-kk.py',O])
for s in ('psp','gc','ps2'): zipfile.ZipFile(f'{H}/sistem/{s}.zip').extractall(f'{O}/sistem/{s}')
os.makedirs(O+'/sistem/ps2/pcsx2/bios',exist_ok=True); shutil.copy(H+'/contoh/ps2/contoh.rom',O+'/sistem/ps2/pcsx2/bios/contoh.bin'); shutil.copy(H+'/LISENSI-MESIN.txt',O+'/LISENSI.txt'); json.dump(cat,open(O+'/inti/sidik.json','w'),indent=1); print('mesin',P,A,sum(os.path.getsize(os.path.join(a,f)) for a,_,q in os.walk(O) for f in q)>>20,'MB')

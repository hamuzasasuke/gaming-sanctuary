# kemas.py <folder artefak> : Mac (arm64) dan Windows dari hasil rakitan GitHub -> /home/claude/vita/jadi
import os,shutil,plistlib,subprocess,sys
from PIL import Image
V='/home/claude/vita/'; D=sys.argv[1].rstrip('/')+'/'; O=V+'jadi/'; N='Gaming Sanctuary PS Vita'; IK='/home/claude/vita3k/vita3k/dist/gs/ikon-1024.png'; VER='1.0'
os.makedirs(O,exist_ok=True); W=V+'kerja/'; shutil.rmtree(W,ignore_errors=True); os.makedirs(W)
BACA=open(V+'BACA DULU.txt').read(); LIS='/home/claude/vita3k/vita3k/COPYING.txt'
def run(*a): r=subprocess.run(a,capture_output=True,text=True); assert r.returncode==0,(a,r.stderr[-800:]); return r.stdout
# --- Mac
A=W+'mac/'+N+'.app'; os.makedirs(W+'mac'); run('cp','-a',D+'mac/Vita3K.app',A); C=A+'/Contents/'
for r,_,f in os.walk(A):
    for n in f:
        p=r+'/'+n
        if os.path.islink(p): continue
        h=open(p,'rb').read(4)
        if h in(b'\xca\xfe\xba\xbe',b'\xca\xfe\xba\xbf'): run('llvm-lipo-18',p,'-thin','arm64','-output',p+'.t'); os.chmod(p+'.t',os.stat(p).st_mode); os.replace(p+'.t',p)
if os.path.exists(C+'Resources/discord_game_sdk.dylib'): os.remove(C+'Resources/discord_game_sdk.dylib')
Image.open(IK).convert('RGBA').save(C+'Resources/gs.icns'); [os.remove(C+'Resources/'+n) for n in('Vita3K.icns','Assets.car') if os.path.exists(C+'Resources/'+n)]
i=plistlib.load(open(C+'Info.plist','rb')); i.pop('CFBundleIconName',None)
i.update(CFBundleName=N,CFBundleDisplayName=N,CFBundleIconFile='gs.icns',CFBundleVersion=VER,CFBundleShortVersionString=VER,NSHighResolutionCapable=True,LSApplicationCategoryType='public.app-category.games',LSSupportsGameMode=True,GCSupportsControllerUserInteraction=True,
 NSCameraUsageDescription='Dipakai hanya kalau game PS Vita Anda memakai kamera.',NSMicrophoneUsageDescription='Dipakai hanya kalau game PS Vita Anda memakai mikrofon.',NSHumanReadableCopyright='© 2027 Hamza Agung Sedayu. Vita3K, GPL-2.0-or-later.')
os.chmod(C+'Info.plist',0o644); plistlib.dump(i,open(C+'Info.plist','wb')); shutil.copy(LIS,C+'Resources/LISENSI GPL-2.0.txt'); shutil.rmtree(C+'_CodeSignature',ignore_errors=True)
run('/tmp/rc/rcodesign','sign',A); open(W+'mac/BACA DULU.txt','w').write(BACA)
z=O+'Gaming-Sanctuary-PS-Vita-Mac-Apple-Silicon.zip'; os.path.exists(z) and os.remove(z); subprocess.run(['zip','-qry9',z,N+'.app','BACA DULU.txt'],cwd=W+'mac',check=True)
# --- Windows
G=W+'win/'+N+'/'; shutil.copytree(D+'win',G); os.rename(G+'Vita3K.exe',G+N+'.exe'); [os.remove(G+n) for n in('hasil.tgz','layar.png') if os.path.exists(G+n)]; shutil.move(G+'COPYING.txt',G+'LISENSI GPL-2.0.txt'); open(G+'BACA DULU.txt','w',newline='\r\n').write(BACA)
z=O+'Gaming-Sanctuary-PS-Vita-Windows-64-bit.zip'; os.path.exists(z) and os.remove(z); subprocess.run(['zip','-qr9',z,N],cwd=W+'win',check=True)
print(subprocess.run(['ls','-la',O],capture_output=True,text=True).stdout)

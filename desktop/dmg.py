# Tanda tangan ad-hoc, zip untuk Get Update, dan DMG untuk pemasangan pertama. Hanya di Mac. dmg.py <arm64|x64>
import plistlib,subprocess as sp,os,shutil,sys,json
from ds_store import DSStore
a=sys.argv[1]; nm={'arm64':'Apple-Silicon','x64':'Intel'}[a]; V=json.load(open('app/package.json'))['version'].removesuffix('.0'); A=f'hasil/Gaming Sanctuary-darwin-{a}/Gaming Sanctuary.app'; f=A+'/Contents/Info.plist'; d=plistlib.load(open(f,'rb'))
for k in [k for k in d if k.startswith('NS') and k.endswith('UsageDescription')]: del d[k]
plistlib.dump(d,open(f,'wb'))
# mesin emulator ada di Resources, jadi --deep melewatinya: setiap Mach-O ditandatangani sendiri lebih dulu (disalin keluar agar tidak dianggap bundel)
for r,_,F in os.walk(A+'/Contents/Resources'):
    for n in F:
        q=os.path.join(r,n)
        if os.path.islink(q) or open(q,'rb').read(4) not in (b'\xcf\xfa\xed\xfe',b'\xca\xfe\xba\xbe',b'\xca\xfe\xba\xbf'): continue
        t='/tmp/gs-ttd-'+n; shutil.copy2(q,t); sp.check_call(['codesign','--force','--sign','-',t]); shutil.copyfile(t,q); sp.check_call(['codesign','--verify','--strict',t]); os.remove(t)
sp.check_call(['codesign','--force','--deep','--sign','-',A]); sp.check_call(['codesign','--verify','--deep','--strict',A]); os.makedirs('keluar',exist_ok=True)
sp.check_call(['ditto','-c','-k','--keepParent',A,f'keluar/Gaming-Sanctuary-{V}-Mac-{nm}.zip'])
S='isi_dmg'; shutil.rmtree(S,ignore_errors=True); os.makedirs(S); sp.check_call(['ditto',A,S+'/Gaming Sanctuary.app']); os.symlink('/Applications',S+'/Applications'); shutil.copy('BACA DULU.txt',S)
with DSStore.open(S+'/.DS_Store','w+') as s:
    s['.']['vSrn']=('long',1); s['.']['bwsp']={'ShowStatusBar':False,'ShowPathbar':False,'ShowToolbar':False,'ShowTabView':False,'ContainerShowSidebar':False,'ShowSidebar':False,'WindowBounds':'{{200, 200}, {620, 420}}','SidebarWidth':0}
    s['.']['icvp']={'viewOptionsVersion':1,'backgroundType':0,'backgroundColorRed':1.0,'backgroundColorGreen':1.0,'backgroundColorBlue':1.0,'gridOffsetX':0.0,'gridOffsetY':0.0,'gridSpacing':100.0,'arrangeBy':'none','showIconPreview':True,'showItemInfo':False,'labelOnBottom':True,'textSize':13.0,'iconSize':112.0,'scrollPositionX':0.0,'scrollPositionY':0.0}
    s['Gaming Sanctuary.app']['Iloc']=(165,150); s['Applications']['Iloc']=(455,150); s['BACA DULU.txt']['Iloc']=(310,310)
sp.check_call(['hdiutil','create','-volname','Gaming Sanctuary','-srcfolder',S,'-ov','-format','UDZO','-fs','HFS+',f'keluar/Gaming-Sanctuary-{V}-Mac-{nm}.dmg'])

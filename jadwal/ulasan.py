# Skor ulasan per konsol dari tabel ulasan artikel Wikipedia (CC BY-SA 4.0)
import re,collections,html,unicodedata
def nk(s): s=unicodedata.normalize('NFKD',s.lower().replace('&','and')); return re.sub(r'[^a-z0-9]','',''.join(c for c in s if not unicodedata.combining(c))) or s
CODE={'PlayStation 1':['ps','ps1','psx','psone','playstation','ps one'],'PlayStation 2':['ps2','playstation 2'],'PlayStation 3':['ps3','playstation 3'],'PlayStation 4':['ps4','playstation 4'],'PlayStation 5':['ps5','playstation 5'],'PSP':['psp','playstation portable'],'PlayStation Vita':['vita','psv','psvita','ps vita','playstation vita'],'NES':['nes','fc','famicom','nintendo entertainment system'],'SNES':['snes','sfc','super nes','super nintendo','super famicom'],'Nintendo 64':['n64','nintendo 64'],'GameCube':['ngc','gc','gcn','gamecube'],'Wii':['wii'],'Wii U':['wiiu','wii u'],'Nintendo Switch':['ns','nsw','switch','nintendo switch','nx'],'Nintendo Switch 2':['ns2','nsw2','switch 2','nintendo switch 2'],'Game Boy':['gb','game boy'],'Game Boy Color':['gbc','game boy color'],'Game Boy Advance':['gba','game boy advance'],'Nintendo DS':['ds','nds','nintendo ds'],'Nintendo 3DS':['3ds','n3ds','nintendo 3ds'],'Xbox':['xbox','xb','xbox (console)'],'Xbox 360':['x360','xbox360','xbox 360','360'],'Xbox One':['xone','xbo','xb1','xbox one','xboxone','xbone'],'Xbox Series X-S':['xsx','xsxs','xsx/s','xsxs','xbox series x/s','xbox series x','xss','xbsx','xbox series x and series s']}
C2={k:c for c,L in CODE.items() for k in L}
for k in 'pc win windows ms-dos dos mac osx macos linux lin sat saturn sega saturn|dc|dreamcast|smd|gen|genesis|mega drive|md|arc|arcade|ios|android|mob|mobile|amiga|ami|c64|st|atari st|gg|game gear|sms|master system|tg16|pce|tgcd|pcecd|scd|sega cd|32x|3do|jag|jaguar|lynx|ng|neo geo|ngage|n-gage|n-g|oculus|quest|psvr|psvr2|vr|stadia|std|droid|cd32|cdi|cd-i|zx|spec|cpc|bbc|a2|a2e|apple ii|msx|x68|ws|wonderswan|vb|virtual boy|xbla|psn|vc|wsc|ngpc|ap|ouya|web|flash|aii|fm7|pc98|tcd|gen/smd|gen smd|playdate|zeebo|gog|steam|osx|switch online|cd32|fds'.replace('pc win windows ms-dos dos mac osx macos linux lin sat saturn sega saturn','pc|win|windows|ms-dos|dos|mac|macos|linux|lin|sat|saturn|sega saturn').split('|'): C2.setdefault(k.strip(),'x')
OUT={'IGN':'IGN','GSpot':'GameSpot','GI':'Game Informer','Fam':'Famitsu','EuroG':'Eurogamer','EGM':'Electronic Gaming Monthly','Destruct':'Destructoid','NLife':'Nintendo Life','GameRev':'GameRevolution','GamePro':'GamePro','GameZone':'GameZone','GRadar':'GamesRadar+','GSpy':'GameSpy','Edge':'Edge','NWR':'Nintendo World Report','Allgame':'AllGame','NP':'Nintendo Power','NGen':'Next Generation','1UP':'1Up.com','PSQ':'Push Square','OPM':'Official U.S. PlayStation Magazine','OPMUK':'Official PlayStation Magazine (UK)','OPMAU':'Official PlayStation Magazine (AU)','HCG':'Hardcore Gamer','GT':'GameTrailers','CVG':'Computer and Video Games','JXV':'Jeuxvideo.com','SN':'Shacknews','OXM':'Official Xbox Magazine','VG':'VideoGamer.com','PSM':'PSM','XPlay':'X-Play','PALGN':'PALGN','RPGFan':'RPGFan','TG':'The Guardian','PCGUS':None,'PG':'Pocket Gamer','GInf':'Game Informer','TouchA':None,'VG247':'VG247','EZA':'Easy Allies','PureX':'Pure Xbox','WC':'Windows Central','ONM':'Official Nintendo Magazine','Poly':'Polygon','Joystiq':'Joystiq','Dtoid':'Destructoid','GMaster':'GamesMaster','TOT':'Total!','GRev':'GameRevolution','XG':None,'PSW':'Play','PLAY':'Play','GF':'GameFan','Game Players':'Game Players','GameFan':'GameFan','GPlayers':'Game Players','GMR':'GMR','GB':'Giant Bomb','CGM':None,'VGC':'Video Games Chronicle','Siliconera':'Siliconera','RPGamer':'RPGamer','TR':'TechRadar','GINFORMER':'Game Informer'}
LET={'a+':98,'a':95,'a-':91,'b+':88,'b':85,'b-':81,'c+':78,'c':75,'c-':71,'d+':68,'d':65,'d-':61,'f':40}
def block(x):
    m=re.search(r'\{\{\s*(?:video game (?:multiple console )?reviews?|vg ?reviews?|vgr)\b',x,re.I)
    if not m: return None
    i=j=m.start();d=0
    while j<len(x):
        if x.startswith('{{',j): d+=1;j+=2
        elif x.startswith('}}',j):
            d-=1;j+=2
            if d==0:break
        else: j+=1
    return x[i+2:j-2]
def params(b):
    b=re.sub(r'<!--.*?-->','',b,flags=re.S); b=re.sub(r'<ref[^>]*/\s*>','',b,flags=re.I); b=re.sub(r'<ref\b.*?</ref\s*>','',b,flags=re.S|re.I)
    b=re.sub(r'\{\{\s*(?:rating|stars?|rating-5|star rating)\s*\|\s*([\d.]+)\s*\|\s*([\d.]+)[^{}]*\}\}',r' \1/\2 ',b,flags=re.I); b=re.sub(r'\{\{\s*(?:rating-5|rating)\s*\|\s*([\d.]+)\s*\}\}',r' \1/5 ',b,flags=re.I)
    b=re.sub(r'\{\{\s*(?:nowrap|small|nobr|abbr|tooltip)\s*\|([^{}|]*)(?:\|[^{}]*)?\}\}',r'\1',b,flags=re.I)
    for _ in range(3): b=re.sub(r'\{\{\s*(?:ubl|unbulleted list|plainlist|flatlist|hlist|plain list)\s*\|([^{}]*)\}\}',lambda m:'\n'+m.group(1).replace('|','\n'),b,flags=re.I); b=re.sub(r'\{\{[^{}]*\}\}','',b)
    b=re.sub(r'\[\[(?:[^\]|]*\|)?([^\]|]*)\]\]',r'\1',b); b=html.unescape(b).replace('−','-').replace('–','-').replace('\xa0',' ').replace("'''",'').replace("''",'')
    P={}
    for s in b.split('|')[1:]:
        if '=' in s: k,v=s.split('=',1); P[k.strip()]=v.strip()
    return P
LAB='|'.join(sorted(map(re.escape,C2),key=len,reverse=True))
TOK=re.compile(r'(?P<br><br\s*/?>|\n|;)|(?P<sc>(?<![\d.])(\d+(?:\.\d+)?)\s*/\s*(\d+(?:\.\d+)?)(?![\d.]))|(?P<pc>(?<![\d.])(\d+(?:\.\d+)?)\s*%(?P<rec>\s*(?:recommend\w*|critics))?)|(?P<lab>(?<![\w])(?:'+LAB+r')(?![\w]))|(?P<let>(?<![\w])[A-DF][+-]?(?![\w.\'-]))|(?P<op>\()|(?P<cl>\))|(?P<co>:)|(?P<an>&|/|,|\band\b)',re.I)
def parse(v,default=None):
    """-> [(konsol|None|'x', nilai 0-100, rec?)]"""
    out=[];cur=set(default or ());pend=set();par=False;last=0;seg=0
    for m in TOK.finditer(v):
        g=m.lastgroup
        if m['br']: seg=len(out); pend=set(); cur=set(default or ()); par=False; continue
        if m['lab']:
            c=C2[m['lab'].lower()]
            if par and len(out)>last: # (PS) sesudah skor
                for q in range(last,len(out)): out[q][0].add(c)
            else: pend.add(c)
            continue
        if m['op']: par=True; continue
        if m['cl']: par=False; last=len(out) if out and out[-1][0] else last; continue
        s=None;rec=False
        if m['sc']:
            a,b=float(m[3]),float(m[4])
            if 0<b<=100 and a<=b and b in(4,5,6,10,11,12,20,25,30,35,40,50,60,100,15,7,8): s=a/b*100
            elif b==5 and a<=5: s=a*20
        elif m['pc']:
            s=float(m[6]); rec=bool(m['rec'])
            if s>100: s=None
        elif m['let'] and m['let'][0].isupper(): s=LET.get(m['let'].lower())
        if s is None: continue
        if pend: cur=set(pend); pend=set(); last=len(out)
        out.append([set(cur),s,rec])
    return out
def best(L,c,ok):
    A=[s for p,s,r in L if c in p]
    if not A and ok: A=[s for p,s,r in L if not p]
    return sum(A)/len(A) if A else None
def table(x):
    b=block(x)
    if not b: return None
    P=params(b); R=collections.defaultdict(list)
    for k,v in P.items():
        if not v or v.lower() in('true','yes','y'): continue
        m=re.match(r'^(MC|GR|OC|rev\d+Score|rev\d+|'+'|'.join(map(re.escape,OUT))+r')(?:_([A-Za-z0-9]+))?$',k)
        if not m: continue
        n,pl=m[1],m[2]; pr=None
        if pl:
            pr=C2.get(pl.lower(),'x')
        if re.match(r'rev\d+$',n) and not pl: continue
        if n.startswith('rev'):
            nm=re.sub(r'[\[\]\'"]|<[^>]+>','',P.get(re.match(r'rev\d+',n)[0],'')).strip(); 
            nm=next((o for o in set(OUT.values()) if o and nk(o)==nk(nm)),None)
            if not nm: continue
        elif n in OUT: nm=OUT[n]
        else: nm=n
        if nm:
            z=parse(v,[pr] if pr else None)
            if nm=='OC' and '%' in v: z=[[a,b,True] for a,b,_ in z]
            R[nm]+=z
    return R
def plats(x):
    # konsol yang disebut di kolom platform kotak info artikel
    m=re.search(r'\|\s*platforms?\s*=(.*?)(?=\n\s*\|\s*[a-z_ ]+=|\n\}\})',x,re.S|re.I); v=(m[1] if m else '').lower(); o=set()
    v=re.sub(r'<ref.*?(?:/>|</ref>)',' ',v,flags=re.S)
    for c,L in CODE.items():
        for k in L:
            if len(k)>2 and re.search(r'(?<![\w])'+re.escape(k)+r'(?![\w])(?!\s*(?:\d|color|advance|one|360|series|u\b|vita|portable|switch))',v) or (k in('ds','nintendo ds') and re.search(r'\bds\b',v)): o.add(c)
    return o
RATA=70.33 # rata-rata semua konsol, sama dengan yang dipakai database

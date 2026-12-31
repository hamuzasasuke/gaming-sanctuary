# Memperbarui docs/update/jadwal.json: Upcoming Release (tiap hari) dan nilai ulasan game baru (tiap minggu).
# Dijalankan GitHub Actions (jadwal.yml). Sumber: Steam (tanggal, sampul), Wikipedia (daftar rilis tahunan, tabel ulasan).
# python3 perbarui.py [nilai]   -> dengan "nilai", nilai ulasan ikut dihitung ulang
import json,re,sys,os,time,html,datetime,urllib.request,urllib.parse
from html.parser import HTMLParser
H=os.path.dirname(os.path.abspath(__file__))+'/'; OUT=H+'../docs/update/jadwal.json'; UA='GamingSanctuaryDB/1.0 (github.com/hamuzasasuke/gaming-sanctuary)'
kini=datetime.datetime.now(datetime.timezone.utc); HARI=kini.strftime('%Y-%m-%d'); BATAS=(kini+datetime.timedelta(days=900)).strftime('%Y-%m-%d')
def ambil(u,n=5):
    for k in range(n):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':UA}),timeout=40))
        except Exception as e:
            if k==n-1: raise
            time.sleep(8*(k+1)*(k+1))
q=urllib.parse.quote; nk=lambda s:re.sub(r'[^a-z0-9]','',re.sub(r'[®™©]','',s.lower()).replace('&','and').replace('×','x'))
WP='https://en.wikipedia.org/w/api.php?format=json&formatversion=2&maxlag=5&'
S=json.load(open(H+'keadaan.json')); A=S['akan']; LAMA=json.load(open(OUT)) if os.path.exists(OUT) else {}
# ---- Steam: sampul dan tanggal
def steam(ids):
    R={}
    for i in range(0,len(ids),40):
        z={'ids':[{'appid':x} for x in ids[i:i+40]],'context':{'language':'english','country_code':'US'},'data_request':{'include_assets':True,'include_release':True,'include_basic_info':True}}
        for it in ambil('https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?input_json='+q(json.dumps(z)))['response'].get('store_items',[]):
            if it.get('success')==1: R[it.get('appid') or it['id']]=it
        time.sleep(1)
    return R
def tgl(r):
    x=r.get('release',{}); t=x.get('steam_release_date'); return datetime.datetime.fromtimestamp(t,datetime.timezone.utc).strftime('%Y-%m-%d') if x.get('is_coming_soon') and t and not x.get('custom_release_date_message') and x.get('coming_soon_display','date_full')=='date_full' else ''
def isi(e,r):
    b=r.get('basic_info',{}); a=r.get('assets',{}).get('library_capsule','')
    if re.fullmatch(r'[\w/]{5,90}\.(jpg|png)',a): e['b']='A%d/%s'%(e['s'],a)
    for k,n in (('v','developers'),('p','publishers')):
        x=', '.join(y['name'] for y in b.get(n,[])[:2])
        if x: e[k]=x
def rapikan():
    R=steam([e['s'] for e in A if e.get('s')])
    for e in A:
        r=R.get(e.get('s'))
        if not r: continue
        isi(e,r); d=tgl(r)
        # tanggal di Steam berubah sejak terakhir dilihat: ikuti
        if e.get('sd') and d and d!=e['sd'] and d[5:]!='12-31':
            print('tanggal',e['t'],e['d'],'->',d); e['d']=d
        if d: e['sd']=d
def cari(t):
    L=ambil('https://store.steampowered.com/api/storesearch/?cc=us&l=en&term='+q(t))['items']; time.sleep(1.5); m=[x for x in L if nk(x['name'])==nk(t)]; return m[0]['id'] if m else 0
# ---- Wikipedia: "List of video games released in 20xx"
class Tab(HTMLParser):
    def __init__(s): super().__init__(); s.T=[]; s.st=[]; s.c=None; s.mati=0
    def handle_starttag(s,t,a):
        a=dict(a)
        if t=='table': s.st.append((s.c,[])); s.c=None
        elif not s.st: return
        elif t=='tr': s.st[-1][1].append([])
        elif t in('td','th') and s.st[-1][1]: s.c=[t,'',int(re.sub(r'\D','',a.get('rowspan','1')) or 1),int(re.sub(r'\D','',a.get('colspan','1')) or 1),'']; s.st[-1][1][-1].append(s.c)
        elif t in('sup','style','script'): s.mati+=1
        elif t=='br' and s.c: s.c[1]+=', '
        elif t=='a' and s.c and a.get('title') and not s.c[4] and 'redlink' not in a.get('href',''): s.c[4]=a['title']
    def handle_endtag(s,t):
        if t in('sup','style','script'): s.mati=max(0,s.mati-1)
        elif t=='table' and s.st: c,r=s.st.pop(); s.T.append(r); s.c=c
        elif t in('td','th') and s.st: s.c=None
    def handle_data(s,d):
        if s.c and not s.mati: s.c[1]+=d
def grid(r):
    G=[]; sisa={}
    for b in r:
        o=[]; k=0; it=iter(b); 
        while True:
            if sisa.get(k,(0,))[0]>0: n,c=sisa[k]; sisa[k]=(n-1,c); o.append(c); k+=1; continue
            c=next(it,None)
            if c is None: break
            for _ in range(min(c[3],20)): sisa[k]=(c[2]-1,c); o.append(c); k+=1
        G.append(o)
    return G
PL=[(r'\bNS2\b|Switch 2','Nintendo Switch 2'),(r'\bNS\b|Switch(?! 2)','Nintendo Switch'),(r'\bPS5\b','PlayStation 5'),(r'\bPS4\b','PlayStation 4'),(r'XBX/S|XBS|Series X','Xbox Series X-S'),(r'\bXBO\b|\bXB1\b|Xbox One','Xbox One'),(r'\bWIN\b|Windows','PC')]
URUT=['PlayStation 5','Nintendo Switch 2','Xbox Series X-S','PlayStation 4','Nintendo Switch','Xbox One','PC']
BLN='january february march april may june july august september october november december'.split()
def wiki(th):
    p=Tab(); p.feed((json.load(open(os.environ['GS_UJI']%th)) if os.environ.get('GS_UJI') else ambil(WP+'action=parse&prop=text&redirects=1&page=List_of_video_games_released_in_%d'%th))['parse']['text']); o=[]
    for r in p.T:
        G=grid(r); h=next((k for k,b in enumerate(G[:3]) if any(re.match('title',c[1].strip(),re.I) for c in b) and any(re.match('platform',c[1].strip(),re.I) for c in b)),-1)
        if h<0: continue
        N=[c[1].strip().lower() for c in G[h]]; f=lambda w:next((k for k,x in enumerate(N) if x.startswith(w)),-1); it,ip,ig,iv,iu,ij=f('title'),f('platform'),f('genre'),f('developer'),f('publisher'),f('type')
        for b in G[h+1:]:
            if len(b)<=max(it,ip): continue
            w=[re.sub(r'\s+',' ',c[1]).strip() for c in b]; k=re.match(r'([a-z]+) (\d{1,2})(?!\d)(.*)$',w[0].lower()); m=BLN.index(k[1])+1 if k and k[1] in BLN else 0; d=k and (0,k[2])
            if not m or not d or re.search(r'\((JP|KR|CN|AS|TW|CHN|KOR|JPN)\b[^)]*\)',w[0]+w[it]+w[ip],re.I) or ij>=0 and re.search(r'early access|expansion|season|limited|episod',w[ij],re.I): continue
            w[it]=re.sub(r'\s*\((WW|NA|EU|PAL|US|EN)[^)]*\)$','',w[it]).strip()
            c={n for x,n in PL if re.search(x,w[ip])}
            if not c-{'PC'} or not w[it]: continue
            try: d=datetime.date(th,m,int(d[1])).isoformat()
            except ValueError: continue
            x=lambda k:re.sub(r'(, )+',', ',re.sub(r'\[.*?\]','',w[k])).strip(' ,') if 0<=k<len(w) else ''
            o.append({'t':w[it],'d':d,'c':[n for n in URUT if n in c],'g':x(ig),'v':x(iv),'p':x(iu),'w':b[it][4]})
    return o
def temukan():
    J={}; [J.setdefault(nk(e['t']),[]).append(e) for e in A]; baru=0
    for th in (kini.year,kini.year+1):
        try: L=wiki(th)
        except Exception as x: print('Wikipedia',th,x); continue
        print('Wikipedia',th,len(L),'baris')
        TG={}; [TG.setdefault(nk(x['t']),set()).add(x['d']) for x in L] # satu judul bisa punya beberapa tanggal (konsol dan PC)
        for x in L:
            if not HARI<x['d']<BATAS: continue
            E=J.get(nk(x['t']),[]); e=next((z for z in E if set(z['c'])&set(x['c'])),None)
            if e:
                if x['w']: e.setdefault('w',x['w'])
                if e.get('wd') and e['wd'] in TG[nk(x['t'])] or e['d'] in TG[nk(x['t'])]: e.setdefault('wd',e['d'])
                elif e.get('wd') and e['wd']!=x['d']: print('tanggal',e['t'],e['d'],'->',x['d']); e['d']=x['d']
                if e.get('wd') not in TG[nk(x['t'])]: e['wd']=x['d']
                e['c']=[n for n in URUT if n in set(e['c'])|({*x['c']} if len(E)==1 else set())]; continue
            if baru>=60: continue
            x['wd']=x['d']; baru+=1
            try: x['s']=cari(x['t'])
            except Exception: pass
            if not x.get('s'): x.pop('s',None)
            A.append(x); J.setdefault(nk(x['t']),[]).append(x); print('baru',x['d'],x['t'])
def sampulWiki():
    L=[e for e in A if not e.get('b') and e.get('w')]
    for i in range(0,len(L),40):
        D=ambil(WP+'action=query&redirects=1&prop=pageimages&piprop=original&pilicense=any&titles='+q('|'.join(e['w'] for e in L[i:i+40])))['query']; al={x['from']:x['to'] for x in D.get('normalized',[])+D.get('redirects',[])}; P={p['title']:p.get('original',{}).get('source','') for p in D.get('pages',[])}
        for e in L[i:i+40]:
            t=e['w']
            for _ in range(3): t=al.get(t,t)
            m=re.fullmatch(r'https://upload\.wikimedia\.org/wikipedia/(en|commons)/(\w/\w\w/[^?]+\.(?:jpe?g|png|webp))',P.get(t,'').split('?')[0],re.I)
            if m: e['b']='W'+m[1][0]+urllib.parse.unquote(m[2])
        time.sleep(1)
# ---- nilai ulasan game baru
def nilai():
    import ulasan; P=json.load(open(H+'pantau.json')); B=(kini-datetime.timedelta(days=400)).strftime('%Y-%m-%d'); P=[p for p in P if B<=p[2]<=HARI]; T={}; [T.setdefault(p[1],[]).append(p) for p in P]; J=list(T); O={}; WT={'MC':4,'GR':3,'OC':3}; K=3; M=ulasan.RATA; art=0
    for i in range(0,len(J),40):
        try: D=ambil(WP+'action=query&redirects=1&prop=revisions&rvprop=content&rvslots=main&titles='+q('|'.join(J[i:i+40])))['query']
        except Exception as x: print('ulasan',i,x); continue
        al={x['from']:x['to'] for x in D.get('normalized',[])+D.get('redirects',[])}; X={p['title']:p['revisions'][0]['slots']['main']['content'] for p in D.get('pages',[]) if p.get('revisions')}
        for t in J[i:i+40]:
            u=t
            for _ in range(3): u=al.get(u,u)
            x=X.get(u,'')
            if not re.search(r'\{\{\s*infobox video ?game',x,re.I) or nk(re.sub(r'\s*\(.*?\)$','',u))!=nk(t): continue
            r=ulasan.table(x); pl=ulasan.plats(x)
            if not r: continue
            art+=1
            for c,_,d,lama,n0,asli in T[t]: # asli=0: port game lama, hanya nilai yang menyebut konsolnya yang dipakai
                if c not in pl: continue
                qn={}; rec=0
                for n,L in r.items():
                    if n=='OC':
                        z=ulasan.best([l for l in L if l[2]],c,bool(asli)); rec=round(z) if z else 0; L=[l for l in L if not l[2]]
                    z=ulasan.best(L,c,bool(asli))
                    if z is not None: qn[n]=round(z)
                w=sum(WT.get(n,1) for n in qn)
                if w<4 or len(qn)<2 or len(qn)<n0: continue
                sc=round((sum(WT.get(n,1)*s for n,s in qn.items())+K*M)/(w+K)*10)
                if sc==lama and len(qn)==n0: continue
                O['|'.join((c,t,d))]=[sc,qn.get('MC',0),qn.get('GR',0),qn.get('OC',0),rec]+[y for n,s in sorted(qn.items(),key=lambda z:-z[1]) if n not in WT for y in (n,s)]
        time.sleep(1.5)
    print('ulasan:',len(J),'judul,',art,'artikel,',len(O),'nilai baru'); return O if art else None
for f in (rapikan,temukan,rapikan,sampulWiki):
    try: f()
    except Exception as x: print(f.__name__,'gagal:',repr(x)[:200])
A[:]=sorted((e for e in A if e['d']>=HARI),key=lambda e:(e['d'],e['t'].lower())); N=LAMA.get('nilai',{})
if 'nilai' in sys.argv: N=nilai() or N
B=[[e['d'],e['t'],e['c'],e.get('g',''),e.get('v',''),e.get('p',''),e.get('b','')] for e in A]
assert len(B)>=10 or not LAMA,'daftar terlalu pendek, tidak disimpan'
json.dump(S,open(H+'keadaan.json','w'),ensure_ascii=False,indent=0)
if B==LAMA.get('akan') and N==LAMA.get('nilai',{}): print('tidak ada perubahan')
else: json.dump({'fmt':'gsjadwal1','ver':max(int(kini.strftime('%Y%m%d%H')),LAMA.get('ver',0)+1),'akan':B,'nilai':N},open(OUT,'w'),ensure_ascii=False,separators=(',',':')); print('disimpan',len(B),'game,',len(N),'nilai')

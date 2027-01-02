# Pengaturan lengkap: setiap mesin harus memberikan daftar setelannya. setelan.py <folder mesin>
import sys,os,json,subprocess,tempfile,glob
M=os.path.abspath(sys.argv[1]); H=os.path.dirname(os.path.abspath(__file__)); MIN={'melondsds':60,'ppsspp':50,'mupen64plus_next':60,'flycast':60,'dolphin':80,'azahar':25,'pcsx2':60,'rpcs3':80}; buruk=0
for c,n in MIN.items():
    f=glob.glob(f'{M}/inti/{c}_libretro.*')[0]; D=tempfile.mkdtemp(); r=subprocess.run([M+('/gs-mesin.exe' if os.name=='nt' else '/gs-mesin'),'--opsi',f,D,'0',H+'/../contoh/nds/contoh.nds' if c=='melondsds' else ''],capture_output=True,cwd=D,timeout=90); t=r.stdout.decode('utf8','replace'); k=0
    try: k=len(json.loads(t[t.rindex('{"k":['):].splitlines()[0])['o'])
    except Exception as e: print(c,'GALAT',repr(e)[:150],r.returncode,r.stderr[-300:])
    print('setelan',c,k,flush=True); buruk+=k<n
print('GAGAL' if buruk else 'LULUS'); sys.exit(buruk)

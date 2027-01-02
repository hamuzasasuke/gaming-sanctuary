# KosmicKrisp: penggerak Vulkan dari Mesa untuk Mac Apple Silicon dengan macOS 26 ke atas, sama seperti yang dipakai RPCS3 resmi.
# penggerak-kk.py <folder mesin>: menyusun <folder mesin>/kk. Paketnya dari conda-forge, sidiknya dikunci. gs-mesin di folder ini menemukan pemuat Vulkan di tempat MoltenVK biasanya berada.
import sys,os,io,json,shutil,zipfile,tarfile,hashlib,urllib.request
import zstandard
P=[('mesa-kosmickrisp-26.3.3-hc6f5022_0','2fd11d298229d0a7875160d7a360f867f56074b988e247258ef43c71c79ce246',['libvulkan_kosmickrisp.dylib']),
('libvulkan-loader-1.4.370.0-he2592e3_0','2320e55ffff6703b155f41793cfbf49b59b8e0a90d32140907ab03ecdd8f80fa',['libvulkan.1.dylib']),
('spirv-tools-2026.5-h0f53146_0','8bdc6e63fb1cdeeafb327717919bf9c5438ca2529f173672c99fb0b008f3f7d1',['libSPIRV-Tools.dylib']),
('libexpat-2.11.0-h367fcd6_0','d65a925b2a1c9356d37ee9417ff6e03bf31b91dfb0c3dc519ca5948488b17305',['libexpat.1.dylib']),
('libzlib-1.3.2-hd9a3630_4','0e4f1c06ab6a229b88e87ae0bb0359303cd6ee0d61e26bdeb93fd63e4c321d6e',['libz.1.dylib']),
('zstd-1.6.0-hc9dc16f_0','b16003e36dbfc224fc06e0e789e70a8d17e97872d5b0f2dae9092d3a5394a875',['libzstd.1.dylib']),
('libcxx-22.1.8-h55c6f16_1','03966d2a3b8e314421fc775af491b8c844ae0288532191cd89d0603f7a22381b',['libc++.1.dylib'])]
M=sys.argv[1]; K=M+'/kk'; shutil.rmtree(K,ignore_errors=True); os.makedirs(K+'/Frameworks/MoltenVK.framework')
for n,h,F in P:
    for k in range(4):
        try: b=urllib.request.urlopen(f'https://conda.anaconda.org/conda-forge/osx-arm64/{n}.conda',timeout=180).read(); break
        except Exception as e: print(n,e); assert k<3
    assert hashlib.sha256(b).hexdigest()==h,n; z=zipfile.ZipFile(io.BytesIO(b)); p=[x for x in z.namelist() if x.startswith('pkg-')][0]
    t=tarfile.open(fileobj=io.BytesIO(zstandard.ZstdDecompressor().stream_reader(z.open(p)).read())); A={m.name:m for m in t.getmembers()}
    for f in F:
        m=A['lib/'+f]
        while m.issym(): m=A[os.path.normpath('lib/'+m.linkname)]
        o=K+'/Frameworks/MoltenVK.framework/MoltenVK' if f=='libvulkan.1.dylib' else K+'/'+f; open(o,'wb').write(t.extractfile(m).read()); os.chmod(o,0o755)
json.dump({'file_format_version':'1.0.1','ICD':{'library_path':'./libvulkan_kosmickrisp.dylib','api_version':'1.4.363'}},open(K+'/kk.json','w')); shutil.copy(M+'/gs-mesin',K+'/gs-mesin'); os.chmod(K+'/gs-mesin',0o755); print('kk',os.listdir(K))

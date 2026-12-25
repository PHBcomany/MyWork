import zipfile,struct,sys
z=zipfile.ZipFile(sys.argv[1]); d=z.read('AndroidManifest.xml')
def u16(o): return struct.unpack_from('<H',d,o)[0]
def u32(o): return struct.unpack_from('<I',d,o)[0]
# string pool
o=8; assert u16(o)==1
n=u32(o+8); fl=u32(o+16); so=u32(o+20); S=[]
for i in range(n):
    p=o+so+u32(o+28+4*i)
    if fl&0x100:
        p+=1 if d[p]<128 else 2
        l=d[p]; p+=1
        if l>=128: l=((l&127)<<8)|d[p]; p+=1
        S.append(d[p:p+l].decode('utf8','replace'))
    else:
        l=u16(p); p+=2; S.append(d[p:p+2*l].decode('utf-16le','replace'))
o+=u32(o+4); R=[]
while o<len(d):
    t=u16(o); sz=u32(o+4)
    if t==0x180: R=[u32(o+8+4*i) for i in range((sz-8)//4)]
    if t==0x102:
        nm=S[u32(o+20)]; ac=u16(o+28); A={}
        for i in range(ac):
            a=o+36+20*i; k=S[u32(a+4)]; r=u32(a+8); ty=d[a+15]; v=u32(a+16)
            A[k]=S[r] if r!=0xffffffff else (v if ty in(16,17,18) else hex(v))
        if nm in('manifest','uses-sdk','application','activity'): print(nm,{k:A[k] for k in A if k in('versionCode','versionName','package','minSdkVersion','targetSdkVersion','debuggable','screenOrientation','configChanges','label','name')})
    o+=sz

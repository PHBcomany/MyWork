import re,sys
def rules(f):
    s=open(f,encoding='utf-8').read(); t='\n'.join(re.findall(r'<style[^>]*>(.*?)</style>',s,re.S)); t=re.sub(r'/\*.*?\*/','',t,flags=re.S); out=[]
    def walk(t,pre=''):
        i=0;n=len(t)
        while i<n:
            j=t.find('{',i)
            if j<0: break
            sel=t[i:j].strip(); d=1;k=j+1
            while k<n and d:
                if t[k]=='{': d+=1
                elif t[k]=='}': d-=1
                k+=1
            body=t[j+1:k-1]
            if sel.startswith('@media') or sel.startswith('@supports'): walk(body,sel)
            elif sel.startswith('@'): pass
            else: out.append((pre,sel,body.strip()))
            i=k
    walk(t); return out
a=set(rules(sys.argv[1])); b=rules(sys.argv[2]); new=[r for r in b if r not in a]
with open(sys.argv[3],'w',encoding='utf-8') as f:
    for p,s,x in new: f.write((p+'{' if p else '')+s+'{'+x+'}'+('}' if p else '')+'\n')
print(len(new),'новых правил')

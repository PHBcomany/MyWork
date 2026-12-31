# grad.py <файл> : градиенты, которых не понимает браузер 2018 года (две остановки подряд у одного цвета, conic-gradient)
import re,sys
s=open(sys.argv[1],encoding='utf-8').read(); n=0
for m in re.finditer(r'(repeating-)?(linear|radial|conic)-gradient\(',s):
    i=m.end(); d=1
    while d and i<len(s) and i-m.end()<900:
        c=s[i]; d+=c=='('; d-=c==')'; i+=1
    t=s[m.end():i-1]; parts=[]; q='';d=0
    for c in t:
        if c==','and d==0: parts.append(q.strip()); q=''; continue
        d+=c=='('; d-=c==')'; q+=c
    parts.append(q.strip()); bad=m.group(2)=='conic'
    for p in parts[0 if not re.match(r'^(to |circle|ellipse|closest|farthest|[\d.\-]+(deg|px|%|turn)|at )',parts[0]) else 1:]:
        if re.search(r'\s-?[\d.]+(px|%|deg|em)?\s+-?[\d.]+(px|%|deg|em)$',' '+re.sub(r'\([^()]*\)','()',p)): bad=True
    if bad: n+=1; print(s.count('\n',0,m.start())+1, s[max(0,m.start()-50):i].replace('\n',' ')[:330])
print('найдено',n)

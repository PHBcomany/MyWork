# mkfin.py <game> <куда> : страница как в пакете: three.js рядом, сетевых шрифтов нет
import re,sys
g=open(sys.argv[1],encoding='utf-8').read()
g,n=re.subn(r'<script src="https://cdnjs[^"]*three\.min\.js"></script>','<script src="three.min.js"></script>',g); assert n==1
g=g.replace('<head>','<head><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">',1)
g,n=re.subn(r'<link rel="preconnect" href="https://fonts\.googleapis\.com">\s*<link href="https://fonts\.googleapis\.com[^>]*>','',g); assert n==1
i=g.rindex('\n}\n</script>'); g=g[:i]+"\nwindow.dgOn=1;"+g[i:] if 'window.dgOn=1' not in g else g
open(sys.argv[2],'w',encoding='utf-8').write(g); print('ok',len(g))

# dpack.py <папка снимков> <лист.webp> <b64> [ширина клетки] [качество] [проверка.png] : лист картинок каталога 8x6
import sys,base64
from PIL import Image
import re
src,out,b64=sys.argv[1:4];W=int(sys.argv[4]) if len(sys.argv)>4 else 128;Q=int(sys.argv[5]) if len(sys.argv)>5 else 80
H=round(W*100/128)
s=open('/tmp/qa/town/src47/decor_d.js',encoding='utf-8').read()
i=s.index('const DECO={');K=re.findall(r'^ (\w+):\{s:',s[i:],re.M)+['t%d'%n for n in range(8)]
sheet=Image.new('RGBA',(W*8,H*6),(0,0,0,0))
for n,k in enumerate(K):
    im=Image.open(f'{src}/{k}.png').convert('RGBA')
    # у прозрачного холста цвет уже умножен на прозрачность
    a=im.resize((W,H),Image.LANCZOS)
    sheet.paste(a,((n%8)*W,(n//8)*H))
sheet.save(out,'WEBP',quality=Q,method=6,alpha_quality=80)
d=open(out,'rb').read();open(b64,'w').write(base64.b64encode(d).decode());print(len(K),sheet.size,len(d))
if len(sys.argv)>6:
    bg=Image.new('RGBA',sheet.size,(58,45,66,255));bg.alpha_composite(Image.open(out).convert('RGBA'));bg.convert('RGB').save(sys.argv[6])

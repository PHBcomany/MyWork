# grid.py <префикс> <выход.jpg> имя,имя,... [ширина клетки] [колонок]
import sys
from PIL import Image
p,o,ns=sys.argv[1:4];W=int(sys.argv[4]) if len(sys.argv)>4 else 960;C=int(sys.argv[5]) if len(sys.argv)>5 else 2
ims=[Image.open(f'{p}_{n}.png').convert('RGB') for n in ns.split(',')]
H=round(W*ims[0].height/ims[0].width);R=(len(ims)+C-1)//C
g=Image.new('RGB',(W*C,H*R))
for i,a in enumerate(ims):g.paste(a.resize((W,H),Image.LANCZOS),((i%C)*W,(i//C)*H))
g.save(o,quality=86);print(g.size)

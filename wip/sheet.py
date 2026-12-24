import sys
from PIL import Image
pre,out,names=sys.argv[1],sys.argv[2],sys.argv[3].split(',')
cols=int(sys.argv[4]) if len(sys.argv)>4 else 2
W,H=640,360
rows=(len(names)+cols-1)//cols
im=Image.new('RGB',(W*cols,H*rows))
for i,n in enumerate(names):
    im.paste(Image.open(f'{pre}_{n}.png').convert('RGB').resize((W,H),Image.LANCZOS),((i%cols)*W,(i//cols)*H))
im.save(out)

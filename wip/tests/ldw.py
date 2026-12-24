import sys,glob
from PIL import Image
fs=sorted(sum([glob.glob('/tmp/qa/town/lw_%s_*.jpg'%n) for n in sys.argv[1].split(',')],[]))
C=3;W,H=640,400;im=Image.new('RGB',(W*C,H*((len(fs)+C-1)//C)))
for i,f in enumerate(fs): im.paste(Image.open(f),(i%C*W,i//C*H))
im.save('/tmp/qa/town/lw.jpg',quality=88);print([f.split('lw_')[1] for f in fs])

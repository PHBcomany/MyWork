from PIL import Image
import os,sys
out=sys.argv[1];fs=[f for f in sys.argv[2:] if os.path.exists('/tmp/qa/town/'+f)]
ims=[Image.open('/tmp/qa/town/'+f).convert('RGB') for f in fs];w,h=ims[0].size;n=(len(ims)+1)//2;o=Image.new('RGB',(2*(w+6),n*(h+6)),(255,255,255))
for i,im in enumerate(ims): o.paste(im,(i%2*(w+6),i//2*(h+6)))
o.save(out);print(fs)

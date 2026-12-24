import sys,os
from PIL import Image
fl=sys.argv[1].split(',')
W=Image.new('RGB',(1208,342*len(fl)))
for r,f in enumerate(fl):
    for c,k in enumerate('ab'):
        q=f'/tmp/qa/town/ld_{f}{k}.jpg'
        if os.path.exists(q): W.paste(Image.open(q).resize((602,338)),(c*606,r*342))
W.save('/tmp/qa/town/ld.jpg',quality=88)

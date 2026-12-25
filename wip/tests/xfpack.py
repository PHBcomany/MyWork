# xfpack.py: рисунки окна переноса обрезаются по краям, уменьшаются и попадают в стили игры строкой
from PIL import Image
import base64,io,sys
D='/tmp/qa/v48/pic/';css='';tot=0;prev=Image.new('RGB',(1100,330),(33,25,40));x=6
for k,(w,h) in {'pc':(330,276),'ph':(330,276),'wifi':(520,270),'file':(330,270)}.items():
    im=Image.open(D+k+'.png').convert('RGBA');b=im.getchannel('A').point(lambda v:255 if v>6 else 0).getbbox();im=im.crop(b);r=min((w-4)/im.width,(h-4)/im.height);im=im.resize((round(im.width*r),round(im.height*r)),Image.LANCZOS)
    f=io.BytesIO();im.save(f,'WEBP',quality=84,method=6,alpha_quality=90);t=base64.b64encode(f.getvalue()).decode();tot+=len(t);css+='.x-%s{background-image:url(data:image/webp;base64,%s)}\n'%(k,t);print(k,im.size,len(f.getvalue()));prev.paste(im,(x,10),im);x+=im.width+14
open('/tmp/qa/town/src48/xfpic.css','w').write(css);prev.save('/tmp/qa/v48/pic/p.jpg',quality=90);print('всего',tot)

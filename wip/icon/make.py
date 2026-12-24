# из рисунков bg.png и fg.png собирает значки для Android и Windows и заставку
from PIL import Image, ImageDraw, ImageFilter
import os
R='/home/user/build/'
bg=Image.open('/tmp/icon/bg.png').convert('RGBA');fg=Image.open('/tmp/icon/fg.png').convert('RGBA')
# мягкая тень под рыцарем и затемнение книзу
def shade(im):
    w,h=im.size;sh=Image.new('RGBA',(w,h),(0,0,0,0));a=fg.getchannel('A').filter(ImageFilter.GaussianBlur(26));sh.paste((8,4,20,190),(0,0),a);im.alpha_composite(sh);im.alpha_composite(fg);return im
full=shade(bg.copy())
grad=Image.new('L',(1,1536));
for y in range(1536): grad.putpixel((0,y),max(0,min(235,int((y-820)*.62))) if y>820 else 0)
grad=grad.resize((1536,1536));dark=Image.new('RGBA',(1536,1536),(10,6,20,255));full.paste(dark,(0,0),grad)
c=full.crop((256,256,1280,1280));c.save('/tmp/icon/mix.png')
def rounded(im,rad):
    m=Image.new('L',im.size,0);ImageDraw.Draw(m).rounded_rectangle((0,0,im.size[0]-1,im.size[1]-1),rad,fill=255);o=im.copy();o.putalpha(m);return o
def circle(im):
    m=Image.new('L',im.size,0);ImageDraw.Draw(m).ellipse((0,0,im.size[0]-1,im.size[1]-1),fill=255);o=im.copy();o.putalpha(m);return o
sq=rounded(c,190);ro=circle(c)
res=R+'android-src/res/'
for d,k in(('mdpi',1),('hdpi',1.5),('xhdpi',2),('xxhdpi',3),('xxxhdpi',4)):
    p=res+'mipmap-'+d;os.makedirs(p,exist_ok=True)
    sq.resize((int(48*k),)*2,Image.LANCZOS).save(p+'/ic_launcher.png');ro.resize((int(48*k),)*2,Image.LANCZOS).save(p+'/ic_launcher_round.png')
    full.resize((int(108*k),)*2,Image.LANCZOS).convert('RGB').save(p+'/ic_launcher_full.png')
os.makedirs(R+'build',exist_ok=True);sq.resize((512,512),Image.LANCZOS).save(R+'build/icon.png')
o=Image.new('RGB',(1024+300,1024),(230,230,230));o.paste(c.convert('RGB'),(0,0));y=10
for s in(192,96,72,48): t=sq.resize((s,s),Image.LANCZOS);o.paste(t,(1040,y),t);y+=s+14
t=ro.resize((192,192),Image.LANCZOS);o.paste(t,(1040,y),t);o.save('/tmp/icon/prev.png')

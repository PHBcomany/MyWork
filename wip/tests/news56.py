# картинка «Что нового» для версии 56
from PIL import Image, ImageDraw, ImageFont
W=1600; M=24; G=14; bg=(20,16,26); F='/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf'
fb=lambda s:ImageFont.truetype(F%'-Bold',s); fr=lambda s:ImageFont.truetype(F%'',s)
c=Image.new('RGB',(W,7000),bg); d=ImageDraw.Draw(c); y=20
d.text((M,y),'Данженс, версия 56',font=fb(40),fill='white'); t='новый класс Некромант и новый интерфейс'; d.text((W-M-d.textlength(t,font=fr(21)),y+17),t,font=fr(21),fill=(200,190,215)); y+=68
S='/tmp/qa/w56/news/'
def op(f,box=None):
    i=Image.open(f if f[0]=='/' else S+f).convert('RGB'); return i.crop(box) if box else i
def head(a,b):
    global y
    d.text((M,y),a,font=fb(27),fill=(255,204,110)); w=d.textlength(a,font=fb(27)); d.text((M+w+22,y+7),b,font=fr(19),fill=(200,190,215)); y+=46
def tag(x,yy,t,col=(52,40,66)):
    w=d.textlength(t,font=fb(17)); d.rectangle((x+8,yy+8,x+8+w+22,yy+42),fill=col); d.text((x+19,yy+14),t,font=fb(17),fill='white')
def fit(i,w,h):
    r=max(w/i.width,h/i.height); j=i.resize((max(w,round(i.width*r)),max(h,round(i.height*r))),Image.LANCZOS if r<1 else Image.BICUBIC); a=(j.width-w)//2; b=(j.height-h)//2; return j.crop((a,b,a+w,b+h))
def row(L,h,ws=None,low=0):
    global y
    n=len(L); T=W-2*M-G*(n-1); ws=ws or [1]*n; s=sum(ws); x=M
    for k,(i,t) in enumerate(L):
        w=int(T*ws[k]/s); c.paste(fit(i,w,h),(x,y))
        if t: tag(x,y+(h-50 if low else 0),t)
        x+=w+G
    y+=h+G
exec(open('/tmp/qa/news56_rows.py',encoding='utf-8').read())
y+=4; c=c.crop((0,0,W,y)); c.save('/tmp/qa/w56/chto-novogo.jpg',quality=86,optimize=True); print(c.size)

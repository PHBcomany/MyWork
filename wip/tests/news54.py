# картинка «Что нового» для версии 54
from PIL import Image, ImageDraw, ImageFont
W=1600; M=24; G=14; bg=(17,20,38); F='/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf'
fb=lambda s:ImageFont.truetype(F%'-Bold',s); fr=lambda s:ImageFont.truetype(F%'',s)
c=Image.new('RGB',(W,5200),bg); d=ImageDraw.Draw(c); y=20
d.text((M,y),'Данженс, версия 54: ваш список',font=fb(38),fill='white'); t='таланты, питомцы, живой двор и танки'; d.text((W-M-d.textlength(t,font=fr(20)),y+16),t,font=fr(20),fill=(190,196,215)); y+=78
S='/tmp/qa/w54u/'
def op(f,box=None):
    i=Image.open(f if f[0]=='/' else S+f)
    if i.mode=='RGBA':
        b=Image.new('RGBA',i.size,(44,36,66,255)); b.alpha_composite(i); i=b
    i=i.convert('RGB'); return i.crop(box) if box else i
def head(a,b):
    global y
    d.text((M,y),a,font=fb(27),fill=(255,204,110)); w=d.textlength(a,font=fb(27)); d.text((M+w+22,y+7),b,font=fr(19),fill=(190,196,215)); y+=46
def tag(x,yy,t,col=(64,54,84)):
    w=d.textlength(t,font=fb(17)); d.rounded_rectangle((x+8,yy+8,x+8+w+22,yy+42),9,fill=col); d.text((x+19,yy+14),t,font=fb(17),fill='white')
def fit(i,w,h):
    r=max(w/i.width,h/i.height); j=i.resize((max(w,round(i.width*r)),max(h,round(i.height*r))),Image.LANCZOS if r<1 else Image.BICUBIC); a=(j.width-w)//2; b=(j.height-h)//2; return j.crop((a,b,a+w,b+h))
def row(L,h,ws=None):
    global y
    n=len(L); T=W-2*M-G*(n-1); ws=ws or [1]*n; s=sum(ws); x=M
    for k,(i,t) in enumerate(L):
        w=int(T*ws[k]/s); c.paste(fit(i,w,h),(x,y))
        if t: tag(x,y,t)
        x+=w+G
    y+=h+G
N='news/'
head('Свои таланты у каждого класса','по 18 на класс, все меняют бой. Прежние очки вернулись, «Промысла» больше нет')
row([(op(N+'fx_0.png'),'Воин: Неукротимый вихрь'),(op(N+'fx_1.png'),'Паладин: Светлый покров'),(op(N+'fx_2.png'),'Маг: Звездопад'),(op(N+'fx_3.png'),'Жрец: Преображение')],262)
row([(op(N+'a/fx_4.png'),'Охотник: Град стрел'),(op(N+'fx_5.png'),'Бафер: Апофеоз'),(op(N+'a/fx_6.png'),'Ассасин: Чума'),(op(N+'fx_7.png'),'Друид: Пробуждение леса')],262)
row([(op(N+'tal.png'),None)],720); y+=14
head('Шесть питомцев, у каждого пять окрасов','кто пойдёт с вами, решаете вы. Погибший в подземелье исчезает навсегда')
row([(op(N+'pets_free.png'),None),(op(N+'petwin.png'),None)],470,[1,1])
row([(op(N+'coats.png'),None)],int((W-2*M)*op(N+'coats.png').height/op(N+'coats.png').width)); y+=14
head('Двор, где всё работает','корову подоить, яйца собрать, грядку полить, рыбок покормить, на ковре отдохнуть')
row([(op(N+'milk.png'),None),(op(N+'beds2.png'),None),(op(N+'pond.png'),None)],330); y+=14
head('Танки держат врагов на себе','воин и паладин: кнопка «Вызов», на компьютере клавиша X')
row([(op(N+'taunt_0_1.png'),'Воин'),(op(N+'taunt_1_1.png'),'Паладин')],480); y+=6
c=c.crop((0,0,W,y)); c.save('/tmp/qa/w54u/chto-novogo.jpg',quality=86,optimize=True); print(c.size)

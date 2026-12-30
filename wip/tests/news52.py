from PIL import Image, ImageDraw, ImageFont
W=1600; M=24; G=14; bg=(17,20,38); F='/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf'
fb=lambda s:ImageFont.truetype(F%'-Bold',s); fr=lambda s:ImageFont.truetype(F%'',s)
c=Image.new('RGB',(W,4200),bg); d=ImageDraw.Draw(c); y=20
d.text((M,y),'Данженс, версия 52',font=fb(38),fill='white'); t='ваши пожелания от 26 и 28 декабря'; d.text((W-M-d.textlength(t,font=fr(20)),y+16),t,font=fr(20),fill=(190,196,215)); y+=78
S='/tmp/qa/w52/'
def op(f,box=None):
    i=Image.open(f if f[0]=='/' else S+f).convert('RGB'); return i.crop(box) if box else i
def head(a,b):
    global y
    d.text((M,y),a,font=fb(27),fill=(255,204,110)); w=d.textlength(a,font=fb(27)); d.text((M+w+22,y+7),b,font=fr(19),fill=(190,196,215)); y+=46
def tag(x,yy,t,col=(64,54,84)):
    w=d.textlength(t,font=fb(17)); d.rounded_rectangle((x+8,yy+8,x+8+w+22,yy+42),9,fill=col); d.text((x+19,yy+14),t,font=fb(17),fill='white')
def row(L,h,ws=None):
    global y
    n=len(L); T=W-2*M-G*(n-1); ws=ws or [1]*n; s=sum(ws); x=M
    for k,(i,t) in enumerate(L):
        w=int(T*ws[k]/s); r=max(w/i.width,h/i.height); j=i.resize((max(w,round(i.width*r)),max(h,round(i.height*r))),Image.LANCZOS if r<1 else Image.BICUBIC); a=(j.width-w)//2; b=(j.height-h)//2; c.paste(j.crop((a,b,a+w,b+h)),(x,y))
        if t: tag(x,y,t,(28,92,52) if t.startswith('Стало') else (64,54,84))
        x+=w+G
    y+=h+G
head('Дом где угодно во дворе','участок 1500 золота, дом 1200. Место и вид выбираете вы, дом можно перенести или перестроить')
row([(op('f1_06.png',(22,22,945,525)),None),(op('f1_09.png',(150,45,768,420)),'Дом строится на ваших глазах')],400)
K=(200,20,765,345); row([(op('k0_1front.png',K),'Фахверковый дом'),(op('k1_1front.png',K),'Бревенчатый терем'),(op('k2_1front.png',K),'Каменная усадьба')],300); y+=16
head('Любую постройку можно перенести','огороды, загоны, костёр и мастерские переезжают бесплатно, вместе с грядками и зверями')
row([(op('win/win_build.png',(0,18,1024,730)),None),(op('a_mouse_2ghost.png',(120,30,1040,690)),'Мышью или пальцем')],480); y+=16
head('Обмен с другом','подойдите к другу в столице и нажмите «Обменяться»: вещи, золото, ресурсы и еда')
row([(op('trd3/t1card.png',(330,60,1010,500)),'Друг предлагает обмен'),(op('trd3/t2a.png',(145,62,930,658)),None)],575); y+=10
c=c.crop((0,0,W,y)); c.save('/tmp/qa/w52/chto-novogo.jpg',quality=86,optimize=True); print(c.size)

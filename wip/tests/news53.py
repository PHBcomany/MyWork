from PIL import Image, ImageDraw, ImageFont
W=1600; M=24; G=14; bg=(17,20,38); F='/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf'
fb=lambda s:ImageFont.truetype(F%'-Bold',s); fr=lambda s:ImageFont.truetype(F%'',s)
c=Image.new('RGB',(W,4200),bg); d=ImageDraw.Draw(c); y=20
d.text((M,y),'Данженс, версия 53: арена',font=fb(38),fill='white'); t='бои с ботами и с друзьями'; d.text((W-M-d.textlength(t,font=fr(20)),y+16),t,font=fr(20),fill=(190,196,215)); y+=78
S='/tmp/qa/w53/'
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
def row(L,h,ws=None):
    global y
    n=len(L); T=W-2*M-G*(n-1); ws=ws or [1]*n; s=sum(ws); x=M
    for k,(i,t) in enumerate(L):
        w=int(T*ws[k]/s); r=max(w/i.width,h/i.height); j=i.resize((max(w,round(i.width*r)),max(h,round(i.height*r))),Image.LANCZOS if r<1 else Image.BICUBIC); a=(j.width-w)//2; b=(j.height-h)//2; c.paste(j.crop((a,b,a+w,b+h)),(x,y))
        if t: tag(x,y,t)
        x+=w+G
    y+=h+G
head('Настоящая арена в столице','распорядитель Ратмир ждёт рядом с порталом: 1 на 1, 2 на 2, 5 на 5 и 10 на 10')
row([(op('news/w5_1.png',(0,20,1600,570)),'10 на 10')],534)
row([(op('news/p5_7_c0_3.png'),None),(op('news/p2_5_c6_1.png'),None)],430); y+=14
head('Рейтинг и шесть лиг','за победы золото, печати и опыт. Силы почти равны: вещи дают не больше 12 %')
row([(op('help/win.png',(100,38,1002,582)),None),(op('news/res5_11_c0.png',(358,40,922,502)),None)],540,[1.36,1]); y+=14
head('Бой с друзьями','по Wi‑Fi или по коду. Стороны выбираете сами, пустые места займут боты')
row([(op('news/lob/5_sbor2.png',(28,40,934,500)),None),(op('news/npc_0.png',(300,96,800,470)),'Ратмир и гонг у портала')],440,[1.55,1]); y+=14
head('Кубок арены для двора','открывается с серебряной лиги и с каждой новой лигой становится богаче')
row([(op('cup/liga%d.png'%k),n) for k,n in zip(range(1,6),['Серебро','Золото','Платина','Алмаз','Легенда'])],292); y+=8
head('Сумка исправлена','иконки больше не застревают на экране, а надетую вещь можно просто вытащить в сумку'); y+=6
c=c.crop((0,0,W,y)); c.save('/tmp/qa/w53/chto-novogo.jpg',quality=86,optimize=True); print(c.size)

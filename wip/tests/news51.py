from PIL import Image, ImageDraw, ImageFont
W=1600; M=24; G=14; bg=(17,20,38); F='/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf'
fb=lambda s:ImageFont.truetype(F%'-Bold',s); fr=lambda s:ImageFont.truetype(F%'',s)
c=Image.new('RGB',(W,4200),bg); d=ImageDraw.Draw(c); y=20
d.text((M,y),'Данженс, версия 51',font=fb(38),fill='white'); t='ваши пожелания от 26, 28 и 30 декабря'; d.text((W-M-d.textlength(t,font=fr(20)),y+16),t,font=fr(20),fill=(190,196,215)); y+=78
S='/tmp/qa/shots51/'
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
head('Друг на любом расстоянии','игры соединяются напрямую через Интернет: отправьте код сообщением, сервер и оплата не нужны')
row([(op('fart/3_invite.png'),'Вы зовёте друга'),(op('fart/4_reply.png'),'Друг отвечает своим кодом')],460); y+=16
head('Бой с боссом','босс закрывается щитом, а опоры питают его ритуал: разбейте их, пока время не вышло')
B=(320,214,820,548); row([(op('r10_2щит.jpg',B),'Каменные обелиски'),(op('r30_3бью.jpg',B),'Морозные'),(op('r40_2щит.jpg',B),'Жаровни')],350); row([(op('r60_2щит.jpg',B),'Теневые'),(op('r80_2щит.jpg',B),'Поющие кристаллы'),(op('r10_6печать.jpg',B),'Печать рока: 30% здоровья')],350); y+=16
head('Свиток возврата','8 секунд чтения, удар или шаг его прерывает. Домой попадают все, кто стоит в круге, до пяти героев')
row([(op('rz_0_1читает.jpg',(620,300,1600,870)),'Чтение'),(op('rz_7_2столб.jpg',(620,300,1600,870)),'Возвращение')],430); y+=16
head('Герой или героиня','пол выбирается при создании и меняется в окне «Внешность». Имена классов меняются вместе с ним')
row([(op('s/a_big.png'),None)],640); y+=16
head('100 уровней, 29 новых талантов, руны и эликсиры','опыт медленнее, талант раз в три уровня, новые рецепты')
row([(op('l/pc_1.jpg',(0,0,1200,700)),None),(op('c/pc3_5руны.jpg',(40,30,960,560)),None)],440); y+=16
head('Кнопки способностей на телефоне','значки теперь ровные и цветные')
row([(op('rd/mb_now50f.png',(780,260,1280,720)),'Было'),(op('rd/mba_0.png'),'Стало: воин'),(op('rd/mba_2.png'),'Стало: маг'),(op('rd/mba_4.png'),'Стало: охотник')],340); y+=10
c=c.crop((0,0,W,y)); c.save('/tmp/qa/shots51/chto-novogo.jpg',quality=86,optimize=True); print(c.size)

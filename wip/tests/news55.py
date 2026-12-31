# картинка «Что нового» для версии 55
from PIL import Image, ImageDraw, ImageFont
W=1600; M=24; G=14; bg=(17,20,38); F='/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf'
fb=lambda s:ImageFont.truetype(F%'-Bold',s); fr=lambda s:ImageFont.truetype(F%'',s)
c=Image.new('RGB',(W,6000),bg); d=ImageDraw.Draw(c); y=20
d.text((M,y),'Данженс, версия 55: ваш список',font=fb(38),fill='white'); t='комнаты онлайн, все таланты, причёски, крафт'; d.text((W-M-d.textlength(t,font=fr(20)),y+16),t,font=fr(20),fill=(190,196,215)); y+=78
S='/tmp/qa/w55/news/'
def op(f,box=None):
    i=Image.open(f if f[0]=='/' else S+f).convert('RGB'); return i.crop(box) if box else i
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
def hair(f,names,ttl):
    # лист hair55s: столбцы причёски, строки лицо, бок, спина. Берём лицо и спину
    global y
    i=op(f); n=len(names); s=i.width//n; w=(W-2*M-(n-1)*6)//n; x=M
    for k,nm in enumerate(names):
        for q,r in enumerate((0,2)):
            a=i.crop((k*s+42,r*s+(22 if r==0 else 6),k*s+42+200,r*s+(22 if r==0 else 6)+188)); a=fit(a,w,int(w*.94)); c.paste(a,(x,y+q*int(w*.94)))
        fs=15
        while d.textlength(nm,font=fb(fs))>w-4: fs-=1
        tw=d.textlength(nm,font=fb(fs)); d.text((x+(w-tw)/2,y+2*int(w*.94)+6),nm,font=fb(fs),fill='white'); x+=w+6
    d.text((M,y+2*int(w*.94)+6),'',font=fb(12)); y+=2*int(w*.94)+36
head('Комнаты онлайн','один создал комнату, её видят все, кто сейчас в игре. Вход одной кнопкой, до 10 героев')
row([(op('r/960x600_1_kartochka_vse.png',(340,136,1600,916)),None),(op('r/960x600_2_spisok.png',(396,74,1524,1126)),None)],560,[1.62,1]); y+=14
head('Все таланты на вершине','уровень до 150, очко раз в 3 уровня и подарки на 100 и 150: открываются все 51')
row([(op('tal.png',(110,24,2450,1130)),None)],int((W-2*M)*1106/2340)); y+=14
head('22 причёски, лысой головы больше нет','11 мужских и 11 женских, длинные хвосты и косы качаются на бегу')
hair('hm.png',['Короткая','Чёлка','Зачёс назад','Кудри','Длинные','Длинный хвост','Косы воина','Викинг','Дреды','Узел самурая','Ирокез'],'')
hair('hf.png',['Пикси','Каре','Волны','До пояса','Высокий хвост','Два хвоста','Пучки','Коса','Коса на плече','Коса венком','Пучок'],''); y+=14
head('Смешанный крафт','310 рецептов вместо 213: из двух зелий большое, из двух рун одна двойная, из двух блюд обед')
row([(op('w_alch_x_potB_1280.png',(376,210,2184,1230)),None),(op('w_insc_x_runeB_1280.png',(376,210,2184,1230)),None)],int((W-2*M-G)/2*1020/1808)); y+=14
head('Арена','герой больше не парит над полом')
row([(op('b54.png',(62,402,926,812)),'Было'),(op('b55.png',(62,402,926,812)),'Стало')],365); y+=6
c=c.crop((0,0,W,y)); c.save('/tmp/qa/w55/chto-novogo.jpg',quality=86,optimize=True); print(c.size)

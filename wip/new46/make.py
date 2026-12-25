from PIL import Image, ImageDraw, ImageFont
D='/tmp/qa/new46/'; W=1600; P=24; G=14
F=lambda s,b=1: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf'%('-Bold' if b else ''),s)
rows=[]
def strip(h): im=Image.new('RGB',(W,h),(18,14,26)); rows.append(im); return im,ImageDraw.Draw(im)
def head(t,s=None,h=64):
    im,d=strip(h); d.text((P,16),t,font=F(28),fill=(255,205,110))
    if s: d.text((P+d.textlength(t,font=F(28))+22,24),s,font=F(19,0),fill=(200,190,215))
def tag(im,x,y,t,new):
    d=ImageDraw.Draw(im); f=F(18); w=d.textlength(t,font=f)+22
    d.rounded_rectangle((x,y,x+w,y+32),8,fill=(34,92,52) if new else (70,60,84)); d.text((x+11,y+5),t,font=f,fill=(255,255,255))
def pic(n,box,w,h): return Image.open(D+n+'.png').convert('RGB').crop(box).resize((w,h),Image.LANCZOS)
im,d=strip(84); d.text((P,20),'Данженс, версия 46',font=F(38),fill=(255,255,255))
head('Новые предметы подземелий','у каждой из восьми глубин свои',56)
a=Image.open(D+'props.png').convert('RGB'); k=(W-2*P)/a.width; a=a.resize((W-2*P,round(a.height*k)),Image.LANCZOS); im,d=strip(a.height+G); im.paste(a,(P,0))
head('Те же места: было и стало','кадры из настоящих подземелий',60)
w=(W-2*P-G)//2; h=round(w*.56); ch=round(960*h/w)
S=[('f_0','h_0','Склеп, этаж 42',0),('e_3','g_3','Ледяные пещеры, этаж 23',20),('f_1','h_1','Глубины теней, этаж 52',30),('e_0','g_0','Первые пещеры, этаж 2',10)]
for o,n,t,y0 in S:
    im,d=strip(h+G)
    for i,s in enumerate((o,n)): x=P+i*(w+G); im.paste(pic(s,(0,y0,960,y0+ch),w,h),(x,0)); tag(im,x+8,8,('Было','Стало')[i],i)
    f=F(17,0); tw=d.textlength(t,font=f)+20; d.rounded_rectangle((P+8,h-38,P+8+tw,h-8),8,fill=(18,14,26)); d.text((P+18,h-34),t,font=f,fill=(230,222,242))
head('Спуск на следующий этаж и портал столицы',None,60)
q=(W-2*P-3*G)//4; hq=round(q*.82); im,d=strip(hq+G)
for i,(n,b,t) in enumerate([('e_1',(330,60,330+390,60+320),'Было'),('g_1',(330,60,330+390,60+320),'Стало'),('cap45',(330,20,330+390,20+320),'Было'),('cap46',(300,20,300+390,20+320),'Стало')]): x=P+i*(q+G); im.paste(pic(n,b,q,hq),(x,0)); tag(im,x+8,8,t,i%2)
head('Герой уходит сам','по ступеням вниз, а в портал его втягивает вихрь',60)
for K in (['ls_0','ls_2','ls_4','ls_5'],['lp_0','lp_1','lp_2','lp_5']):
    im,d=strip(hq+G)
    for i,n in enumerate(K): x=P+i*(q+G); im.paste(pic(n,(330,130,330+440,130+361),q,hq),(x,0)); d.rounded_rectangle((x+8,8,x+38,38),8,fill=(18,14,26)); d.text((x+17,12),str(i+1),font=F(18),fill=(255,205,110))
strip(10)
H=sum(r.height for r in rows); out=Image.new('RGB',(W,H)); y=0
for r in rows: out.paste(r,(0,y)); y+=r.height
out.save(D+'chto-novogo.jpg',quality=88); print(out.size); out.resize((W//2,H//2),Image.LANCZOS).save(D+'cn_s.jpg',quality=85)

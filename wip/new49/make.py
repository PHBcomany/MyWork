# картинка «Что нового» версии 49. Снимки nw_*.jpg делает news.sh
from PIL import Image, ImageDraw, ImageFont
D='/tmp/qa/new49/'; W=1600; P=24; G=14; BG=(16,20,38)
F=lambda s,b=1: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf'%('-Bold' if b else ''),s)
rows=[]
def strip(h): im=Image.new('RGB',(W,h),BG); rows.append(im); return im,ImageDraw.Draw(im)
def head(t,s=None,h=60):
    im,d=strip(h); d.text((P,14),t,font=F(28),fill=(255,205,110))
    if s:
        x=P+d.textlength(t,font=F(28))+22; e=x+d.textlength(s,font=F(19,0)); assert e<W-P,(t,e); d.text((x,22),s,font=F(19,0),fill=(196,206,228))
def tag(im,x,y,t,new=1):
    d=ImageDraw.Draw(im); f=F(18); w=d.textlength(t,font=f)+22
    d.rounded_rectangle((x,y,x+w,y+32),8,fill=(34,92,52) if new else (70,60,84)); d.text((x+11,y+5),t,font=f,fill=(255,255,255))
def note(im,x,y,h,t,mw=9999):
    d=ImageDraw.Draw(im); f=F(17,0); w=d.textlength(t,font=f)+20; assert w<=mw-16,(t,w,mw); d.rounded_rectangle((x+8,y+h-38,x+8+w,y+h-8),8,fill=BG); d.text((x+18,y+h-34),t,font=f,fill=(232,236,248))
def cut(path,box,w,h,fy=.5):
    a=Image.open(path).convert('RGB'); a=a.crop(tuple(round(v*(a.width if i%2==0 else a.height)) for i,v in enumerate(box))) if box else a; k=max(w/a.width,h/a.height); a=a.resize((round(a.width*k),round(a.height*k)),Image.LANCZOS); x=(a.width-w)//2; y=round((a.height-h)*fy); return a.crop((x,y,x+w,y+h))
def cap(d,x,h,t,mw): assert d.textlength(t,font=F(17,0))<=mw,(t,d.textlength(t,font=F(17,0)),mw); d.text((x+4,h+8),t,font=F(17,0),fill=(228,234,246))
im,d=strip(84); d.text((P,20),'Данженс, версия 49',font=F(38),fill=(255,255,255)); t='праздник идёт с 20 декабря по 14 января'; d.text((W-P-d.textlength(t,font=F(21,0)),36),t,font=F(21,0),fill=(196,206,228))
# 1. салют
w=W-2*P; h=round(w*720/1552); im,d=strip(h+G); im.paste(cut(D+'nw_fw.jpg',None,w,h),(P,0)); note(im,P,0,h,'Новый год в столице: соберите семь шаров, и на ёлке загорится звезда')
# 2. что делать
head('Чем заняться','всё это общее для ваших героев и видно друзьям по сети')
w=(W-2*P-2*G)//3; h=round(w*.72); im,d=strip(h+38)
for i,(n,b,t) in enumerate((('nw_frost.jpg',None,'Подарок от Деда Мороза каждый день'),('nw_map.jpg',(.0,.0,1,1),'Семь шаров: ищите по кругам на карте'),('nw_throw.jpg',None,'Снежки: клавиша Q или кнопка «Снежок»'))):
    x=P+i*(w+G); im.paste(cut(D+n,b,w,h),(x,0)); cap(d,x,h,t,w)
# 3. шапка и двор
head('Шапка остаётся навсегда, двор тоже зимний','шапка появится в «Облике брони» у всех героев')
w1=round((W-2*P-2*G)*.30); w2=(W-2*P-2*G-w1)//2; h=round(w2*.62); im,d=strip(h+38)
im.paste(cut(D+'nw_hat.jpg',None,w1,h),(P,0)); cap(d,P,h,'Красная, синяя и зелёная',w1)
for i,(n,t) in enumerate((('nw_yard_d.jpg','Двор днём'),('nw_yard_n.jpg','Двор ночью'))):
    x=P+w1+G+i*(w2+G); im.paste(cut(D+n,None,w2,h),(x,0)); cap(d,x,h,t,w2)
# 4. останется после праздника
head('Останется и после праздника','герой за домом больше не прячется под крышей, а столица рисуется легче для видеокарты')
w=(W-2*P-G)//2; h=round(w*.42); im,d=strip(h+G)
for i,n in enumerate(('nw_back48.jpg','nw_back49.jpg')):
    x=P+i*(w+G); im.paste(cut(D+n,None,w,h),(x,0)); tag(im,x+8,8,('Было','Стало')[i],i)
strip(10)
H=sum(r.height for r in rows); out=Image.new('RGB',(W,H)); y=0
for r in rows: out.paste(r,(0,y)); y+=r.height
out.save(D+'chto-novogo.jpg',quality=88); print(out.size); out.resize((W//2,H//2),Image.LANCZOS).save(D+'cn_s.jpg',quality=85)

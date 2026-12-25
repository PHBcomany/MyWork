from PIL import Image, ImageDraw, ImageFont
D='/tmp/qa/new47/'; V='/tmp/qa/v47/'; W=1600; P=24; G=14; BG=(18,14,26)
F=lambda s,b=1: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf'%('-Bold' if b else ''),s)
rows=[]
def strip(h): im=Image.new('RGB',(W,h),BG); rows.append(im); return im,ImageDraw.Draw(im)
def head(t,s=None,h=64):
    im,d=strip(h); d.text((P,16),t,font=F(28),fill=(255,205,110))
    if s:
        x=P+d.textlength(t,font=F(28))+22; assert x+d.textlength(s,font=F(19,0))<W-P,(t,x+d.textlength(s,font=F(19,0))); d.text((x,24),s,font=F(19,0),fill=(200,190,215))
def tag(im,x,y,t,new=1):
    d=ImageDraw.Draw(im); f=F(18); w=d.textlength(t,font=f)+22
    d.rounded_rectangle((x,y,x+w,y+32),8,fill=(34,92,52) if new else (70,60,84)); d.text((x+11,y+5),t,font=f,fill=(255,255,255))
def note(im,x,y,h,t):
    d=ImageDraw.Draw(im); f=F(17,0); w=d.textlength(t,font=f)+20; d.rounded_rectangle((x+8,y+h-38,x+8+w,y+h-8),8,fill=BG); d.text((x+18,y+h-34),t,font=f,fill=(230,222,242))
def cut(path,box,w,h):
    a=Image.open(path).convert('RGB').crop(box); k=max(w/a.width,h/a.height); a=a.resize((round(a.width*k),round(a.height*k)),Image.LANCZOS); x=(a.width-w)//2; y=(a.height-h)//2; return a.crop((x,y,x+w,y+h))
im,d=strip(84); d.text((P,20),'Данженс, версия 47',font=F(38),fill=(255,255,255))
# 1. поход с пройденного этажа и вдвоём
head('Поход с любого пройденного этажа','новое окно камня подземелий: видно, докуда дошёл герой и где друзья',56)
w=(W-2*P-G)//2; h=round(w*632/900); im,d=strip(h+G)
for i,(n,t) in enumerate([('gw/pc_mid.png','Герой дошёл до 27-го этажа'),('gw/pc_mate.png','К другу на его этаж одной кнопкой')]):
    x=P+i*(w+G); im.paste(cut(V+n,(190,44,1090,676),w,h),(x,0))
head('Подземелье вдвоём','друг видит приглашение, одинаковый выбор ведёт обоих в одно место',60)
h=round(w*.462); im,d=strip(h+G)
im.paste(cut('/tmp/qa/run47/co6b_call.png',(0,0,844,390),w,h),(P,0)); im.paste(cut('/tmp/qa/run47/co6a_pair.png',(0,0,1100,508),w,h),(P+w+G,0)); note(im,P,0,h,'Лира вошла, Борис видит приглашение'); note(im,P+w+G,0,h,'Вдвоём на первом этаже')
# 2. карта
head('Большая карта','клавиша M или касание мини-карты. Собранная руда и травы исчезают с неё сразу',60)
q=(W-2*P-2*G)//3; h=round(q*664/1260); im,d=strip(h+G)
for i,(n,t) in enumerate([('map/pc_dun.png','Подземелье'),('map/pc_city.png','Столица'),('map/pc_home.png','Двор')]):
    x=P+i*(q+G); im.paste(cut(V+n,(53,13,1313,677),q,h),(x,0)); note(im,x,0,h,t)
# 3. слизь
head('Слизь больше не падает на спину','приседает и прыгает вперёд, столбик стоит на месте героя',56)
S=230; n=6; s=(W-2*P-(n-1)*G)//n
for f,K,new in (('sl46g.png',(0,1,3,6,8,10),0),('sl47g.png',(1,3,5,6,7,11),1)):
    a=Image.open(V+'foes/'+f).convert('RGB'); im,d=strip(s*3//4+G)
    for i,k in enumerate(K): c=a.crop((k%7*S,k//7*S,k%7*S+S,k//7*S+S)); c=c.crop((0,28,S,28+S*3//4)).resize((s,s*3//4),Image.LANCZOS); im.paste(c,(P+i*(s+G),0))
    tag(im,P+8,8,('Было','Стало')[new],new)
# 4. питомец
head('Питомец идёт у ноги и дерётся рядом','обходит стены, больше не прыгает к герою',56)
a=Image.open(V+'foes/pets.png').convert('RGB'); q4=(W-2*P-3*G)//4; h=round(q4*.75); im,d=strip(h+G)
for i,(c,r) in enumerate([(1,0),(1,1),(1,2),(1,3)]): im.paste(a.crop((c*440+60,r*340+30,c*440+60+380,r*340+30+285)).resize((q4,h),Image.LANCZOS),(P+i*(q4+G),0))
# 5. украшения
head('Украшения для дома','36 вещей, 8 трофеев и памятник герою за печати очага',60)
h=round(w*.6); im,d=strip(h+G)
for i,(n,t) in enumerate([('day_0.png','Двор днём'),('night_0.png','Тот же двор ночью')]): x=P+i*(w+G); im.paste(cut(D+n,(0,0,1200,750),w,h),(x,0)); note(im,x,0,h,t)
h=round(w*700/1080); im,d=strip(h+G); im.paste(cut(V+'w_1.png',(143,34,1223,734),w,h),(P,0)); im.paste(cut(D+'room_0.png',(120,20,1080,642),w,h),(P+w+G,0)); note(im,P+w+G,0,h,'Комната стала светлее, её тоже можно украсить')
strip(10)
H=sum(r.height for r in rows); out=Image.new('RGB',(W,H)); y=0
for r in rows: out.paste(r,(0,y)); y+=r.height
out.save(D+'chto-novogo.jpg',quality=88); print(out.size); out.resize((W//2,H//2),Image.LANCZOS).save(D+'cn_s.jpg',quality=85)

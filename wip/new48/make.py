from PIL import Image, ImageDraw, ImageFont
import sys
D='/tmp/qa/new48/'; W=1600; P=24; G=14; BG=(18,14,26)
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
    a=Image.open(path).convert('RGB'); a=a.crop(box) if box else a; k=max(w/a.width,h/a.height); a=a.resize((round(a.width*k),round(a.height*k)),Image.LANCZOS); x=(a.width-w)//2; y=(a.height-h)//2; return a.crop((x,y,x+w,y+h))
im,d=strip(84); d.text((P,20),'Данженс, версия 48',font=F(38),fill=(255,255,255))
# 1. перенос
head('Герой переходит с компьютера на телефон и обратно','по домашнему Wi‑Fi или через файл',56)
w=(W-2*P-G)//2; h=round(w*600/1060); im,d=strip(h+G+34)
im.paste(cut(D+'pc_home.png',None,w,h),(P,0)); d.text((P+4,h+8),'На компьютере: кнопка «Перенести героев» в списке героев',font=F(17,0),fill=(230,222,242))
im.paste(cut(D+'ph_pick.png',None,w,h),(P+w+G,0)); d.text((P+w+G+4,h+8),'На телефоне: отметьте, кого взять',font=F(17,0),fill=(230,222,242))
# 2. звери
head('Новый вид зверей','корова, овца, курица, кабан и медведь. Щиплют траву и смотрят на героя',60)
for n,new in (('beasts47.png',0),('beasts48.png',1)):
    a=Image.open(D+n).convert('RGB'); w1=W-2*P; h1=round(a.height*w1/a.width); im,d=strip(h1+(G if new else 6)); im.paste(a.resize((w1,h1),Image.LANCZOS),(P,0)); tag(im,P+8,8,('Было','Стало')[new],new)
h=round(w*640/1100); im,d=strip(h+G); im.paste(cut(D+'yard_a.jpg',None,w,h),(P,0)); im.paste(cut(D+'yard_b.jpg',None,w,h),(P+w+G,0)); note(im,P,0,h,'Загон: звери больше не проходят друг сквозь друга'); note(im,P+w+G,0,h,'Питомец у будки')
# 3. клавиатура
head('Клавиатура телефона не закрывает поле','имя героя, чат и адрес друга теперь видно, пока вы пишете',56)
h=round(w*.45); im,d=strip(h+G)
im.paste(cut(D+'kb_old.png',None,w,h),(P,0)); tag(im,P+8,8,'Было',0); im.paste(cut(D+'kb_new.png',None,w,h),(P+w+G,0)); tag(im,P+w+G+8,8,'Стало',1)
strip(10)
H=sum(r.height for r in rows); out=Image.new('RGB',(W,H)); y=0
for r in rows: out.paste(r,(0,y)); y+=r.height
out.save(D+'chto-novogo.jpg',quality=88); print(out.size); out.resize((W//2,H//2),Image.LANCZOS).save(D+'cn_s.jpg',quality=85)

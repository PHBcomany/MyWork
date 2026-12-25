from PIL import Image, ImageDraw, ImageFont
import re, os
D='/tmp/qa/new45/'; W=1600; P=24; G=14
F=lambda s,b=1: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf'%('-Bold' if b else ''),s)
rows=[]
def strip(h): im=Image.new('RGB',(W,h),(18,14,26)); rows.append(im); return im,ImageDraw.Draw(im)
def head(t,s=None,h=64):
    im,d=strip(h); d.text((P,16),t,font=F(28),fill=(255,205,110))
    if s: d.text((P+d.textlength(t,font=F(28))+22,24),s,font=F(19,0),fill=(200,190,215))
def tag(im,x,y,t,new):
    d=ImageDraw.Draw(im); f=F(18); w=d.textlength(t,font=f)+22
    d.rounded_rectangle((x,y,x+w,y+32),8,fill=(34,92,52) if new else (70,60,84)); d.text((x+11,y+5),t,font=f,fill=(255,255,255))
K=['slime','bat','goblin','wolf','spider','skel','shroom','shaman','bomb','toad','wraith','yeti','beetle','imp','hound','mummy','ghoul','shade','eye','treant','wasp','thorn','crysg','crawler','prism']
T=open('/tmp/qa/town/now45.html',encoding='utf-8').read(); i=T.index('const MOB={'); M=T[i:i+9000]
N={k:re.search(r"[\s,{]"+k+r":\{[^{}]*?n:'([^']+)'",M).group(1) for k in K}; print(N)
im,d=strip(84); d.text((P,20),'Данженс, версия 45',font=F(38),fill=(255,255,255))
head('25 новых врагов','под каждым маленькая картинка: каким он был раньше',56)
new=Image.open(D+'p45b.png').convert('RGB'); old=Image.open(D+'p44.png').convert('RGB'); c=(W-2*P-4*G)//5; q=96
for r in range(5):
    im,d=strip(c+q+(18 if r<4 else 6))
    for k in range(5):
        x=P+k*(c+G); b=(k*360,r*360,k*360+360,r*360+360); im.paste(new.crop(b).resize((c,c),Image.LANCZOS),(x,0))
        d.rectangle((x,c,x+c-1,c+q-1),fill=(32,26,44)); im.paste(old.crop((b[0]+20,b[1]+20,b[2]-20,b[3]-20)).resize((q,q),Image.LANCZOS),(x,c))
        f=F(19); L=N[K[r*5+k]]; L=[L] if d.textlength(L,font=f)<=c-q-22 else L.replace('-','- ').split(' '); L=[(s+'-' if s.endswith('-') and 0 else s) for s in L]
        d.rectangle((x,c+q-22,x+47,c+q-1),fill=(32,26,44)); d.text((x+6,c+q-21),'было',font=F(14,0),fill=(196,184,214))
        for i,s in enumerate(L): d.text((x+q+13,c+(36 if len(L)==1 else 24)+i*25),s,font=f,fill=(240,232,250))
head('В бою','кадры из настоящих подземелий',60)
w=(W-2*P-G)//2; h=round(w*.56)
S=[('sa_1',(230,60)),('sa_5',(230,60)),('sb_3',(130,40)),('sc_4',(150,30))]
for r in range(2):
    im,d=strip(h+G)
    for k in range(2):
        s,(x0,y0)=S[r*2+k]; a=Image.open(D+s+'.png').convert('RGB'); cw=860; ch=round(cw*h/w); x0=min(x0,a.width-cw); im.paste(a.crop((x0,y0,x0+cw,y0+ch)).resize((w,h),Image.LANCZOS),(P+k*(w+G),0))
dog=lambda v,s: Image.open(f'{D}dogs{v}.png').convert('RGB').crop((60,50,480,470)).resize((s,s),Image.LANCZOS)
two=os.path.exists(D+'and_old.png') and os.path.exists(D+'and_new.png')
head('Пёс' if not two else 'Пёс и старые телефоны','мягкая морда, пушистый хвост, ошейник с жетоном'+(' · на Android 2020 года меню больше не съезжает' if two else ''),60)
if two:
    s=300; im,d=strip(s+P); 
    for i,v in enumerate((44,45)): im.paste(dog(v,s),(P+i*(s+G),0)); tag(im,P+i*(s+G)+8,8,('Было','Стало')[i],i)
    x=P+2*(s+G); w2=(W-P-x-G)//2
    for i,v in enumerate(('old','new')): a=Image.open(f'{D}and_{v}.png').convert('RGB'); hh=round(a.height*w2/a.width); a=a.resize((w2,hh),Image.LANCZOS); y=(s-hh)//2+18; im.paste(a,(x+i*(w2+G),y)); tag(im,x+i*(w2+G),y-40,('Было','Стало')[i],i)
else:
    s=420; im,d=strip(s+P)
    for i,v in enumerate((44,45)): im.paste(dog(v,s),(P+i*(s+G),0)); tag(im,P+i*(s+G)+8,8,('Было','Стало')[i],i)
H=sum(r.height for r in rows); out=Image.new('RGB',(W,H)); y=0
for r in rows: out.paste(r,(0,y)); y+=r.height
out.save(D+'chto-novogo.jpg',quality=88); print(out.size)

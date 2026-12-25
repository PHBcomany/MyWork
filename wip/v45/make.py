from PIL import Image, ImageDraw, ImageFont
D='/tmp/qa/town/'; W=1600; P=24; G=16
F=lambda s,b=1: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf'%('-Bold' if b else ''),s)
rows=[]
def strip(h): im=Image.new('RGB',(W,h),(18,14,26)); rows.append(im); return im,ImageDraw.Draw(im)
def tag(im,x,y,t,new,s=20):
    d=ImageDraw.Draw(im); f=F(s); w=d.textlength(t,font=f)+24
    d.rounded_rectangle((x,y,x+w,y+s+14),8,fill=(34,92,52) if new else (70,60,84)); d.text((x+12,y+5),t,font=f,fill=(255,255,255))
im,d=strip(84); d.text((P,20),'Образец: враги в стиле нового героя',font=F(38),fill=(255,255,255))
for a,t,n in (('cmpO_44','Было',0),('cn2_36','Стало',1)):
    a=Image.open(f'{D}{a}.png').convert('RGB'); a=a.resize((W-2*P,round(a.height*(W-2*P)/a.width)),Image.LANCZOS); h=a.height-120; im,d=strip(h+G); im.paste(a.crop((0,80,a.width,80+h)),(P,0)); tag(im,P+12,12,t,n,24)
im,d=strip(64); d.text((P,16),'Вблизи',font=F(28),fill=(255,205,110)); d.text((P+140,24),'три врага для примера, остальные 22 будут нарисованы так же',font=F(19,0),fill=(200,190,215))
cw=(W-2*P-2*G)//3; im,d=strip(cw+G+44)
for i,(nm,k) in enumerate((('Скелет','A'),('Гоблин','B'),('Волк','C'))):
    s=Image.open(f'{D}f{k}.png').convert('RGB'); c=s.width; n,o=s.crop((0,0,c,c)),s.crop((0,c,c,2*c)); x=P+i*(cw+G); im.paste(n.resize((cw,cw),Image.LANCZOS),(x,0))
    q=round(cw*.35); L=int(c*.04); w=int(c*(.88 if k=='A' else .76)); T=int(c*(.08 if k=='A' else .18)); im.paste(o.crop((L,T,L+w,T+w)).resize((q,q),Image.LANCZOS),(x+cw-q-8,cw-q-8)); d.rectangle((x+cw-q-9,cw-q-9,x+cw-8,cw-8),outline=(120,106,140),width=2); tag(im,x+cw-q-2,cw-q-2,'Было',0,14); d.text((x+4,cw+8),nm,font=F(24),fill=(255,255,255))
H=sum(r.height for r in rows); out=Image.new('RGB',(W,H)); y=0
for r in rows: out.paste(r,(0,y)); y+=r.height
out.save('/tmp/qa/v45/obrazec-vragi.jpg',quality=90); print(out.size)

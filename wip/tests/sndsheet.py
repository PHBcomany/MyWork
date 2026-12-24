import sys,json,numpy as np
from PIL import Image,ImageDraw,ImageFont
out=sys.argv[1];d=np.fromfile(out+'.pcm',dtype=np.int16).astype(np.float32)/16384;names=json.load(open(out+'.json'));R=24000
W,Hh=300,150;cols=5;rows=(len(names)+cols-1)//cols;im=Image.new('RGB',(cols*W,rows*(Hh+16)),(12,12,18));dr=ImageDraw.Draw(im);f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',11)
win=np.hanning(1024)
for k,n in enumerate(names):
    a=int((.2+k*2.4)*R);x=d[a:a+int(2.3*R)];pk=np.abs(x).max();r=np.sqrt((x[:len(x)//240*240]**2).reshape(-1,240).mean(1));act=np.where(r>pk*.03)[0];L=(act[-1]+1)*.01 if len(act) else 0
    F=np.array([np.abs(np.fft.rfft(x[i:i+1024]*win)) for i in range(0,len(x)-1024,184)]).T
    fr=np.fft.rfftfreq(1024,1/R);cen=(F.sum(1)*fr).sum()/max(1e-9,F.sum());loud=np.sort(r)[-20:].mean()
    print(f'{n:14s} пик {pk:.2f}  громкость {loud:.3f}  длина {L:.2f} с  средняя частота {cen:.0f} Гц')
    lf=np.geomspace(40,11000,Hh);idx=np.clip((lf/fr[1]).astype(int),0,F.shape[0]-1);S=np.log10(F[idx][::-1]+1e-3);S=np.clip((S+1)/3,0,1);A=np.zeros((Hh,F.shape[1],3),np.uint8);A[...,0]=255*np.clip(S*1.6,0,1);A[...,1]=255*np.clip(S*1.6-.5,0,1);A[...,2]=255*np.clip(.25+S*.6-np.clip(S-.5,0,1),0,1)*(S>.02)
    X,Y=(k%cols)*W,(k//cols)*(Hh+16);im.paste(Image.fromarray(A).resize((W-4,Hh)),(X,Y+16));dr.text((X+3,Y+2),n,font=f,fill=(230,230,230))
im.save(out)

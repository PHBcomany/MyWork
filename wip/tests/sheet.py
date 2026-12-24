# sheet.py <out.jpg> <ширина> <колонок> файлы... : собрать кадры на один лист
import sys
from PIL import Image
out,w,c=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);L=[Image.open(f).convert('RGB') for f in sys.argv[4:]]
h=round(L[0].height*w/L[0].width);S=Image.new('RGB',(w*c,h*((len(L)+c-1)//c)))
for i,m in enumerate(L):S.paste(m.resize((w,h),Image.LANCZOS),((i%c)*w,(i//c)*h))
S.save(out,quality=88)

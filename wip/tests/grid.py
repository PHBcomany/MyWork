# grid.py <out.jpg> <столбцов> <ширина клетки> файлы…
import sys
from PIL import Image
out,c,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);F=[Image.open(f).convert('RGB') for f in sys.argv[4:]];h=round(F[0].height*w/F[0].width);r=(len(F)+c-1)//c;im=Image.new('RGB',(c*w,r*h))
for i,x in enumerate(F):im.paste(x.resize((w,h),Image.LANCZOS),((i%c)*w,(i//c)*h))
im.save(out,quality=88)

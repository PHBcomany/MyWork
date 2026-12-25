# airpack.py <снимок.png> [качество] : кладёт план столицы в игру (src47/cair.js)
import sys,base64,io
from PIL import Image
im=Image.open(sys.argv[1]).convert('RGB');b=io.BytesIO();im.save(b,'WEBP',quality=int(sys.argv[2]) if len(sys.argv)>2 else 45,method=6)
open('/tmp/qa/town/src47/cair.js','w',encoding='utf-8').write("// столица сверху: снимок из самой игры (tests/aerial.js и tests/airpack.py), границы в CAB\nconst CAIR='"+base64.b64encode(b.getvalue()).decode()+"';\n")
print(im.size,len(b.getvalue()))

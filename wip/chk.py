import re,sys
s=open(sys.argv[1],encoding='utf-8').read()
open(sys.argv[2],'w').write(max(re.findall(r'<script>(.*?)</script>',s,re.S),key=len))

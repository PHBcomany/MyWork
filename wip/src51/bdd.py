import json,sys
for f in sys.argv[1:]:
    for l in open(f,encoding='utf-8'):
        if l[0]=='{':
            d=json.loads(l); k=[x for x in d if x.startswith('доли')][0]; print(d['герой'],d['этаж'],d['секунд'],'с',d['урон герою в запасах здоровья за минуту'],'|',d[k],'| зелий',d.get('зелий'))
        else: print(l.strip()[:200])

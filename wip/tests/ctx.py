# ctx.py <файл> <regex> <слева> <справа> [максимум] [с какой строки] : находки с окружением, без картинок base64
import re, sys
f, rx, a, b = sys.argv[1], re.compile(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]); mx = int(sys.argv[5]) if len(sys.argv) > 5 else 40; fr = int(sys.argv[6]) if len(sys.argv) > 6 else 1
n = 0
for i, x in enumerate(open(f, encoding='utf-8').read().split('\n'), 1):
    if i < fr: continue
    for m in rx.finditer(x):
        l = x[max(0, m.start() - a):m.end() + b]
        if re.search(r'[A-Za-z0-9+/]{180}', l): continue
        print(i, l); n += 1
        if n >= mx: sys.exit()

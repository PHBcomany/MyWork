# hook56.py <страница> : проверочная страница не ходит к настоящим серверам: их заменяют местные
import re, sys
p = sys.argv[1]
s = open(p, encoding='utf-8').read()
if 'const ROOMS=' in s:
    s, n = re.subn(r"const BRK=\[[^\]]*\]", "const BRK=window.__BRK||[]", s)
    assert n == 1, n
    # посредник: на проверочной странице это местный coturn со временным паролем (MKEY) или с постоянными именем и паролем (MUSR, MKEY)
    s, n = re.subn(r"MID=\[[^\]]*\],MUSR='[^']*',MKEY='[^']*'", "MID=window.__MID||[],MUSR=window.__MUSR||'',MKEY=window.__MKEY||'local'", s)
    assert n == 1, n
    a = 'window.__beasts=typeof BEAF'
    if s.count(a) == 1 and 'window.ROOMS=ROOMS' not in s:
        s = s.replace(a, 'window.ROOMS=ROOMS;window.__SET=SET;window.__PXI=PXI;window.__pxImg=pxImg;window.__itemPix=itemPix;' + a)
open(p, 'w', encoding='utf-8').write(s)

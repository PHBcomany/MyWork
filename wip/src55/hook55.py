# hook55.py <страница> : проверочная страница не ходит к настоящим серверам: их заменяют местные
import re, sys
p = sys.argv[1]
s = open(p, encoding='utf-8').read()
if 'const ROOMS=' in s:
    s, n = re.subn(r"const BRK=\[[^\]]*\]", "const BRK=window.__BRK||[]", s)
    assert n == 1, n
    s, n = re.subn(r"MID=\['turn:[^\]]*\],MKEY='[^']*'", "MID=window.__MID||[],MKEY='local'", s)
    assert n == 1, n
    a = 'window.__beasts=typeof BEAF'
    if s.count(a) == 1 and 'window.ROOMS=ROOMS' not in s:
        s = s.replace(a, 'window.ROOMS=ROOMS;window.__SET=SET;' + a)
open(p, 'w', encoding='utf-8').write(s)

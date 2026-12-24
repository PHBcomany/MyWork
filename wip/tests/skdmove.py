# таблица поз умений нужна и окну приёмов: переносим её из подземелья в общую часть
D = '/tmp/qa/town/src43/'
s = open(D + 'skills.js', encoding='utf-8').read()
i = s.index(" // поза, её длительность и миг, когда умение срабатывает")
j = s.index(" // ---- предметы эффектов")
blk = s[i:j]
s = s[:i] + s[j:]
m = open(D + 'moves2.js', encoding='utf-8').read().rstrip('\n')
assert 'const SKD=' not in m
m += '\n' + '\n'.join(l[1:] if l.startswith(' ') else l for l in blk.rstrip('\n').split('\n')) + '\n'
open(D + 'skills.js', 'w', encoding='utf-8').write(s)
open(D + 'moves2.js', 'w', encoding='utf-8').write(m)
print(m[-1300:])

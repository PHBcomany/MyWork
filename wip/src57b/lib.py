# общие помощники заплат версии 52
import sys


class Doc:
    def __init__(self, path, tag):
        self.s = open(path, encoding='utf-8').read()
        self.tag = tag

    def rep(self, a, b, n=1):
        c = self.s.count(a)
        if c != n:
            sys.exit('%s: ожидалось %d, найдено %d: %s' % (self.tag, n, c, a[:170]))
        self.s = self.s.replace(a, b)

    # заменить кусок от a (включительно) до z (не включая)
    def cut(self, a, z, b):
        i = self.s.find(a)
        if i < 0 or self.s.count(a) != 1:
            sys.exit('%s: начало куска встречается %d раз: %s' % (self.tag, self.s.count(a), a[:170]))
        j = self.s.find(z, i + len(a))
        if j < 0:
            sys.exit('%s: нет конца куска: %s' % (self.tag, z[:170]))
        old = self.s[i:j]
        self.s = self.s[:i] + b + self.s[j:]
        return old

    def save(self, path):
        open(path, 'w', encoding='utf-8').write(self.s)

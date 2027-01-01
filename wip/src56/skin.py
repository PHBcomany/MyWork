# skin.py <папка> : рисует кубические рамки, кнопки и ячейки интерфейса (по клетке 3x3 точки) и собирает из них оформление
# темы: a «Камень и золото», b «Дерево и железо», c «Лунная сталь»
import sys, os, io, base64, random
from PIL import Image

U = 3


def hx(s):
    s = s.lstrip('#')
    return tuple(int(s[i:i + 2], 16) for i in (0, 2, 4))


def mix(a, b, t):
    return tuple(int(round(a[i] + (b[i] - a[i]) * t)) for i in range(3))


def sh(c, k):  # k>0 светлее, k<0 темнее
    return mix(c, (255, 255, 255), k) if k > 0 else mix(c, (0, 0, 0), -k)


class G:  # сетка клеток
    def __init__(s, w, h):
        s.w, s.h, s.d = w, h, {}

    def p(s, x, y, c, a=255):
        if 0 <= x < s.w and 0 <= y < s.h and c is not None:
            s.d[x, y] = (*c, a)

    def x(s, x, y):
        s.d.pop((x, y), None)

    def r(s, x, y, w, h, c, a=255):
        for j in range(h):
            for i in range(w):
                s.p(x + i, y + j, c, a)

    def img(s, u=U):
        im = Image.new('RGBA', (s.w * u, s.h * u), (0, 0, 0, 0))
        for (x, y), c in s.d.items():
            im.paste(c, (x * u, y * u, x * u + u, y * u + u))
        return im


def uri(im):
    b = io.BytesIO()
    q = im.quantize(64, method=2) if im.mode == 'RGBA' and len(im.getcolors(9999) or [0] * 99) <= 64 else im
    try:
        q.save(b, 'PNG', optimize=True)
        b2 = io.BytesIO(); im.save(b2, 'PNG', optimize=True)
        if len(b2.getvalue()) < len(b.getvalue()):
            b = b2
    except Exception:
        b = io.BytesIO(); im.save(b, 'PNG', optimize=True)
    return 'url(data:image/png;base64,' + base64.b64encode(b.getvalue()).decode() + ')'


# ---- рамка окна: пояс из 4 клеток, угол 8 клеток, середина 8
def panel(T, corner=True, thin=False):
    n = 24
    g = G(n, n)
    B = T['band']  # от края внутрь: список (верх/лево, низ/право)
    k = len(B)
    for i, (hi, lo) in enumerate(B):
        a, b = i, n - 1 - i
        for t in range(a, b + 1):
            g.p(t, a, hi); g.p(a, t, hi)
        for t in range(a, b + 1):
            g.p(t, b, lo); g.p(b, t, lo)
        g.p(b, a, mix(hi, lo, .5)); g.p(a, b, mix(hi, lo, .5))
    # крапинки материала на поясе: на средней части они повторяются вдоль стороны
    rnd = random.Random(7)
    for i in range(1, k):
        if not T['grain'][i]:
            continue
        for t in range(n):
            for (x, y) in ((t, i), (i, t), (t, n - 1 - i), (n - 1 - i, t)):
                if (x, y) in g.d and rnd.random() < T['grain'][i]:
                    c = g.d[x, y][:3]
                    g.p(x, y, sh(c, rnd.choice((-.16, .1))))
    if corner:
        for cx in (0, 1):
            for cy in (0, 1):
                T['corner'](g, cx, cy, n)
    # ступенька на внешних углах
    for (x, y) in ((0, 0), (1, 0), (0, 1)):
        for X, Y in ((x, y), (n - 1 - x, y), (x, n - 1 - y), (n - 1 - x, n - 1 - y)):
            g.x(X, Y)
    out = B[0][0]
    for X, Y in ((1, 1), (n - 2, 1), (1, n - 2), (n - 2, n - 2)):
        g.p(X, Y, out)
    return g


def corner_plate(pl):  # накладка на угол: пластина с заклёпкой
    hi, mid, lo, out, riv, rivh = pl

    def f(g, cx, cy, n):
        X = lambda q: q if not cx else n - 1 - q
        Y = lambda q: q if not cy else n - 1 - q
        L = 7
        for y in range(L):
            for x in range(L):
                # буква «Г» толщиной 5 клеток со срезанным внутренним углом
                if x > 4 and y > 4:
                    continue
                c = mid
                if y == 1 or x == 1:
                    c = hi
                if y == 4 and x >= 4 or x == 4 and y >= 4:
                    c = lo
                if x == L - 1 or y == L - 1:
                    c = lo
                if x == 0 or y == 0:
                    c = out
                g.p(X(x), Y(y), c)
        for y in range(L):  # тёмный край накладки
            for (x, y2) in ((5, y), (y, 5)):
                if x > 4 and y2 > 4 and not (x == 5 and y2 == 5):
                    continue
        g.p(X(5), Y(5), out)
        for q in range(1, 5):
            g.p(X(L), Y(q), out); g.p(X(q), Y(L), out)
        for a, b in ((5, L), (L, 5)):
            pass
        g.r(min(X(2), X(3)), min(Y(2), Y(3)), 2, 2, riv)
        g.p(min(X(2), X(3)), min(Y(2), Y(3)), rivh)
    return f


# ---- кнопка-брусок: 12x12 клеток, угол 5
def button(o, top, a, b, lo, base, press=False):
    n = 14
    g = G(n, n)
    g.r(0, 0, n, n, o)
    f = 2 if press else 1
    e = n - 2 if press else n - 3
    g.r(1, 1, n - 2, n - 2, base)
    if press:
        g.r(1, 1, n - 2, 1, sh(b, -.35))
    for y in range(f, e + 1):
        t = (y - f) / max(1, e - f)
        g.r(1, y, n - 2, 1, a if t < .5 else b)
    g.r(1, f, n - 2, 1, top)
    g.r(1, f, 1, e - f + 1, mix(top, a, .45))
    g.r(n - 2, f, 1, e - f + 1, lo)
    g.r(1, e, n - 2, 1, lo)
    for x, y in ((0, 0), (n - 1, 0), (0, n - 1), (n - 1, n - 1)):
        g.x(x, y)
    return g


# ---- ячейка-ниша: 12x12, угол 4
def slot(o, sh1, lt, face, face2):
    n = 14
    g = G(n, n)
    g.r(0, 0, n, n, o)
    g.r(1, 1, n - 2, n - 2, lt)
    g.r(1, 1, n - 2, 1, mix(lt, o, .25)); g.r(1, 1, 1, n - 2, mix(lt, o, .25))
    g.r(2, 2, n - 4, n - 4, face)
    g.r(2, 2, n - 4, 1, sh1); g.r(2, 2, 1, n - 4, sh1)
    g.r(3, n - 3, n - 5, 1, face2)
    for x, y in ((0, 0), (n - 1, 0), (0, n - 1), (n - 1, n - 1)):
        g.x(x, y)
    return g


# ---- жёлоб полосы здоровья: 10 x 8
def groove(o, rim, tr, tr2):
    w, h = 12, 8
    g = G(w, h)
    g.r(0, 0, w, h, o)
    g.r(1, 1, w - 2, h - 2, rim)
    g.r(2, 2, w - 4, h - 4, tr)
    g.r(2, 2, w - 4, 1, tr2)
    for x, y in ((0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)):
        g.x(x, y)
    return g


# ---- строка списка: тонкая плашка 9x9, угол 3
def row(o, face, hi, lo, fa=255):
    n = 9
    g = G(n, n)
    g.r(0, 0, n, n, o)
    g.r(1, 1, n - 2, n - 2, face, fa)
    g.r(1, 1, n - 2, 1, hi); g.r(1, n - 2, n - 2, 1, lo)
    for x, y in ((0, 0), (n - 1, 0), (0, n - 1), (n - 1, n - 1)):
        g.x(x, y)
    return g


# ---- выбранная строка: яркий кант
def rowon(o, rim, rim2, face, fa=255):
    n = 9
    g = G(n, n)
    g.r(0, 0, n, n, o)
    g.r(1, 1, n - 2, n - 2, rim)
    g.r(1, n - 2, n - 2, 1, rim2); g.r(n - 2, 1, 1, n - 2, rim2)
    g.r(2, 2, n - 4, n - 4, face, fa)
    for x, y in ((0, 0), (n - 1, 0), (0, n - 1), (n - 1, n - 1)):
        g.x(x, y)
    return g


# ---- кольцо круглой кнопки телефона: n клеток в поперечнике
def ring(n, o, hi, mid, lo):
    g = G(n, n)
    c = (n - 1) / 2
    def d(x, y):
        return ((x - c) ** 2 + (y - c) ** 2) ** .5
    R = n / 2 - .15
    for y in range(n):
        for x in range(n):
            q = d(x, y)
            if q > R:
                continue
            k = (x - c) * .7 + (y - c) * .7
            col = hi if k < -R * .45 else lo if k > R * .45 else mid
            if q > R - 1.05:
                g.p(x, y, o)
            elif q > R - 2.1:
                g.p(x, y, col)
            elif q > R - 3.05:
                g.p(x, y, o, 210)
    return g


# ---- загрузка: восемь кубиков по кругу, восемь кадров в ряд
def loader(o, hi, a, b, dim):
    import math
    n = 24
    g = G(n * 8, n)
    for f in range(8):
        for i in range(8):
            w = -math.pi / 2 + i * math.pi / 4
            x = int(round(10 + math.cos(w) * 8.4)); y = int(round(10 + math.sin(w) * 8.4))
            t = max(0, 1 - ((f - i) % 8) / 6)
            c, h, l = mix(dim, a, t), mix(sh(dim, .16), hi, t), mix(sh(dim, -.3), b, t)
            g.r(f * n + x - 1, y - 1, 6, 6, o); g.r(f * n + x, y, 4, 4, c); g.r(f * n + x, y, 4, 1, h); g.r(f * n + x, y, 1, 4, h); g.r(f * n + x, y + 3, 4, 1, l); g.r(f * n + x + 3, y, 1, 4, l)
    return g


# ---- переключатель 16x9
def switch(on, o, tr, hi, a, b, lo):
    g = G(18, 10)
    g.r(0, 0, 18, 10, o)
    g.r(1, 1, 16, 8, tr); g.r(1, 1, 16, 1, sh(tr, -.35))
    x = 8 if on else 0
    g.r(x, 0, 10, 10, o); g.r(x + 1, 1, 8, 7, a); g.r(x + 1, 4, 8, 4, b); g.r(x + 1, 1, 8, 1, hi); g.r(x + 1, 8, 8, 1, lo)
    for x0, y0 in ((0, 0), (17, 0), (0, 9), (17, 9)):
        g.x(x0, y0)
    return g


# ---- кладка на фоне окна
def tile(base, line, amp, kind, seed=3):
    r = random.Random(seed)
    if kind == 'brick':
        w, h = 32, 16
        g = G(w, h)
        for row in range(2):
            off = 0 if row % 2 == 0 else 8
            for col in range(2):
                k = r.uniform(-amp, amp)
                for y in range(8):
                    for x in range(16):
                        X = (x + col * 16 + off) % w
                        c = sh(base, k)
                        if y == 7 or x == 15:
                            c = line
                        elif y == 0 or x == 0:
                            c = sh(c, .02)
                        g.p(X, y + row * 8, c)
        for _ in range(18):
            x, y = r.randrange(w), r.randrange(h)
            g.p(x, y, sh(g.d[x, y][:3], r.choice((-.1, .025))))
        return g
    if kind == 'plank':
        w, h = 32, 32
        g = G(w, h)
        for p in range(4):
            k = r.uniform(-amp, amp)
            for y in range(8):
                for x in range(w):
                    c = sh(base, k)
                    if y == 7:
                        c = line
                    elif y == 0:
                        c = sh(c, .025)
                    g.p(x, y + p * 8, c)
            for _ in range(3):  # волокна
                x0, y0, L = r.randrange(w), r.randrange(1, 6), r.randrange(4, 10)
                for t in range(L):
                    g.p((x0 + t) % w, y0 + p * 8, sh(base, k - .05))
            j = r.randrange(w)
            for y in range(7):
                g.p(j, y + p * 8, line)
        return g
    w, h = 32, 32
    g = G(w, h)
    for y in range(h):
        for x in range(w):
            g.p(x, y, sh(base, r.uniform(-amp, amp)))
    return g


H = hx
THEMES = {}
# «Камень и золото»
GO = dict(hi=H('#ffdf93'), mid=H('#e0a945'), lo=H('#9c6620'), dk=H('#5f3a10'))
OUT = H('#0c0910')
THEMES['a'] = dict(
    row=(H('#0f0b13'), H('#2e2636'), H('#423850'), H('#1d1823')), rowon=(OUT, H('#f0c062'), H('#a8701f'), H('#3d2f2c')),
    inp=(H('#4d4359'), H('#130f18'), H('#0b0810'), H('#1d1723')), ring=(OUT, H('#a89cb8'), H('#6d6179'), H('#40374b')), ring2=(OUT, H('#ffe9ae'), H('#e0a945'), H('#96611d')), on=H('#5a3f16'),
    name='Камень и золото',
    band=[(OUT, OUT), (H('#83798f'), H('#4a4256')), (H('#665d73'), H('#3a3345')), (H('#d9a546'), H('#96611d')), (H('#120d17'), H('#120d17'))],
    grain=[0, .22, .3, 0, 0],
    corner=corner_plate((GO['hi'], GO['mid'], GO['lo'], OUT, H('#8a5516'), H('#fff0c0'))),
    tile=(H('#241d2a'), H('#1c1621'), .012, 'brick'),
    prim=(H('#2a1606'), H('#ffe9ae'), H('#f3c365'), H('#dfa540'), H('#a8701f'), H('#6b420f')),
    ghost=(OUT, H('#8b809a'), H('#554b62'), H('#493f55'), H('#332b3d'), H('#1f1926')),
    bad=(H('#210806'), H('#ff9d85'), H('#d9523c'), H('#bd3a28'), H('#7e1f14'), H('#4a100a')),
    slot=(OUT, H('#0f0b13'), H('#5a5067'), H('#1d1723'), H('#2b2333')),
    groove=(OUT, H('#7b7187'), H('#17111b'), H('#0c0910')),
    css=dict(ink='#f6eddc', dim='#bdb0a6', gold='#f0c062', ln='rgba(255,220,160,.16)', bg='#241d2a', tabink='#2a1604', ac='#f0c062', chip='#17111bee', ln2='#6d6179'))
# «Дерево и железо»
IR = (H('#c6ccd6'), H('#8d95a3'), H('#596170'), H('#140c07'), H('#454c59'), H('#eef2f7'))
WO = H('#140c07')
THEMES['b'] = dict(
    row=(H('#160d07'), H('#3d2a1b'), H('#58402a'), H('#281a10')), rowon=(WO, H('#ffc861'), H('#a7661a'), H('#55381c')),
    inp=(H('#8a5c33'), H('#170e08'), H('#0c0704'), H('#271a11')), ring=(WO, H('#c98d4e'), H('#8a5829'), H('#553315')), ring2=(WO, H('#ffe9ae'), H('#f0b04a'), H('#a7661a')), on=H('#5c3d12'),
    name='Дерево и железо',
    band=[(WO, WO), (H('#c98d4e'), H('#8a5a2c')), (H('#a56d37'), H('#744822')), (H('#8a5829'), H('#5c3717')), (H('#1a0f08'), H('#1a0f08'))],
    grain=[0, .3, .4, .3, 0],
    corner=corner_plate(IR),
    tile=(H('#2f2016'), H('#241810'), .03, 'plank'),
    prim=(H('#2a1606'), H('#ffe9ae'), H('#f3b94f'), H('#e39a34'), H('#a7661a'), H('#69400f')),
    ghost=(WO, H('#c08a52'), H('#83562f'), H('#744a27'), H('#533318'), H('#2f1c0c')),
    bad=(H('#210806'), H('#ff9d85'), H('#d9523c'), H('#bd3a28'), H('#7e1f14'), H('#4a100a')),
    slot=(WO, H('#150c06'), H('#8a5c33'), H('#271a11'), H('#382618')),
    groove=(WO, H('#a77340'), H('#1b110a'), H('#0e0805')),
    css=dict(ink='#fbf0dc', dim='#cdb798', gold='#ffc861', ln='rgba(255,205,140,.2)', bg='#2f2016', tabink='#2a1604', ac='#ffc861', chip='#1c1109ee', ln2='#8a5c33'))
# «Лунная сталь»
CR = (H('#d8fbff'), H('#6fdcf5'), H('#2b86b8'), H('#060a14'), H('#3fb4dc'), H('#ffffff'))
NV = H('#060a14')
THEMES['c'] = dict(
    row=(H('#0a1120'), H('#22304c'), H('#34476d'), H('#141d30')), rowon=(NV, H('#8be6ff'), H('#2a86ad'), H('#1f4460')),
    inp=(H('#4d638b'), H('#0c1322'), H('#070c17'), H('#141d31')), ring=(NV, H('#a9c0e2'), H('#5a7098'), H('#33466a')), ring2=(NV, H('#dcfbff'), H('#6fdcf5'), H('#2a86ad')), on=H('#134a63'),
    name='Лунная сталь',
    band=[(NV, NV), (H('#9fb6d8'), H('#5a7098')), (H('#6f87ae'), H('#3f5479')), (H('#2d3f60'), H('#22304b')), (H('#0a1120'), H('#0a1120'))],
    grain=[0, .15, .2, .1, 0],
    corner=corner_plate(CR),
    tile=(H('#182238'), H('#121a2c'), .015, 'brick'),
    prim=(H('#062033'), H('#dcfbff'), H('#7fe0f5'), H('#4fc2e2'), H('#2a86ad'), H('#155273')),
    ghost=(NV, H('#8ba3cb'), H('#44597f'), H('#3a4d71'), H('#283753'), H('#182238')),
    bad=(H('#210806'), H('#ff9d85'), H('#d9523c'), H('#bd3a28'), H('#7e1f14'), H('#4a100a')),
    slot=(NV, H('#0a1120'), H('#4d638b'), H('#141d31'), H('#1f2b45')),
    groove=(NV, H('#6b82a8'), H('#0f1728'), H('#070c17')),
    css=dict(ink='#eef4ff', dim='#a9b8d3', gold='#8be6ff', ln='rgba(150,200,255,.2)', bg='#182238', tabink='#062033', ac='#8be6ff', chip='#0d1526ee', ln2='#4d638b'))


def build(k):
    T = THEMES[k]
    pr = T['prim']; gh = T['ghost']; bd = T['bad']
    P = {
        'pn': panel(T),
        'pl': panel(T, corner=False),
        'bt': button(*pr), 'btp': button(*pr, press=True),
        'bg': button(*gh), 'bgp': button(*gh, press=True),
        'bb': button(*bd), 'bbp': button(*bd, press=True),
        'sl': slot(*T['slot']),
        'gr': groove(*T['groove']),
        'ti': tile(*T['tile']),
        'rw': row(*T['row']), 'ro': rowon(*T['rowon']), 'in': row(*T['inp']),
        'rg': ring(22, *T['ring']), 'rG': ring(30, *T['ring2']),
        'ld': loader(pr[0], pr[1], pr[2], pr[3], T['slot'][3]),
        's0': switch(False, T['slot'][0], T['slot'][3], *T['ghost'][1:5]), 's1': switch(True, T['slot'][0], T['on'], *T['prim'][1:5]),
    }
    return P


if __name__ == '__main__':
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    for k, T in THEMES.items():
        P = build(k)
        tot = 0
        V = []
        for n, g in P.items():
            im = g.img()
            im.save('%s/%s_%s.png' % (out, k, n))
            s = uri(im); tot += len(s)
            V.append('--i-%s:%s' % (n, s))
            if n in ('bt', 'btp', 'bg', 'bgp', 'bb', 'bbp', 'rw', 'ro', 'in'):  # цвет середины: подкладка под картинку, чтобы на мелких точках экрана не было видно швов
                V.append('--q-%s:#%02x%02x%02x' % ((n,) + mix(im.getpixel((im.width // 2, im.height // 2 - 4))[:3], im.getpixel((im.width // 2, im.height // 2 + 4))[:3], .5)))
        for n, v in T['css'].items():
            V.append('--k-%s:%s' % (n, v))
        open('%s/theme_%s.css' % (out, k), 'w').write(':root{' + ';'.join(V) + '}\n')
        print(k, T['name'], 'картинки', tot, 'знаков')
    # общие значки: стрелка «лучше надетой» и галочка
    def bits(rows, pal, k=2):
        g = G(len(rows[0]), len(rows))
        for y, r in enumerate(rows):
            for x, c in enumerate(r):
                if c != '.':
                    g.p(x, y, pal[c])
        return uri(g.img(k))
    up = bits(['....k....', '...kwk...', '..kwggk..', '.kwggggk.', 'kggggggGk', 'kkkggGkkk', '..kggGk..', '..kGGGk..', '..kkkkk..'], {'k': (12, 28, 12), 'w': (214, 255, 190), 'g': (104, 214, 84), 'G': (52, 142, 48)})
    ck = bits(['........kk', '.......kwk', '......kwgk', 'kk...kwggk', 'kwk.kwggk.', 'kgwkwggk..', '.kggggk...', '..kggk....', '...kk.....'], {'k': (12, 28, 12), 'w': (214, 255, 190), 'g': (104, 214, 84)})
    open(out + '/common.css', 'w').write(':root{--i-up:%s;--i-ck:%s}\n' % (up, ck))
    # лист образцов крупно
    W = Image.new('RGBA', (1200, 760), (70, 60, 60, 255))
    y = 10
    for k in THEMES:
        x = 10
        for n in ('pn', 'pl', 'bt', 'bg', 'bb', 'sl', 'gr', 'rw', 'ro', 'in', 'rg', 'rG', 's0', 's1'):
            im = Image.open('%s/%s_%s.png' % (out, k, n)).convert('RGBA')
            im = im.resize((int(im.width * 1.4), int(im.height * 1.4)), 0)
            W.alpha_composite(im, (x, y)); x += im.width + 12
        y += 250
    W.convert('RGB').save(out + '/sheet.png')

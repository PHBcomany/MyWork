#!/usr/bin/env python3
# verdict.py <папка ответов> [список] : итог по тексту ответа. Код выхода у трети проверок равен 0 даже при сбое, поэтому ему верить нельзя
import sys,re,os
D=sys.argv[1]; L=[l.split('|')[0] for l in open(sys.argv[2],encoding='utf-8') if '|' in l] if len(sys.argv)>2 else sorted(f[:-4] for f in os.listdir(D) if f.endswith('.txt') and f[0]!='_')
BAD=re.compile(r"^\s*BAD\b|СБО[ЙЕ]|ПЛОХО|\bплохо\b|есть сбои|не совпал|УПАЛ|FAILED|\bnot ok\b|Timeout|TypeError|ReferenceError|Cannot read|НЕТ КНОПКИ|\bNaN\b|undefined is|замечаний [1-9]|(?:ошибки|errors|errs\"?:|ERR)\s*:?\s*\[\s*[\"'{]|\b[1-9]\d* bad\b|\bbad:? [1-9]|в стене [1-9]|не на месте|застрял[аи]? [1-9]",re.I)
SKIP=re.compile(r"0 плохо|ошибок нет|не застрял|сбоев 0|СБОЕВ: 0|0 СБОЕВ|НЕТ ОШИБОК",re.I)
nb=0
for n in L:
    p=os.path.join(D,n+'.txt')
    if not os.path.exists(p): print(f'..   {n}: ещё нет ответа'); continue
    t=open(p,encoding='utf-8',errors='replace').read(); b=[l.strip() for l in t.split('\n') if BAD.search(l) and not (SKIP.search(l) and not re.search('СБОЙ|ПЛОХО',l))]
    b=[l for l in b if not re.match(r'\s*ok\s',l)]
    if b: nb+=1; print(f'БЕДА {n}: {len(b)}'); [print('       '+l[:230]) for l in b[:4]]
    elif not t.strip(): nb+=1; print(f'ПУСТО {n}')
print('с замечаниями:',nb,'из',len(L))

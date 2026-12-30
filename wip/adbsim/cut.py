# cut.py <drive|old> <куда> : берём из сценария телефона только начало и бой на арене
import sys
k, out = sys.argv[1:3]
if k == 'drive':
    s = open('/home/user/build/wip/emu/drive.js', encoding='utf-8').read(); a = "  let h = null; for (let i = 0; i < 90 && !/Портал/.test(h || ''); i++) {"
    assert s.count(a) == 1; i = s.index(a); j = s.index('\n', i); e = s.rindex('})().catch(')
    s = s[:j] + "\n  log('конец пробы, портал:', h); log('ошибки страницы', errs.length ? [...new Set(errs)].join(' | ') : 'нет');\n" + s[e:]
else:
    s = open('/home/user/build/wip/old/old.js', encoding='utf-8').read(); a = "  await toGate();\n"; assert s.count(a) >= 1; j = s.index(a) + len(a); e = s.index('// номер программы игры')
    s = s[:j] + "  log('конец пробы, портал:', h); log('ошибки страницы:', errs.length ? [...new Set(errs)].join(' || ') : 'нет');\n}\n" + "play().catch(e => log('СБОЙ', String(e.stack || e).slice(0, 300))).finally(() => process.exit(0));\n"
open(out, 'w', encoding='utf-8').write(s)
import os
P = os.environ.get('SIMP', '9222'); t = open(out, encoding='utf-8').read().replace('127.0.0.1:9222', '127.0.0.1:' + P); open(out, 'w', encoding='utf-8').write(t)

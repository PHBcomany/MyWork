# Новые значки снаряжения: свой рисунок у каждого вида оружия, у лат, кожи и ткани
import sys,re
src,out=sys.argv[1],sys.argv[2];s=open(src,encoding='utf-8').read()
rd=lambda n:open('/tmp/qa/town/src43/'+n,encoding='utf-8').read()
def cut(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a);i=s.index(a);j=s.index(b,i);s=s[:i]+s[j:]
cut("const WPIXK={warrior:['axe'","function itemPix(it)")
cut("function itemPix(it){const met=it.l<4?0xc8743a","// ===== Рисованные иконки 16x16")
a="// у каждого блюда своя картинка: [рисунок, цвет, кусочки]";assert s.count(a)==1
s=s.replace(a,rd('gear.js')+a)
open(out,'w',encoding='utf-8').write(s);print('p15 ok',len(s))

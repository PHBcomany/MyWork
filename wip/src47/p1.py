# v47, часть 1: модели украшений для дома
import sys
s=open(sys.argv[1],encoding='utf-8').read();D='/tmp/qa/town/src47/'
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:160],s.count(a))
    s=s.replace(a,b)
rd=lambda n:open(D+n,encoding='utf-8').read().strip('\n')+'\n'
rep('const GAMEV=46;','const GAMEV=47;')
rep('// ===== Игра вместе: общее для сети и подземелья =====',rd('decor_m.js')+'// ===== Игра вместе: общее для сети и подземелья =====')
# сетка предмета: тяжёлым моделям (mg) грани склеиваем на любых настройках
rep("function pgeo(L,s=PS,cut){","function pgeo(L,s=PS,cut,mg){")
rep("Q.push([fgeo(k<.6?hEdge(v,.1):v,s,k?.02:.045,k>.6),k])});","Q.push([(mg?vgeoM:fgeo)(k<.6?hEdge(v,.1):v,s,k?.02:.045,k>.6),k])});")
open(sys.argv[2],'w',encoding='utf-8').write(s);print('p1 ok',len(s.encode()))

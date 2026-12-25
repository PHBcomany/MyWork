# v44, часть 1: новый герой. Старые модели (320 КБ) уходят из страницы, одежда и оружие рисуются заново
import sys,re
s=open(sys.argv[1],encoding='utf-8').read();D='/tmp/qa/town/src44/'
R=lambda f:open(D+f,encoding='utf-8').read().rstrip('\n')+'\n'
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:140],s.count(a))
    s=s.replace(a,b)
def cut(a,b,new=''):
    'убирает кусок от строки, которая начинается с a, до строки, которая начинается с b'
    global s
    i=s.index('\n'+a)+1;assert s.count('\n'+a)==1,a[:80];j=s.index('\n'+b,i)+1;s=s[:i]+new+s[j:]
# ---- старое оружие, готовые модели, контуры ----
cut('function rebuildWeapon(u,wk,wr){','function assemble(c,pt,s,flip){','\n')
rep("mat=pt.anime?toonMat():VM()","mat=VM()")
i=s.index(" if(pt.anime)g.traverse(o=>{");j=s.index("\n",i);line=s[i:j]
k=line.index("if(pt.naked)");s=s[:i]+s[j+1:]                      # контур и поправка кистей были нужны только старому герою
rep(" weapon(c,u,VS);\n Object.assign(u,{t:0,run:0,sw:0,cs:0,hi:0,fl:0,air:0,land:0,mats:[mat],cls:c.id,naked:!!pt.naked,anime:!!pt.anime,root,rb:root.rotation.y});g.userData=u;return g}",
    " Object.assign(u,{t:0,run:0,sw:0,cs:0,hi:0,fl:0,air:0,land:0,mats:[mat],cls:c.id,root,rb:root.rotation.y});g.userData=u;weapon(c,u);return g}")
cut('// паладин игрока: модель Ashen Paladin','// своя модель: делим на ноги, руки и корпус')
rep("function heroVoxels(c){const pt=PACKS[c.id]?partsFromPack(PACKS[c.id][0]):heroParts(c),out=[];","function heroVoxels(c){const pt=heroParts(c),out=[];")
cut('// аниме-стиль: мультяшный свет в три ступени','function bowStr(u,bm,L)')
cut('function bowStr(u,bm,L)','const _bw=[')
# ---- одежда ----
cut('const DMAT={};const dmat=c=>','const hexRGB=c=>')
cut('function recol(c,ac,k){','// ===== v27: голый герой в рубашке')
cut('// ===== v27: голый герой в рубашке','const APH=[','// ===== Внешность героя: причёски, цвета волос, глаз и кожи =====\n')
rep("const appKey=()=>{const a=HAPP||(S&&S.app);return (a?JSON.stringify(a):'')+headMode()};","const appKey=()=>{const a=HAPP||(S&&S.app);return a?JSON.stringify(a):''};")
cut('const SKN=0xe0ac84,SKD=','const EYEC={')
i=s.index('\n// аниме-голова: крупнее');j=s.index('\nconst LOOKX={cape:',i);s=s[:i]+s[j:]
cut('const QDX=[1,0,0],QDXn=','const PV={};',R('body.js')+R('hero3.js')+R('arms.js')+R('heads.js')+R('folk.js')+'\n')
# ---- настройка «Голова и волосы» больше не нужна: внешность выбирается при создании ----
i=s.index("const headMode=()=>{");j=s.index("function gstats(){",i);s=s[:i]+s[j:]
rep("if(SET.head==='round')SET.head='strazh';\n","")
i=s.index('<div class="sec">Голова и волосы</div>');j=s.index('</div>',s.index('<div class="vrow">',i))+6;print('настройка:',s[i:j][:200]);s=s[:i]+s[j:]
open(sys.argv[2],'w',encoding='utf-8').write(s);print('p1 ok',len(s.encode()))

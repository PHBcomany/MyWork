import subprocess,sys
subprocess.check_call(['python3','/tmp/qa/town/mkdbg47b.py',sys.argv[1],sys.argv[2]])
s=open(sys.argv[2],encoding='utf-8').read();a='window.__dbg={npcModel,'
assert s.count(a)==1
s=s.replace(a,'window.__dbg={SFX,XF,heroFace,faceShot,save,CO,MP,NET,goL,toast,makeItem,addItem,openInv,npcModel,')
open(sys.argv[2],'w',encoding='utf-8').write(s)

 function castVis(A,i,f,x,z){const s=A.C.sk[i],u=A.h&&A.h.userData;if(!s||!u||!SKTM[A.C.id][i])return;const t=s[3],h=SKTM[A.C.id][i][2],c0=new V3(x,0,z),big=s[4]>2;A.face=f;skFx(A,i,c0);
  if(t==='bolt'){const K=boltK(A.C.id,i);if(K!=='chain'&&K!=='beam')later(h,()=>{const q=A.face;A.face=f;shoot(null,0,fxColOf(A.C),.26,K==='ice'?20:K==='arrow'||K==='poison'||K==='dagger'?19:15,K,A);A.face=q})}
  if(t==='heal')allyHeal(A,.3*s[4]*.75);
  if(t==='root')later(h,()=>{const R0=big?7:3.2,dur=big?2.5:3,L=[];for(const e of foes)if(e.hp>0&&e.pos.distanceTo(c0)<=R0){e.root=dur;aggro(e,A);L.push(e)}rootAll(L,dur)});
  if(t==='tree')later(h,()=>addTree(c0));
  if(t==='thorns')later(h,()=>addThorns(c0,0,1));
  if(t==='buff'&&!P.dead&&A.pos.distanceTo(P.pos)<9){P.bf=P.bf||{};P.bf[s[4]]=buffV(s[4]);if(s[4]==='spd')P.dcd=0;floater(P.pos.clone().add(new V3(0,.8,0)),s[0],'crit')}
  if(t==='debuff')later(h,()=>debuffOn(A,s[4]));
  if(t==='dash'&&A.C.id==='mage'){blinkFx(A,c0);later(.12,()=>blinkFx(A,A.pos))}}

 // что висит над огнём: мясо, шашлык, грибы и редис крутятся на вертеле, остальное готовится в сковороде
 const SPIT={meat:meat.children.slice()},CTN=[[0,0xffffff],[.5,0xffeccc],[.68,0xf0b878],[.8,0xb87840],[.92,0x5a3a28],[1.1,0x241c1c]],ctc=new THREE.Color();
 function cookTint(k){for(let i=1;i<CTN.length;i++)if(k<=CTN[i][0]||i===CTN.length-1){const a=CTN[i-1],b=CTN[i];ctc.setHex(a[1]).lerp(mc2.setHex(b[1]),Math.min(1,(k-a[0])/(b[0]-a[0])));cookMat.color.copy(ctc);return}}
 function spitFor(r){const q=DISHPX[r.n]||['bowl',0xb8653a],t=q[0],pan=t!=='roast'&&t!=='skew'&&t!=='shrooms'&&t!=='radb',k=t==='roast'?'meat':r.n;
  if(!SPIT[k]){const v=VB(),w=VB(),hc=s=>parseInt(s.slice(1),16);
   if(!pan)w.b(-9,0,0,19,1,1,0xb08a5a);
   if(t==='skew')for(const[x,c]of[[-8,0xb8563c],[-1,0xc8664a],[6,0xb8563c]]){v.b(x,-1,-1,3,3,3,c).b(x,2,-1,3,1,3,0xd87a5a);if(x<6)v.b(x+3,-1,-1,1,3,3,0x4a9a3a).b(x+4,-1,-1,2,3,3,0xf4e4c4).b(x+6,-1,-1,1,3,3,0x62ba4c)}
   if(t==='shrooms')for(const x of[-7,-1,5])v.b(x,1,-2,4,2,5,0xc89058).b(x+1,3,-1,2,1,3,0xdcaa70).b(x+1,-2,-1,2,3,3,0xf4e8d0);
   if(t==='radb')for(const x of[-7,-1,5])v.b(x,-2,-2,4,4,5,0xe8608a).b(x+1,2,-1,2,1,3,0xf490ac).b(x+1,-3,-1,2,1,3,0xc84a74).s(x+1,-4,0,0xfbf5e8).b(x+1,3,0,1,2,1,0x4a9a3a).b(x+2,3,0,1,3,1,0x62ba4c);
   if(pan){const a=q[1]||0xf6e6c0,o=q[2]||{},c=o.c?hc(o.c):0xf6cf52,d=o.d?hc(o.d):0x62ba4c;for(let x=-7;x<7;x++)for(let z=-7;z<7;z++){const R=Math.hypot(x+.5,z+.5);if(R<7){w.s(x,-3,z,0x2c2c34);if(R>5.9)w.s(x,-2,z,0x3a3a44).s(x,-1,z,0x4a4a56);else if(t==='bowl')v.s(x,-2,z,(x*7+z*13)%9===0?c:(x*5+z*3)%11===0?d:a)}}
    w.b(7,-1,-1,8,1,2,0x3a3a44).b(12,-1,-1,4,1,2,0x8a5a34);
    if(t==='bread')v.b(-5,-2,-3,10,2,6,0xd9a566).b(-4,0,-2,8,1,4,0xe8bc7c).b(-3,1,-1,1,1,2,0xa8743c).b(0,1,-1,1,1,2,0xa8743c).b(3,1,-1,1,1,2,0xa8743c).s(-1,1,1,0x62ba4c).s(2,1,-1,0x62ba4c);
    if(t==='pie')for(let x=-6;x<6;x++)for(let z=-6;z<6;z++){const R=Math.hypot(x+.5,z+.5);if(R<5.9)v.s(x,-2,z,0xd9a566);if(R<5.9&&(R>4.4||x%3===0||z%3===0))v.s(x,-1,z,0xe8bc7c);else if(R<4.6)v.s(x,-1,z,a)}
    if(t==='omlet'){for(let x=-6;x<6;x++)for(let z=-6;z<6;z++)if(Math.hypot(x+.5,z+.5)<5.4+Math.sin(x*2+z)*.5)v.s(x,-2,z,0xfbf5e8);v.b(-4,-1,-2,3,1,3,0xf6cf52).b(1,-1,0,3,1,3,0xf6cf52).s(0,-1,-3,0x62ba4c).s(-1,-1,3,0x62ba4c).s(4,-1,-2,0x62ba4c)}}
   const L=[vmesh(w,VMS,1/20),vmesh(v,cookMat,1/20)];for(const m of L){m.castShadow=true;meat.add(m)}SPIT[k]=L}
  for(const n in SPIT)for(const m of SPIT[n])m.visible=n===k;cookTint(0);return pan}

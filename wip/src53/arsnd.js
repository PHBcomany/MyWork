  // арена: гонг, отсчёт, решётка ворот, крик трибун
  gong:()=>{[98,147,196,277,392].forEach((f,i)=>tone(f*(1+i*.004),i?'sine':'triangle',.004,2.2-i*.3,.3-i*.045,f*.985));noise('bandpass',900,1.2,.002,.5,.35,240);tone(49,'sine',.004,1.3,.5,42)},
  count:()=>{tone(587,'triangle',.003,.16,.24);tone(1174,'sine',.003,.1,.09);noise('lowpass',900,1,.002,.06,.3,200)},
  gate:()=>{for(let i=0;i<7;i++){noise('bandpass',rnd(260,520),2.2,.004,.07,.4,null,i*.13);tone(rnd(70,96),'sine',.004,.09,.3,48,i*.13)}noise('lowpass',420,1,.01,.35,.5,80,.95,drive)},
  cheer:()=>{for(let i=0;i<5;i++)noise('bandpass',rnd(480,1500),1.1,.16+i*.05,rnd(.9,1.7),.17,rnd(420,900),i*.07);for(let i=0;i<4;i++)tone(rnd(260,460),'triangle',.12,rnd(.5,.9),.018,rnd(300,520),rnd(0,.35))},

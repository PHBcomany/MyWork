 // ---- из чего собраны голоса умений ----
 const wh=(t,f0,f1,d,v,q)=>noise('bandpass',f0*J(),q||1.8,d*.4,d*.6,v,f1,t),
  bump=(t,p)=>{const j=J();noise('bandpass',2600*j,1.2,.001,.035,.5*p,null,t);tone(180*j,'sine',.002,.2,.9*p,42,t);noise('lowpass',3600,.8,.002,.13,.55*p,240,t,drive)},
  boom=(t,p)=>{tone(88,'sine',.003,.55,p,26,t);tone(46,'triangle',.004,.6,.6*p,24,t);noise('lowpass',1500,1,.003,.4,.7*p,80,t,drive)},
  quake=(t,p)=>{noise('lowpass',220,1,.03,.7,.9*p,70,t,drive);tone(55,'sine',.02,.7,.6*p,32,t)},
  chord=(t,fs,gap,d,v,type)=>fs.forEach((f,i)=>tone(f,type||'sine',.006,d,v,f*1.003,t+i*gap)),
  metal=(t,fs,d,v)=>fs.forEach((f,i)=>tone(f*J(),i?'sine':'triangle',.001,d*(1-i*.14),v*(1-i*.18),f*.985,t)),
  bits=(t,T,n,f0,f1,v,q)=>{for(let i=0;i<n;i++)noise('bandpass',rnd(f0,f1),q||4,.001,.045,v*rnd(.6,1),null,t+(i+Math.random()*.7)/n*T)},
  pings=(t,T,n,f0,f1,v,d)=>{for(let i=0;i<n;i++)tone(rnd(f0,f1),'sine',.001,(d||.22)*rnd(.6,1),v*rnd(.6,1),null,t+Math.random()*T)},
  rise=(t,f0,f1,d,v,type)=>tone(f0,type||'sine',d*.85,d*.15,v,f1,t),
  draw=(t,d)=>{noise('bandpass',620,9,d*.8,d*.2,.22,1250,t);tone(130,'triangle',d*.85,d*.15,.05,210,t)},
  twang=(t,v)=>{tone(196*J(),'triangle',.002,.18,.34*v,118,t);tone(588*J(),'sine',.001,.08,.08*v,430,t);noise('bandpass',2600,1.3,.002,.1,.36*v,900,t)},
  slice=(t,v)=>{noise('bandpass',3600*J(),3.5,.002,.07,.6*v,1300,t);tone(rnd(2600,3400),'triangle',.001,.09,.06*v,1900,t)};
 const KS={
 warrior:[
  h=>{wh(0,240,2600,h+.12,.75,1.5);tone(110,'sine',.06,.2,.14,230);metal(h,[784,1319,2093],.3,.07);bump(h,.9)},
  h=>{noise('lowpass',180,1,h*.9,.12,.6,1500,0,drive);bits(.02,h-.03,3,180,320,.7,1.2);bump(h,1.15);metal(h,[440,934,1570],.28,.1)},
  h=>{for(let i=0;i<4;i++)wh(.02+i*.15,360+i%2*160,2900,.2,.5,2);tone(170,'sine',.08,.5,.08,480);bump(h,.8)},
  h=>{wh(0,200,1800,h+.02,.7,1.4);boom(h,1);metal(h,[311,466,739,1245],.35,.11);bits(h+.05,.42,8,420,1200,.35,2)},
  h=>{for(const d of[1,1.012,1.5,2.02])tone(74*d,'sawtooth',.12,.75,.13,58*d,.06,drive);noise('bandpass',420,1.6,.14,.7,.5,900,.06,drive);boom(h,1);bits(h+.05,.6,8,1800,4200,.2,1)}],
 paladin:[
  h=>{chord(0,[523,784],.05,.3,.07);wh(0,220,1500,h+.02,.55,1.5);boom(h,.9);metal(h,[392,787,1181,1864],.95,.13)},
  h=>{chord(h*.4,[523,659,784],.03,.8,.1);tone(131,'sine',.12,.7,.2,132,h*.4);noise('highpass',5200,.6,.16,.7,.1,null,h*.3)},
  h=>{wh(0,240,1400,h,.5,1.5);bump(h,1.1);for(const f of[262,392,523,659])tone(f,'triangle',.1,1,.07,null,h);noise('highpass',3600,.7,.05,.9,.12,6500,h);bits(h+.1,.8,8,2600,5200,.1,2)},
  h=>{wh(0,500,3600,h+.08,.5,2);metal(h,[1047,1568,2349],.5,.1);tone(262,'sine',.003,.18,.25,130,h)},
  h=>{rise(0,196,784,h+.05,.16);rise(0,294,1176,h+.05,.08,'triangle');boom(h,.55);chord(h,[523,659,784,1047,1319],.035,1.2,.1);noise('highpass',5600,.6,.15,1.1,.13,null,h)}],
 mage:[
  h=>{pings(0,h,4,2200,3600,.06,.14);noise('highpass',2600,.8,.01,.22,.32,7000,h);chord(h,[1760,2349],.02,.3,.07);tone(420,'sine',.003,.12,.2,180,h)},
  h=>{rise(0,900,2600,h,.05);bump(h,.8);noise('highpass',2200,.7,.004,.4,.4,6500,h);pings(h,.3,12,1700,4300,.07,.3);bits(h+.72,.3,9,2600,5600,.25,5);pings(h+.74,.25,6,2400,4600,.05,.2)},
  h=>{tone(2100,'sine',.003,.45,.12,3100);tone(2800,'sine',.003,.35,.08,1900,.05);noise('highpass',5200,.6,.01,.35,.2);tone(140,'sine',.003,.1,.3,60);tone(520,'sine',.003,.2,.1,1560,.1)},
  h=>{const t=Math.max(0,h-.46);noise('lowpass',300,1,.2,.2,.3,900,0,drive);tone(1500,'sine',.3,.16,.1,170,t);noise('bandpass',2600,1.2,.36,.1,.6,260,t);tone(74,'sine',.003,.95,1.2,23,h);tone(41,'triangle',.005,1,.8,22,h);noise('lowpass',2400,.9,.002,.85,1,55,h,drive);noise('bandpass',900,1,.01,.5,.4,180,h+.06);bits(h+.15,1.1,14,1500,4200,.22,1)},
  h=>{for(let i=0;i<4;i++){const t=h+i*.07,v=.5-i*.1;noise('highpass',2400,.6,.001,.07,v,null,t);tone(rnd(1500,2100),'sawtooth',.001,.09,.2*v,rnd(80,130),t,drive);tone(rnd(700,1100),'square',.001,.05,.12*v,rnd(60,90),t+.02)}bits(0,h,6,3000,6500,.2,1);noise('lowpass',420,1,.03,.7,.4,60,h+.05,drive)}],
 priest:[
  h=>{tone(880,'sine',.02,.3,.12,1760,h*.3);wh(h*.4,900,4200,.26,.35,2.4);chord(h,[1319,1976],.02,.4,.07);tone(220,'sine',.003,.14,.22,110,h)},
  h=>{chord(h*.5,[440,554,659,880],.07,.6,.12);tone(220,'triangle',.1,.8,.08,null,h*.5);noise('highpass',6000,.6,.2,.7,.06,null,h)},
  h=>{rise(0,294,587,h,.1);boom(h,.5);chord(h,[587,740,880,1175],.02,.9,.11);wh(h,400,5200,.55,.4,1.2);noise('highpass',6000,.6,.05,.7,.09,null,h)},
  h=>{chord(h*.2,[523,587,659,784,880,1047,1175],.055,.5,.1);chord(h*.2+.02,[262,392],.1,1,.09,'triangle');noise('highpass',6500,.6,.3,.8,.07,null,h)},
  h=>{rise(0,220,880,h+.04,.2);rise(0,222,1320,h+.04,.1,'triangle');for(const f of[220,331,441,663])tone(f,'sawtooth',.01,.5,.09,f*.97,h,drive);noise('bandpass',1700,1,.01,.5,.5,3800,h);tone(62,'sine',.004,.5,.7,38,h)}],
 hunter:[
  h=>{draw(0,h-.02);twang(h,1.15);wh(h,1200,5200,.22,.5,1.6);bump(h,.45)},
  h=>{wh(0,300,2200,h,.4,1.6);for(let i=0;i<7;i++)twang(h+i*.022,.55);wh(h+.02,900,4200,.24,.4,1.4);bits(h+.2,.12,9,700,1700,.5,3)},
  h=>{wh(0,320,3000,.26,.6,1.5);bits(.02,.35,9,3200,6500,.14,1.2);tone(210,'sine',.01,.2,.1,460);bump(.44,.6)},
  h=>{const t=.2;metal(t,[1480,2217],.08,.1);noise('bandpass',1900,3,.001,.04,.5,null,t);metal(t+.09,[1760],.06,.07);bits(t+.12,h-t-.14,4,2400,3000,.16,8);metal(h,[740,1190,1975],.3,.16);noise('bandpass',3000,1.4,.001,.05,.8,null,h);boom(h+.02,1);bits(h+.1,.6,10,900,3200,.25,1.4)},
  h=>{draw(0,h-.02);twang(h,1);for(let i=0;i<5;i++)tone(rnd(260,420),'sine',.004,.07,.14,rnd(560,820),h+.05+i*.06)}],
 bard:[
  h=>{for(const[t,v]of[[0,.6],[h*.5,.6],[h,1]]){tone(105,'sine',.002,.26,.9*v,46,t);noise('lowpass',900,1,.002,.09,.35*v,200,t)}for(const f of[220,330,440,550])tone(f,'sawtooth',.03,.7,.06,null,h,drive);chord(h,[880,1109],.04,.5,.06,'triangle')},
  h=>{for(let i=0;i<4;i++)noise('lowpass',rnd(260,520),1,.01,.11,.55,90,i*h/4.2,drive);bump(h,1.1);tone(98,'triangle',.004,.7,.3,92,h);metal(h,[392,587],.6,.06);bits(h+.04,.3,6,380,900,.35,2)},
  h=>{noise('bandpass',420,1.2,.35,.45,.5,3200);noise('bandpass',700,1.4,.3,.4,.35,4200,.22);chord(.06,[784,988,1175,1568],.07,.35,.1,'triangle')},
  h=>{rise(0,196,392,h,.1,'triangle');boom(h,.7);chord(h,[494,466,370,247],.07,.6,.11,'triangle');tone(330,'sawtooth',.01,.8,.06,82,h,drive);noise('bandpass',2600,1.2,.01,.6,.25,300,h)},
  h=>{[659,523,440,523,392,330].forEach((f,i)=>{tone(f,'sine',.05,.7,.11,null,i*.14);tone(f*2,'sine',.05,.4,.02,null,i*.14)});noise('bandpass',900,1,.5,.9,.1,420)}],
 rogue:[
  h=>{noise('highpass',2600,.6,.08,.16,.2,900);slice(h-.05,1);slice(h+.02,1);bump(h,.85)},
  h=>{wh(h*.4,500,3600,.24,.5,1.8);for(let i=0;i<9;i++)tone(rnd(2300,4100),'triangle',.001,.07,.07,null,h+i*.014);slice(h,1);slice(h+.1,.8);bits(h+.05,.25,5,2600,4200,.2,5)},
  h=>{noise('lowpass',260,1,h,.06,.7,3200,0,drive);tone(150,'sine',h,.2,.3,60);slice(h,1);slice(h+.06,.7);noise('highpass',3000,.6,.02,.35,.16,800,h)},
  h=>{wh(h*.3,900,5200,.16,.6,2.6);metal(h,[3136,4186],.16,.06)},
  h=>{slice(h*.6,.9);slice(h-.02,1);noise('lowpass',1100,5,.01,.25,.6,160,h);bump(h,.7);for(let i=0;i<8;i++)tone(rnd(180,340),'sine',.006,.08,.16,rnd(420,700),h+.08+i*.1*rnd(.7,1.2))}],
 druid:[
  h=>{bits(0,h,4,700,1500,.2,6);quake(h,1);bits(h,.5,8,700,1900,.3,8)},
  h=>{wh(0,380,4200,h+.02,.65,1.8);noise('highpass',3600,.7,.001,.05,.9,null,h);tone(1900,'triangle',.001,.06,.16,300,h);bits(h+.03,.25,6,2800,5600,.14,1.2)},
  h=>{bits(0,h,7,320,800,.4,9);quake(h*.5,.5);chord(h*.5,[392,523,659,784,1047],.08,.8,.1);noise('highpass',5200,.6,.25,.8,.08,null,h)},
  h=>{quake(h,.6);for(let i=0;i<10;i++)noise('bandpass',rnd(1100,2600),6,.001,.04,.4,null,h+i*.035);wh(h,900,2600,.3,.25,2)},
  h=>{noise('bandpass',300,1.1,h*.9,.25,.6,1900);boom(h,1);quake(h+.02,1);bits(h+.05,.8,12,600,2200,.3,6);noise('highpass',3800,.6,.15,.8,.16,6500,h);chord(h,[196,294,392],.03,.9,.08,'triangle')}]};
 // громкость выровнена по измерениям: метеор тише, хлыст и кинжалы громче
 const KV={warrior:[1,1,1.1,.95,.9],mage:[1.35,1.1,1.1,.66,1.35],priest:[1.4,1.1,1,1.1,1],hunter:[1.15,1.15,1.1,.9,1.4],bard:[1,1,1.35,1,1.2],rogue:[1,1.8,1.2,2,1],druid:[1,1.9,1,1.15,.8],paladin:[.95,1,1,1.4,1]};
 for(const c in KS)S2['c_'+c]=o=>{const i=(o&&o.i)|0;VK*=KV[c][i];KS[c][i](o&&o.h||.18)};

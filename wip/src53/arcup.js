 // Кубок арены: металл и узор зависят от лучшей лиги, с алмазной кубок светится
 acup:{s:1/20,f(v,h,g,r,c,bi){const L=Math.max(1,Math.min(5,bi||1)),M=[0,[0xf6fafd,0xd2dce8,0xa6b4c6,0x75859a],[0xffe07a,0xf0b638,0xc88624,0x8a5418],[0xeefffa,0xb8e8de,0x7cc0b6,0x4c8a82],[0xf6fbff,0xc2e2ff,0x88bcf4,0x5282c6],[0xffe88c,0xffbe48,0xec8430,0xa84a1a]][L],A=[0,0x3a86e0,0xd8402a,0x18b898,0x5a7cff,0xff4a20][L],
   sh=(x,y,z)=>{const q=(x-z)*.1+(y-10)*.045+(HN(x,y,z)-.5)*.5;return M[q<-.72?0:q<.3?1:q<.95?2:3]},gem=(x,y,z)=>{if(L>3){v.s(x,y,z,null);g.s(x,y,z,A)}else v.s(x,y,z,A)};
  dCyl(v,0,0,0,2,y=>y?4.6:5.6,sh);dCyl(v,0,0,2,7,y=>[3.1,2.1,2.7,2.7,2.1][y-2],(x,y,z)=>y===4||y===5?A:sh(x,y,z));
  dCyl(v,0,0,7,18,y=>y<8?3.4:y<9?4.8:y<11?5.9:y<17?6.5:7.1,(x,y,z,d,k)=>y>10&&d<k-1.6?null:y===13||y===14?M[3]:sh(x,y,z));
  // пояс из листьев и камень спереди
  for(let i=0;i<24;i++){const a=i/24*2*PI,x=Math.round(Math.cos(a)*6.3-.5),z=Math.round(Math.sin(a)*6.3-.5);if(z<3||Math.abs(x+.5)>3)v.s(x,13+(i&1),z,A)}
  hB(v,-2,12,5,4,4,2,M[0]);for(let x=-1;x<1;x++)for(let y=13;y<15;y++)gem(x,y,7);
  // ручки: дуги по бокам
  for(const s of[-1,1])for(let i=0;i<=26;i++){const a=-1.75+i/26*3.5,X=Math.round(s*(6.3+Math.cos(a)*3.7)-.5),Y=Math.round(12.2+Math.sin(a)*4.1-.5);for(let z=-1;z<1;z++)v.s(X,Y,z,M[i<9?2:i<18?1:0])}
  // высшие лиги носят крышку: у платины шар, у алмаза гранёный камень, у легенды корона
  if(L>2){dCyl(v,0,0,18,20,y=>y<19?6.6:4.8,sh);if(L===3)ELL(v,0,21.8,0,2.4,2.4,2.4,(x,y)=>y>22?M[0]:M[1]);else if(L===4)dCyl(g,0,0,20,25,y=>[1.6,2.6,2.6,1.9,1.1][y-20],(x,y)=>y>22?0x9ab4ff:A);else{dCyl(v,0,0,20,22,4.4,(x,y,z,d)=>d<2.8?null:M[1]);for(let i=0;i<8;i++){const a=i/8*2*PI+.39,x=Math.round(Math.cos(a)*3.8-.5),z=Math.round(Math.sin(a)*3.8-.5);v.s(x,22,z,M[0]);v.s(x,23,z,M[0]);if(i%2)v.s(x,24,z,M[1])}ELL(g,0,21.4,0,2.4,1.9,2.4,A)}}}},

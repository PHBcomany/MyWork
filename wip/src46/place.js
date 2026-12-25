 // предметы этажа: сетка общая у всех одинаковых, материал один. Клетки с украшениями помним: там не вырастет руда
 let hole=-1;const dcell=new Set();
 function propM(k,i){const m=new THREE.Mesh(propG(k,BIO.indexOf(B),i||0),PRM);m.userData.keep=1;m.castShadow=m.receiveShadow=true;return m}
 function deco(kind,k){const D=PROP[kind],p=cpos(k),op=(a,b)=>grid[k+b*N+a]?0:1,wx0=op(1,0)-op(-1,0),wz=op(0,1)-op(0,-1),n=Math.random()*D.n|0,m=propM(kind,n),s=rnd(D.sc[0],D.sc[1]),x=p.x+wx0*rnd(.15,.45)+rnd(-.2,.2),z=p.z+wz*rnd(.1,.35)+rnd(-.2,.2);
  dcell.add(k);m.scale.setScalar(s);m.position.set(x,gh[k],z);m.rotation.y=-wx0*.55+rnd(-.5,.5);lvl.add(m);if(D.l){const c=D.l[0]||D.pal[n%D.pal.length][1];LTS.push({x,z:z+.2,y:D.l[1]*s,c,k:D.l[2],r:D.l[3]*(.7+s*.3)})}return m}

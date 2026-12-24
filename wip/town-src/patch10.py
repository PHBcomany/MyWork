# ночь: лунный свет и тёплые фонари; кнопка «Назад» на Android; номер версии; звук и сохранение при сворачивании
import sys
p=sys.argv[1]
s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:110],s.count(a))
    s=s.replace(a,b)
VER='41'
# ---- ночь ----
# места фонарей собираются прямо при постройке города: светящийся кубик фонарного цвета это лампа
rep("function HB(){const P=[],N=[],U=[],C=[],I=[],","let LMC=null;\nfunction HB(){const P=[],N=[],U=[],C=[],I=[],")
rep(" ob(c,u,v,w,lu,lv,lw,col,k,o){const m="," ob(c,u,v,w,lu,lv,lw,col,k,o){if(k===7&&LMC&&(col===0x6a4a20||col===0xffb050))LMC.push([c[0],c[1],c[2],lu,col]);const m=")
rep("enter(arg){qInit();if(!built){built=true;build()}","enter(arg){qInit();if(!built){built=true;LMC=[];build();const L=LMC;LMC=null;try{const G=[],H=[];for(const[x,y,z,w,col]of L){const f=col===0xffb050;H.push([x,y,z,w<.2?.75:w>.3?2.2:1.5,f?0xff9a40:0xffb458]);G.push(w<.2?[x,y,z,2.2,0xffc050,.2]:w>.3?[x,y,z,5.6,0xffb040,1.1]:w>.24?[x,y,z,5.4,0xffc64c,1.15]:[x,y,z,4,f?0xffa03c:0xffbc48,f?1.1:.6])}for(const q of smokes)if(q[3]==='fire')G.push([q[0],q[1],q[2],7,0xffae50,1]);sc.userData.lm=lightMap(G,-92,-82,184);sc.userData.hal=halos(sc,H)}catch(e){console.warn(e)}}")
rep("function dayNight(sc){if(!sc)return;const u=sc.userData;if(!u.dn){u.dn={L:[],bg:sc.background&&sc.background.clone(),fog:sc.fog&&sc.fog.color.clone()};sc.traverse(o=>{if(o.isHemisphereLight||o.isDirectionalLight)u.dn.L.push([o,o.intensity])})}",
"""// карта ночного света: вид сверху, в каждой точке сумма света фонарей вокруг. G: [x,y,z,радиус,цвет,сила]. Читает её lmHook, один раз на точку экрана
function lightMap(G,x0,z0,sz){const N=256,F=new Float32Array(N*N*3),D=new Uint8Array(N*N*4),c=new THREE.Color(),q=N/sz;
 for(const[x,,z,r,col,pw]of G){c.setHex(col);const X=(x-x0)*q,Z=(z-z0)*q,R0=r*q;for(let j=Math.max(1,Math.floor(Z-R0));j<=Math.min(N-2,Z+R0);j++)for(let i=Math.max(1,Math.floor(X-R0));i<=Math.min(N-2,X+R0);i++){const d=1-((i+.5-X)**2+(j+.5-Z)**2)/(R0*R0);if(d<=0)continue;const k=(j*N+i)*3,v=d*d*(pw||1);F[k]+=c.r*v;F[k+1]+=c.g*v;F[k+2]+=c.b*v}}
 for(let i=0;i<N*N;i++){const a=F[i*3],b=F[i*3+1],e=F[i*3+2],m=Math.max(a,b,e),t=m>0?(1-Math.exp(-m*1.15))/m*255:0;D[i*4]=a*t;D[i*4+1]=b*t;D[i*4+2]=e*t;D[i*4+3]=255}
 const T=new THREE.DataTexture(D,N,N,THREE.RGBAFormat);T.magFilter=T.minFilter=THREE.LinearFilter;T.needsUpdate=true;T.userData={rc:[x0,z0,1/sz,1/sz]};return T}
// сияние у стекла. H: [x,y,z,размер,цвет]
const MOON=new THREE.Color(0x8fa8ff);
function halos(sc,H){const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);for(const[o,v]of[[0,255],[.14,190],[.36,78],[.68,18],[1,0]])g.addColorStop(o,`rgb(${v},${v},${v})`);x.fillStyle=g;x.fillRect(0,0,64,64);
 const mt=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending});
 mt.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace('#include <project_vertex>','float gs=length(instanceMatrix[0].xyz);vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);mvPosition.xy+=position.xy*gs;gl_Position=projectionMatrix*mvPosition;vec4 gq=projectionMatrix*vec4(mvPosition.xy,mvPosition.z+gs*.3,1.);gl_Position.z=gq.z/gq.w*gl_Position.w;')};
 const im=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),mt,H.length),m=new THREE.Matrix4(),q=new THREE.Quaternion(),v=new V3(),z=new V3(),c=new THREE.Color();H.forEach((s,i)=>{im.setMatrixAt(i,m.compose(v.set(s[0],s[1],s[2]),q,z.setScalar(s[3])));im.setColorAt(i,c.setHex(s[4]))});im.frustumCulled=false;im.visible=false;im.renderOrder=8;im.userData.dyn=1;sc.add(im);return im}
function dayNight(sc){if(!sc)return;const u=sc.userData;if(!u.dn){u.dn={L:[],bg:sc.background&&sc.background.clone(),fog:sc.fog&&sc.fog.color.clone()};sc.traverse(o=>{if(o.isHemisphereLight||o.isDirectionalLight)u.dn.L.push([o,o.intensity,o.color.clone()])})}""")
rep("k=SET.daynight?Math.max(.38,Math.min(1,.62+sun*.6)):1;","k=SET.daynight?Math.max(.44,Math.min(1,.62+sun*.6)):1;if(u.lm){const n=Math.max(0,Math.min(1,(.86-k)/.36)),T=u.inn&&u.lmI||u.lm;LMU.a.value=n;LMU.map.value=T;LMU.rc.value.fromArray(T.userData.rc);u.hal.visible=n>.01;u.hal.material.color.setScalar(n)}else LMU.a.value=0;")
# сам свет: каждый обычный материал умножает свой цвет на карту света; ночью один запрос к картинке, днём и в подземелье ничего
rep("function cutMat(m){",r"""const LMU={map:{value:null},rc:{value:new THREE.Vector4(0,0,1,1)},a:{value:0}};
THREE.Material.prototype.onBeforeCompile=function(h){if(!h.vertexShader||h.vertexShader.indexOf('#include <project_vertex>')<0||h.fragmentShader.indexOf('#include <fog_fragment>')<0)return;h.uniforms.lmM=LMU.map;h.uniforms.lmR=LMU.rc;h.uniforms.lmA=LMU.a;
 h.vertexShader='varying vec3 vLM;\n'+h.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvec4 lmw=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nlmw=instanceMatrix*lmw;\n#endif\nvLM=(modelMatrix*lmw).xyz;');
 h.fragmentShader='uniform sampler2D lmM;uniform vec4 lmR;uniform float lmA;varying vec3 vLM;\n'+h.fragmentShader.replace('#include <fog_fragment>','if(lmA>0.){vec3 lq=gl_FragColor.rgb*(1.+texture2D(lmM,(vLM.xz-lmR.xy)*lmR.zw).rgb*(3.*lmA*(1.-smoothstep(2.8,7.,vLM.y))));gl_FragColor.rgb=lq/max(1.,max(lq.r,max(lq.g,lq.b)));}\n#include <fog_fragment>')};
function cutMat(m){""")
rep("if(cur===views.city||cur===views.home)dayNight(cur.sc);","if(cur===views.city||cur===views.home)dayNight(cur.sc);else LMU.a.value=0;")
rep("u.dn.k=k;for(const[o,i]of u.dn.L)o.intensity=i*k;const night=new THREE.Color(0x141a34);","u.dn.k=k;const nk=1-(k-.44)/.56;for(const[o,i,c]of u.dn.L){o.intensity=i*k*(1+nk*.12);o.color.copy(c).lerp(MOON,nk*.62)}const night=new THREE.Color(0x141a34);")
rep("lerp(night,1-(k-.38)/.62)","lerp(night,nk)",2)
# двор: фонарные столбы, крыльцо, костёр, кузня, портал; внутри дома очаг и свеча
rep("\n views.home={sc,cam,ui:'#ui-home',","\n try{const G=[],H=[];for(const[x,z]of LP){const d=x<0?.4:-.4;G.push([x+d,1,z,4.8,0xffc64c,1.1]);H.push([x+d,1.92,z,1.3,0xffb458])}for(const x of[-1.3,1.3]){G.push([x*1.25,1.6,5.9,4,0xffbc48,.7]);H.push([x*1.25,2.38,5.75,1.2,0xffb458])}G.push([CF.x,.6,CF.z,5.4,0xffae58,.75],[-5.3,.8,5.8,3.4,0xff7a30,.8],[0,2,18.6,6,0x58e8d8,.18]);H.push([CF.x,.7,CF.z,2.4,0xff7a30],[-1.75,1.2,-3.6,.9,0xffc070]);sc.userData.lm=lightMap(G,-34,-34,68);sc.userData.lmI=lightMap([...G,[3.75,1,-3.6,6,0xff8c40,1.1],[-1.75,1.2,-3.6,5,0xffb868,1],[-4.6,1.2,1.5,4,0xffa858,.7],[2.5,1.2,2,4.4,0xffa858,.6]],-34,-34,68);sc.userData.hal=halos(sc,H)}catch(e){console.warn(e)}\n views.home={sc,cam,ui:'#ui-home',")
rep("const houseFx=(dt,T)=>{const p=P.pos,inn=p.x>-7&&p.x<7&&p.z<4.25&&p.z>-9;","const houseFx=(dt,T)=>{const p=P.pos,inn=p.x>-7&&p.x<7&&p.z<4.25&&p.z>-9;sc.userData.inn=inn;")
rep("PV.r.render(PV.","LMU.a.value=0;PV.r.render(PV.")
rep("R.setRenderTarget(rt);R.render(scn,cm);","LMU.a.value=0;R.setRenderTarget(rt);R.render(scn,cm);")
# ---- окна ----
# Escape не закрывает окно, в котором обязательно нужно выбрать ответ (например, «Вы погибли»)
rep("if($('#modal').classList.contains('on')){if(e.code==='Escape')closeModal();return}","if($('#modal').classList.contains('on')){if(e.code==='Escape'){const x=$('#modal .mx');if(x)x.click()}return}\n if($('#crw').classList.contains('on')){if(e.code==='Escape')closeCraft();return}")
# кнопка «Назад» на Android: 1 значит «игра всё сделала сама», 0 значит «свернуть игру»
rep("function closeModal(){","""let BKT=0;window.dgBack=()=>{const on=q=>{const e=$(q);return e&&e.classList.contains('on')};try{if(document.activeElement&&document.activeElement.tagName==='INPUT'){document.activeElement.blur();return 1}
 if(on('#modal')){const x=$('#modal .mx');if(x)x.click();return 1}if(on('#inv')){closeInv();return 1}if(on('#vend')){closeVend();return 1}if(on('#crw')){closeCraft();return 1}if(on('#bigmap')){$('#bigmap').click();return 1}
 if(document.body.classList.contains('mopen')){document.body.classList.remove('mopen');return 1}if(cur===views.prof){go('home');return 1}if(cur===views.create&&DB.chars.length){go('chars');return 1}}catch(e){}
 const t=Date.now();if(t-BKT<2500)return 0;BKT=t;toast('Нажмите «Назад» ещё раз, чтобы свернуть игру');return 1};
function closeModal(){""")
# ---- сворачивание: сохранить героя и выключить звук ----
rep(" const wake=()=>{init();"," document.addEventListener('visibilitychange',()=>{if(ac)try{document.hidden?ac.suspend():on&&ac.resume()}catch(e){}});\n const wake=()=>{init();")
rep("const clock=new THREE.Clock();","document.addEventListener('visibilitychange',()=>{if(document.hidden&&S)try{save()}catch(e){}});\nconst clock=new THREE.Clock();")
# на ноутбуке с двумя видеокартами браузер берёт быструю
rep("new THREE.WebGLRenderer({canvas:cv,antialias:!LOWGFX})","new THREE.WebGLRenderer({canvas:cv,antialias:!LOWGFX,powerPreference:'high-performance'})")
# телефон сразу открывается с кнопками на экране, не дожидаясь первого касания
rep("setTouch(matchMedia('(pointer:coarse)').matches);","setTouch(matchMedia('(pointer:coarse)').matches||/Android|iPhone|iPad/i.test(navigator.userAgent));")
# после запуска игры у героя было 100 здоровья вместо полного
rep("face:0,hp:100,max:100,","face:0,hp:0,max:100,")
# ---- номер версии ----
rep("${opt('daynight',false,'Всегда день')}</div>`,[['Готово']]);","${opt('daynight',false,'Всегда день')}</div><p class=\"sm dim\" style=\"margin-top:14px\">Версия игры: "+VER+"</p>`,[['Готово']]);")
open(p,'w',encoding='utf-8').write(s);print('patch10 ok',len(s))

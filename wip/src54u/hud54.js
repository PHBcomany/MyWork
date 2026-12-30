 // ===== Временные усиления: ряд значков у ног героя, запас щита на полосе здоровья, запасной заряд умения =====
 // вид: имя, значок, цвет, пояснение
 const BFD={atk:['Знак силы','up','#b0482a',()=>'урон выше'],def:['Каменная кожа','shield','#48608a',()=>'урон по вам ниже'],spd:['Попутный ветер','dash','#2f7a58',()=>'бег быстрее'],
  tdr:['Вызов','taunt','#a03a22',v=>`урон по вам ниже на ${v}%`],rage:['Боевой раж','blade','#a8322a',v=>`урон +${v}%`],frenzy:['Неистовство','burst','#b0302a',()=>'удары быстрее и лечат'],
  wing:['Крылья рассвета','dash','#b08a2a',v=>`бег быстрее на ${v}%`],jolt:['Заряд','bolt','#2a5ab0',v=>`урон +${v}%`],trans:['Преображение','sun','#b88a24',v=>`урон +${v}%`],
  shdw:['Из тени','blade','#5a3a8a',v=>`урон +${v}%`],crs:['Кровавая серия','burst','#8a2a5a',v=>`урон +${v}%`],wind:['Азарт погони','dash','#3a7a4a',v=>`бег быстрее на ${v}%`],
  nc:['Танец смерти','blade','#8a2a2a',()=>'следующий удар критический'],amb:['Невидимка','cape','#4a3a7a',()=>'следующий удар на 60% сильнее'],hid:['Дымовая завеса','cape','#3a3a52',()=>'враги вас не видят'],
  hot:['Лечение','heart','#2f7a3a',()=>'здоровье растёт само'],shd:['Щит','shield','#b08a2a',v=>`примет ещё ${v} урона`],ice:['Ледяная глыба','snowb','#3a7ab0',()=>'урон не проходит'],curse:['Проклятие','orb','#6a2a6a',()=>'снимет зелье или лечение']};
 const BFE={},bfV=v=>String(Math.round(v*10)/10).replace('.',',');let BFW=null;
 function bfList(){const L=[],b=P.tb||{},add=(k,t,v,n)=>{if(t>.05)L.push([k,t,v||0,n||0])};if(P.shd>0)add('shd',P.sht,Math.ceil(P.shd),Math.ceil(P.shd));add('ice',(P.iceT||0)-TT);add('tdr',b.tdr?b.tdr.t:0,b.tdr?b.tdr.v:0);
  if(P.bf)for(const k of['atk','def','spd'])if(P.bf[k])add(k,P.bf[k][0]);for(const k of['rage','frenzy','wing','jolt','trans','shdw','crs','wind'])if(b[k])add(k,b[k].t,b[k].v,b[k].n);
  if(P.hot)add('hot',P.hot.t);if(P.nc)add('nc',99);if(tal('ambu'))add('amb',(P.ambT||0)-TT);add('hid',(P.hidT||0)-TT);add('curse',P.curse||0);return L}
 function chips(){const el=BFW||(BFW=$('#bfs')),L=ANON||P.dead||rcL?[]:bfList(),on={};
  for(const[k,t,v,n]of L){on[k]=1;let o=BFE[k];if(!o){const d=BFD[k],s=document.createElement('span');s.className='bf';s.innerHTML=`<span class="ic" style="--c:${d[2]}">${svg(d[1])}</span><span class="cd"></span><b></b><i class="n" hidden></i>`;el.appendChild(s);o=BFE[k]={s,T:t,l:t,p:-1,q:'',w:'',b:s.children[2],n:s.children[3]}}
   if(t>o.l+.05||t>o.T)o.T=t;o.l=t;const p=t>90?0:Math.round((1-t/o.T)*50)/50,q=t>90?'':String(Math.ceil(t)),w=n+'|'+v;if(p!==o.p)o.s.style.setProperty('--p',o.p=p);if(q!==o.q)o.b.textContent=o.q=q;if(w!==o.w){o.w=w;o.n.hidden=!n;o.n.textContent=n;const d=BFD[k];o.s.dataset.n=`${d[0]}: ${d[3](bfV(v))}`}}
  for(const k in BFE)if(!on[k]){BFE[k].s.remove();delete BFE[k]}}
 // запасной заряд: цифра на кнопке, сколько раз умение можно применить прямо сейчас
 function chgBadge(s,i){const n=chg(i)?(P.cd[i]<=0?2:P.cx&&P.cx[i]?1:0):-1;if(s._c===n)return;s._c=n;let b=s.querySelector('.n');if(n<0){if(b)b.remove();s.classList.remove('chg');return}if(!b){b=document.createElement('i');b.className='n';s.appendChild(b)}b.textContent=n;s.classList.toggle('chg',n===1)}

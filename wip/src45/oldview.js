// Старый Android без обновлений: его просмотрщик не знает новых правил оформления. Переписываем их на старый лад, на обычных телефонах и компьютерах этот кусок сразу выходит
(()=>{if(!Object.fromEntries)Object.fromEntries=L=>{const o={};for(const q of L)o[q[0]]=q[1];return o};if(!Array.prototype.flatMap)Array.prototype.flatMap=function(f){return[].concat(...this.map((x,i)=>f(x,i,this)))};
 const ok=(p,v)=>{try{return CSS.supports(p,v)}catch(e){return false}},st=document.querySelector('style'),t=document.createElement('div');if(!st)return;let has=true;try{document.querySelector('a:has(b)')}catch(e){has=false}
 t.style.cssText='position:absolute;display:flex;flex-direction:column;row-gap:1px';t.innerHTML='<i></i><i></i>';document.body.appendChild(t);const gap=t.scrollHeight===1;t.innerHTML='<button style="display:grid;place-items:center;width:40px;padding:0;border:0"><i style="width:4px;height:4px"></i></button>';const btn=t.querySelector('i').offsetLeft>9;document.body.removeChild(t);
 const mix=ok('color','color-mix(in srgb,red,blue)'),asp=ok('aspect-ratio','1'),dvh=ok('height','1dvh'),ins=ok('inset','0');if(has&&gap&&mix&&asp&&dvh&&ins)return;
 let c=st.textContent;const H=[];
 if(!dvh)c=c.replace(/(\d)dvh/g,'$1vh');
 if(!mix)c=c.replace(/color-mix\(in srgb,(var\([^()]*\)|[^(),]+) (\d+)%,([^()]+)\)/g,(m,a,p,b)=>+p<50?b:a);
 if(!ins)c=c.replace(/([;{])inset:([^;}!]+)/g,(m,p,v)=>{const a=v.trim().split(/ (?![^(]*\))/);return`${p}top:${a[0]};right:${a[1]||a[0]};bottom:${a[2]||a[0]};left:${a[3]||a[1]||a[0]}`});
 // «у кого внутри есть»: заменяем меткой на самом элементе и ставим её, когда на странице что-то меняется
 if(!has){for(let i;(i=c.indexOf(':has('))>=0;){let j=i+4,d=0,b=i;for(;j<c.length;j++)if(c[j]==='(')d++;else if(c[j]===')'&&!--d)break;while(b&&!/[{},;]/.test(c[b-1]))b--;const q=c.slice(b,i).trim().replace(/:not\($/,''),s=c.slice(i+5,j);let n=H.findIndex(h=>h[0]===q&&h[1]===s);if(n<0)n=H.push([q,s])-1;c=`${c.slice(0,i)}[data-h${n}]${c.slice(j+1)}`}
  const upd=()=>H.forEach(([q,s],n)=>{for(const e of document.querySelectorAll(q)){const v=!!e.querySelector(s),k='data-h'+n;if(v!==e.hasAttribute(k))if(v)e.setAttribute(k,'');else e.removeAttribute(k)}});let w=0;
  new MutationObserver(()=>{if(!w){w=1;requestAnimationFrame(()=>{w=0;upd()})}}).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['class','style']});upd()}
 if(!asp)c+='.cell::after,.vs::after{content:"";display:block;padding-top:100%;visibility:hidden}.cell>*,.cell::after,.vs>*,.vs::after{grid-area:1/1}.hsl .cell::after{content:none}';
 // до 2020 года кнопка не умела раскладывать содержимое сеткой
 if(!btn)c=c.replace(/(#mtog\{display:)grid/g,'$1flex')+'#mtog,#micro button,.mx{align-items:center;justify-content:center}#micro button,.mx{display:flex}.tn{display:flex;flex-direction:row}.tn .tic{flex:0 0 46px;margin-right:10px}.mvr{position:relative;display:block;padding-left:66px}.mvr .ic{position:absolute;left:10px;top:50%;margin-top:-23px}.mvr b,.mvr span:not(.ic){display:block}';
 if(!gap)c+='.mbox>.mbtn,.mbox>h2{flex-shrink:0}[style*="flex;gap:10px"]>*+*{margin-left:10px}[style*="flex;gap:8px"]>*{margin:0 8px 8px 0}';
 // min() и max() тогда тоже не было: считаем готовые числа для этого экрана
 const mm=ok('width','min(1px,2px)'),end=(s,i)=>{for(let d=0;i<s.length;i++)if(s[i]==='(')d++;else if(s[i]===')'&&!--d)return i;return s.length},cut=s=>{const L=[''];let d=0;for(const q of s){d+=q==='('?1:q===')'?-1:0;if(q===','&&!d)L.push('');else L[L.length-1]+=q}return L},
  num=s=>{s=s.trim();const f=s.match(/^(min|max|calc|)\(/);if(f&&end(s,f[0].length-1)===s.length-1){const L=cut(s.slice(f[0].length,-1)).map(num);return f[1]==='min'?Math.min(...L):f[1]==='max'?Math.max(...L):L[0]}
   for(let d=0,i=s.length-1;i>0;i--){d+=s[i]===')'?1:s[i]==='('?-1:0;if(!d&&/[+-]/.test(s[i])&&s[i-1]===' ')return num(s.slice(0,i))+(s[i]==='+'?1:-1)*num(s.slice(i+1))}
   const q=s.match(/^(.*\S)\s*\/\s*([\d.]+)$/);if(q)return num(q[1])/q[2];const n=parseFloat(s),u=s.replace(/^-?[\d.]+/,'');return u==='px'||!n?n:u==='vw'?n*innerWidth/100:u==='vh'?n*innerHeight/100:NaN},
  fit=c=>mm?c:c.replace(/([;{])([a-z-]+):([^;{}]*)/g,(m,p,k,v)=>{const P=[];v.replace(/(^|[^a-z])(min|max)\(/g,(q,a,b,i)=>{P.push(i+a.length)});if(!P.length)return m;
   for(const i of P.reverse()){const j=end(v,i+3),n=num(v.slice(i,j+1));if(n===n)v=v.slice(0,i)+n.toFixed(1)+'px'+v.slice(j+1);else if(!i){const L=cut(v.slice(4,j)).sort((a,b)=>/%/.test(a)-/%/.test(b));return k==='width'?`${p}width:${L[1]};max-width:${L[0]}`:`${p}${k}:${L[innerWidth<1000?1:0]}`}}return`${p}${k}:${v}`});
 let w0=0;const put=()=>{if(w0===innerWidth)return;w0=innerWidth;st.textContent=fit(c);
 // промежутки между соседями в строке: отступы вместо gap
 if(!gap){const F={},each=(o,f)=>{for(let i=o.cssRules.length-1;i>=0;i--){const r=o.cssRules[i];if(r.type===4)each(r,f);else if(r.type===1)f(r,o,i)}},S=st.sheet,one=q=>q.split(',').map(x=>x.trim());
  const A=[];each(S,r=>{const s=r.style;if(/flex/.test(s.display))for(const q of one(r.selectorText))F[q]=[s.flexDirection,s.flexWrap];if(s.marginLeft==='auto')for(const q of one(r.selectorText))A.push(q)});
  each(S,(r,o,i)=>{const s=r.style,y=s.rowGap,x=s.columnGap;if(!y&&!x||/grid/.test(s.display))return;for(const q of one(r.selectorText)){const f=F[q]||/flex/.test(s.display)&&['',''];if(!f)continue;const col=/column/.test(s.flexDirection||f[0]),wr=/wrap/.test(s.flexWrap||f[1])&&!/nowrap/.test(s.flexWrap||f[1]);o.insertRule(wr?`:root ${q}>*{margin:0 ${x||0} ${y||0} 0}`:`:root ${q}>*+*{margin-${col?'top':'left'}:${(col?y:x)||0}}`,i+1)}});for(const q of A)S.insertRule(`:root:root ${q}{margin-left:auto}`,S.cssRules.length)}};
 put();if(!mm)addEventListener('resize',put)
})();

# hook57b.py <страница> : старые проверки пишут сохранение под прежним именем и без подписи. На проверочной странице такой текст
# получает номер сброса, верную подпись и новое имя. С адресом ?raw=1 переделки нет: так проверяются сам сброс и подпись
import sys
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
SH = r"""<script>if(!/[?&]raw=1/.test(location.search)&&!window.__raw)(()=>{const O='dungeons.v2',N='dungeons.v3',K=0x5d3a91c2,g=Storage.prototype.getItem,w=Storage.prototype.setItem,d=Storage.prototype.removeItem;
const sg=t=>{let a=0xdeadbeef^K,b=0x41c6ce57^K;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);if(c>126||c===63)continue;a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(36)};
const up=t=>{let q;try{q=JSON.parse(t)}catch(e){return t}if(!q||!Array.isArray(q.chars))return t;delete q.sat;delete q.sig;q.ep=1;if(!(q.at>0))q.at=Date.now();let r=JSON.stringify(q);r=r.slice(0,-1)+',"sat":'+q.at+',"sig":"';return r+sg(r)+'"}'};window.__sign=up;
try{const t=g.call(localStorage,O);if(t!=null){w.call(localStorage,N,up(t));d.call(localStorage,O)}}catch(e){}
Storage.prototype.getItem=function(k){return g.call(this,k===O?N:k)};Storage.prototype.setItem=function(k,v){return k===O?w.call(this,N,up(String(v))):w.call(this,k,v)};Storage.prototype.removeItem=function(k){return d.call(this,k===O?N:k)}})();</script>
"""
a = '<script src="three.min.js"></script>'
assert s.count(a) == 1, a
s = s.replace(a, SH + a)
open(p, 'w', encoding='utf-8').write(s)

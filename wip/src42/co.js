// ===== Игра вместе: общее для сети и подземелья =====
const GAMEV=42;
// Врагов этажа ведёт один игрок (own), остальные показывают их по его данным. Урон по своему герою каждый считает сам.
const CO={list:[],hs:null,own:true,ow:null,me:'',ek:1,fk:'',sd:0,md:0,want:null,ev:[],n:0,hits:[],hn:0,now:0,wait:0,wt:0,
 // событие для друзей на этом этаже: хранится полторы секунды и уходит с каждым сообщением, поэтому не теряется
 push(...a){if(!this.list.length)return;a.unshift(++this.n);a.t=performance.now();this.ev.push(a);if(this.ev.length>90)this.ev.shift();this.now=1},
 // удар по врагу, которого ведёт другой игрок. fl: 1 крит, 2 оглушение, 4 у меня этот враг уже погиб
 hit(id,d,fl){const h=[++this.hn,id,Math.round(d*10)/10,fl|0];h.t=performance.now();this.hits.push(h);if(this.hits.length>60)this.hits.shift();this.now=1},
 // чем больше героев на этаже, тем крепче враги. Героические подземелья уже рассчитаны на группу
 k(){return HEROIC?1:1+.5*this.list.length},
 say(t){toast(t);this.push('m',t)},
 // кто раньше вошёл на этаж, тот и ведёт врагов
 first(a,ka,b,kb){return ka!==kb?ka<kb:a.length!==b.length?a.length<b.length:a<b}};
const r2=v=>Math.round(v*100)/100;

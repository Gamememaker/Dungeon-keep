/* GAME LOGIC: waves, combat, gold, floors. Heroes spawn via heroKind() in heroes.js */
const ESS_MUL={g:2.6,m:1.6,k:2.2,r:1.3}; // essence multiplier per hero type
const fmt=ms=>Math.floor(ms/36e5)+'h '+Math.ceil(ms%36e5/6e4)+'m';
/* collection: G.mons = one record per owned monster (see mkInst in core.js). Only monsters of the selected portal (G.portal) are deployed.
 * Monster Quarters: registered monsters (inst.reg) can never be deleted by combat death. A registered monster that dies is 'Dead' for the rest of
 * the battle (s.dead[uid]), then 'Recovering' for RECOVER_MS, then 'Available' again, free of charge. A normal monster that dies is deleted. */
const QUARTERS=[{cap:3,cost:0},{cap:5,cost:500},{cap:8,cost:1200},{cap:12,cost:2800},{cap:18,cost:6000}],RECOVER_MS=5000;
const qLv=()=>Math.max(1,Math.min(QUARTERS.length,G.quarters||1)),qCap=()=>QUARTERS[qLv()-1].cap,qUsed=()=>G.mons.filter(x=>x.reg).length,qFree=()=>qCap()-qUsed();
const instOf=uid=>G.mons.find(x=>x.uid==uid),instsOf=i=>G.mons.filter(x=>x.id==T[i].id);
const onField=uid=>!!s&&s.slots.some(r=>r.some(m=>m&&m.u==uid&&m.st!='dead'));
/* status of one monster record: Deployed | Dead | Recovering | Available */
const statusOf=x=>onField(x.uid)&&!s.over?'Deployed':(s&&s.dead&&s.dead[x.uid])?'Dead':(x.rec||0)>Date.now()?'Recovering':'Available';
const ready=x=>statusOf(x)=='Available'&&!(s&&s.slots.some(r=>r.some(m=>m&&m.u==x.uid)));
const owned=i=>instsOf(i).length,avail=i=>instsOf(i).filter(ready).length,deployed=i=>instsOf(i).filter(x=>statusOf(x)=='Deployed').length,hid=i=>T[i].dim!=G.portal,run=i=>!!s&&avail(i)>0,open=i=>owned(i)>0;
/* which copy goes onto a pad: registered first, then the most upgraded */
let wantU=0;/* monster chosen in the Quarters lobby: deployed first, free of charge */
const pickInst=i=>instsOf(i).find(x=>x.uid==wantU&&ready(x))||instsOf(i).filter(ready).sort((a,b)=>(b.reg-a.reg)||(b.up-a.up)||(b.xp-a.xp)||(a.uid-b.uid))[0];
let _qs=0;const qSave=()=>{clearTimeout(_qs);_qs=setTimeout(save,400)};
const PL=300,MAXF=4,sm=st=>1+.35*(st-1),stars=n=>'★'.repeat(n);
/* slot layout: blockers (even) stand on the hero lane, supports (odd) one step behind; mirrored on odd floors */
const SX=i=>66+i*44,MX=(f,i)=>f%2?360-SX(i):SX(i),SY=i=>i%2?212:232;
let s,sel=null,pick=0,speed=1,last=0,note='',vf=0,cur='home';
const starOf=i=>1,spdMul=st=>1+.04*(st-1),levelOf=i=>Math.min(100,G.levels[T[i].n]||1),lvMul=lv=>1+.035*(lv-1),lx=h=>{const f=Math.floor(h.d/PL),t=h.d-f*PL;return f%2==0?30+t:330-t},dist=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*.5);
function init(){s={dead:{},skillCd:0,flash:0,cast:0,lives:10+F('tower'),wave:Math.max(1,(G.best||1)-1),farm:(G.best||1)>1,floors:1,slots:[],heroes:[],pop:[],proj:[],queue:0,sp:0,active:false,over:false};for(let f=0;f<MAXF;f++)s.slots.push([null,null,null,null,null]);Object.defineProperty(s,'gold',{get:()=>G.gold,set:v=>{G.gold=Math.max(0,Math.floor(v));qSave()},enumerable:true});sel=null;vf=0;note=''}
const digCost=()=>100*s.floors;
const maxHp=m=>T[m.t].hp*sm(m.star)*lvMul(levelOf(m.t))*(1+.2*(m.lv-1))*(lord().hp||1)*(1+.08*F('infirm'));
const upc=m=>40*m.lv;
function hpos(h){const f=Math.floor(h.d/PL),t=h.d-f*PL;return{f,x:f%2==0?30+t:330-t,y:232}}
const dmgOf=m=>T[m.t].dmg*(1+.5*(m.lv-1))*sm(m.star)*lvMul(levelOf(m.t))*(lord().dmg||1)*(1+.06*F('forge'));
function newM(t,i,f){const u=pickInst(t);if(u&&u.uid==wantU)wantU=0;const m={u:u&&u.uid,reg:!!(u&&u.reg),t,i,f,lv:u?u.up:1,cd:0,rev:0,born:performance.now()/1000,star:starOf(t),x:MX(f,i),y:SY(i),hx:MX(f,i),hy:SY(i),st:'idle',at:0,ph:0,ihT:0,hurtT:0,deadT:0,dir:f%2?1:-1,h:0};m.max=m.hp=maxHp(m);calc(m);return m}
function calc(m){const D=T[m.t],st=m.star;m.rate=D.rate/spdMul(st);m.rng=D.melee?0:D.range*(1+.05*(st-1));m.reach=D.melee?D.range*.75:0;m.dm=dmgOf(m);m.slow=D.slow?1.2+.15*(st-1):0;m.ao=D.aoe?D.aoe+5*(st-1):0;m.dur=Math.min(.45,m.rate*.9);m.spd=D.spd||(D.slow?40:58);m.cl=D.cleave||0;m.stun=D.stun||0;m.aura=D.aura||0}
function abilityText(i,st){const D=T[i];return 'Attack speed +'+Math.round((spdMul(st)-1)*100)+'%'+(D.melee?'':' · Range +'+5*(st-1)+'%')+(D.slow?' · Slow '+(1.2+.15*(st-1)).toFixed(1)+'s':'')+(D.aoe?' · Blast '+(D.aoe+5*(st-1)):'')+' · every '+D.n+' you place is '+st+'★'}
function placed(){return[0,0,0,0,0,0]}
function startWave(){if(s.active||s.over)return;s.active=true;s.e0=G.ess||0;s.queue=s.total=Math.round(4+s.wave*1.2);s.sp=0;s.idx=0;ui()}
function spawn(){const i=s.idx++,w=s.wave;let h={ch:i%2,d:0,ox:0,oy:0,x:30,y:232,f:0,slow:0,k:'s',hp:16+w*5,sp:28,gold:10+w,atk:4+w*1.0,cd:0,ihT:0,st:'idle',at:0,dur:.45,rate:1.4,reach:30,aggro:80,ph:0,dir:1,h:1};
heroKind(h,w,i);
h.max=h.hp;h.dm=h.atk;s.heroes.push(h)}
function hurt(u,dm){if(u.st=='dead')return;u.hp-=dm;u.flash=.15;if(u.ihT<=0&&u.st!='attack'){u.st='hurt';u.hurtT=.2;u.ihT=.45}}
function atk(u,t){u.tgt=t;u.st='attack';u.at=0;u.hitD=0;u.cd=u.rate;u.dir=t.x>=u.x?1:-1}
function strike(u){const t=u.tgt;if(!t||t.st=='dead'||u.st=='dead')return;
if(u.rng)s.proj.push({x:u.x,y:u.y-(u.h?24:22),t,dm:u.dm,f:u.h?Math.min(u.f,s.floors-1):u.f,h:u.h,ao:u.ao||0,sl:u.h?0:u.slow,life:1.5});
else if(dist(u,t)<=u.reach*1.5){const L=[t];if(u.cl)for(const h of s.heroes)if(h!==t&&h.st!='dead'&&dist(t,h)<=u.cl)L.push(h);for(const h of L){hurt(h,h===t?u.dm:u.dm*.6);if(!u.h&&u.slow)h.slow=u.slow;if(u.stun)h.stunT=u.stun}}}
function tick(u,dt){u.cd-=dt;u.ihT-=dt;u.flash=Math.max(0,(u.flash||0)-dt);
if(u.st=='dead'){u.deadT+=dt;return 1}
if(u.st=='hurt'){u.hurtT-=dt;if(u.hurtT<=0)u.st='idle';return 1}
if(u.st=='attack'){u.at+=dt;if(!u.hitD&&u.at>=u.dur*.5){u.hitD=1;strike(u)}if(u.at>=u.dur)u.st='idle';return 1}return 0}
function mv(u,tx,ty,v){const dx=tx-u.x,dy=ty-u.y,d=Math.hypot(dx,dy);if(d<.5)return;const k=Math.min(1,v/d);u.x+=dx*k;u.y+=dy*k;if(Math.abs(dx)>.5)u.dir=dx>0?1:-1}
function sep(a){for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){const p=a[i],q=a[j],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy);if(d<13){const k=(13-d)/2/(d||1),ax=d?dx*k:.5;p.x-=ax;q.x+=ax;p.y-=dy*k;q.y+=dy*k}}}
function step(dt){
if(s.over){s.overT=(s.overT||0)+dt;if(s.overT>2){init();ui()}return}/* keep fell: auto-resume on the last cleared wave */
const rg=lord().regen;if(rg)for(const r of s.slots)for(const m of r)if(m&&m.hp>0&&m.hp<m.max)m.hp=Math.min(m.max,m.hp+m.max*rg*dt);
s.skillCd=Math.max(0,s.skillCd-dt);s.flash=Math.max(0,s.flash-dt);s.cast=Math.max(0,s.cast-dt);
if(s.active&&s.queue>0){s.sp-=dt;if(s.sp<=0){spawn();s.queue--;s.sp=1.3}}
/* heroes: sword fighters charge in, rangers hold distance and shoot */
for(const h of s.heroes){h.f=Math.floor(h.d/PL);h.slow=Math.max(0,h.slow-dt);h.x=lx(h)+h.ox;h.y=232+h.oy;if(tick(h,dt))continue;if(h.stunT>0){h.stunT-=dt;h.st='idle';continue}
const f=Math.min(h.f,s.floors-1),ms=s.slots[f].filter(m=>m&&m.st!='dead'),v=h.sp*(h.slow>0?.5:1);
let t=h.tgt;if(!(t&&t.st!='dead'&&ms.includes(t)&&dist(h,t)<h.aggro*1.4)){t=null;let b=1e9;for(const m of ms){const q=dist(h,m);if(q<h.aggro&&q<b){b=q;t=m}}}
h.tgt=t;h.st='idle';
if(t){const q=dist(h,t);
 if(h.rng){h.dir=t.x>h.x?1:-1;if(q<44&&h.d>h.f*PL){h.d=Math.max(h.f*PL,h.d-v*.8*dt);h.st='move';h.ph+=dt*10}else if(q<=h.rng&&h.cd<=0)atk(h,t)}
 else if(q>h.reach){mv(h,t.x+(h.x<t.x?-22:22),t.y+4,v*1.5*dt);h.ox=h.x-lx(h);h.oy=h.y-232;h.st='move';h.ph+=dt*12}
 else if(h.cd<=0)atk(h,t);else h.dir=t.x>h.x?1:-1}
else if(Math.abs(h.ox)+Math.abs(h.oy)>2){mv(h,lx(h),232,v*1.5*dt);h.ox=h.x-lx(h);h.oy=h.y-232;h.st='move';h.ph+=dt*12}
else{h.ox=h.oy=0;h.dir=h.f%2?-1:1;if(!s.heroes.some(o=>o!==h&&o.st!='dead'&&o.f==h.f&&o.d>h.d&&o.d-h.d<26)){h.d+=v*dt;h.st='move';h.ph+=dt*10}}
h.x=lx(h)+h.ox;h.y=232+h.oy}
for(let f=0;f<s.floors;f++){const A=s.heroes.filter(h=>h.st!='dead'&&Math.min(h.f,s.floors-1)==f);const E=A.filter(h=>h.tgt&&(h.ox||h.oy));sep(E);for(const h of E){h.ox=h.x-lx(h);h.oy=h.y-232}}
for(const r of s.slots)for(const m of r)if(m&&m.aura&&m.st!='dead')for(const o of r)if(o&&o!==m&&o.st!='dead'&&o.hp<o.max&&Math.abs(o.hx-m.hx)<100)o.hp=Math.min(o.max,o.hp+o.max*m.aura*dt);
/* monsters: melee guard + advance, ranged hold the back row, shared focus target */
for(let f=0;f<s.floors;f++){const A=s.heroes.filter(h=>h.st!='dead'&&Math.min(h.f,s.floors-1)==f),foc=A.reduce((a,h)=>!a||h.d>a.d?h:a,null),mons=[];
for(let i=0;i<5;i++){const m=s.slots[f][i];if(!m)continue;const D=T[m.t];m.f=f;
if(m.hp<=0&&m.st!='dead'){if(D.revive&&!m.rev){m.rev=1;m.hp=m.max*Math.min(1,.5+.08*(m.star-2));m.st='hurt';m.hurtT=.5}else{m.st='dead';m.deadT=0;monsterDied(m)}}
if(tick(m,dt)){if(m.st=='dead'&&m.deadT>.6){s.slots[f][i]=null;if(sel&&sel.f==f&&sel.i==i)sel=null;ui()}else if(m.st!='dead')mons.push(m);continue}
mons.push(m);m.st='idle';
if(m.rng){let t=null;if(foc&&dist(m,foc)<=m.rng)t=foc;else for(const h of A)if(dist(m,h)<=m.rng&&(!t||h.d>t.d))t=h;if(t&&m.cd<=0)atk(m,t);else if(t)m.dir=t.x>m.x?1:-1}
else{let t=null,b=1e9;for(const h of A){const d0=dist({x:m.hx,y:m.hy},h);if(d0>(h.tgt?150:95))continue;let sc=d0;if(h.tgt&&!T[h.tgt.t].melee)sc-=60;if(h===foc)sc-=25;if(h===m.tgt)sc-=15;if(sc<b){b=sc;t=h}}
 m.tgt=t;
 if(t){const q=dist(m,t);if(q>m.reach){mv(m,t.x+(m.hx<t.x?-22:22),t.y-4+(i/2-1)*9,m.spd*dt);m.st='move';m.ph+=dt*12}else if(m.cd<=0)atk(m,t);else m.dir=t.x>m.x?1:-1}
 else if(Math.hypot(m.x-m.hx,m.y-m.hy)>1.5){mv(m,m.hx,m.hy,m.spd*dt);m.st='move';m.ph+=dt*12}
 else{m.x=m.hx;m.y=m.hy;m.dir=f%2?1:-1}}}
sep(mons.filter(m=>m.st!='dead'));for(const m of mons){m.x=Math.min(348,Math.max(12,m.x));m.y=Math.min(250,Math.max(190,m.y))}}
/* projectiles: fly toward the target and hit on contact */
for(const p of s.proj){p.life-=dt;const q=p.t;if(q.st!='dead'){p.tx=q.x;p.ty=q.y-(q.h?26:18)}const dx=p.tx-p.x,dy=p.ty-p.y,d=Math.hypot(dx,dy),v=250*dt;
if(d<=v+3){p.life=0;if(q.st!='dead'||p.ao){if(p.ao){for(const h of s.heroes)if(h.st!='dead'&&Math.min(h.f,s.floors-1)==p.f&&dist({x:p.tx,y:p.ty+26},h)<=p.ao){hurt(h,p.dm);if(p.sl)h.slow=p.sl}}else{hurt(q,p.dm);if(p.sl)q.slow=p.sl}}}else{p.x+=dx/d*v;p.y+=dy/d*v;p.a=Math.atan2(dy,dx)}}
s.proj=s.proj.filter(p=>p.life>0);
for(let i=s.heroes.length-1;i>=0;i--){const h=s.heroes[i];
if(h.hp<=0&&h.st!='dead'){h.st='dead';h.deadT=0;const gg=Math.round(h.gold*(1+.06*F('treas')));s.gold+=gg;const ee=Math.max(1,Math.floor((3+s.wave*0.8)*(ESS_MUL[h.k]||1)));G.ess=(G.ess||0)+ee;s.pop.push({x:h.x,y:h.y-50,t:.9,g:gg,e:ee,fl:Math.min(h.f,s.floors-1)});save();ui()}
else if(h.st=='dead'){if(h.deadT>.6)s.heroes.splice(i,1)}
else if(h.d>=s.floors*PL){s.heroes.splice(i,1);s.lives--;if(s.lives<=0){s.over=true;endBattle()}ui()}}
for(const p of s.pop)p.t-=dt;s.pop=s.pop.filter(p=>p.t>0);
if(s.active&&s.queue==0&&s.heroes.length==0){s.active=false;const rg=25+s.wave*4,ge=15+3*F('altar');s.gold+=rg;if(!s.farm)s.wave++;fails=0;G.gems+=ge;G.best=Math.max(G.best,s.wave);const nu=syncUnlocks();waveDone(rg,ge,nu);save();for(const r of s.slots)for(const m of r)if(m&&m.st!='dead'){m.hp=m.max;m.rev=0;const x=instOf(m.u);if(x){x.xp+=5+s.wave;x.up=m.lv}}endBattle();save();ui()}}

                                                    

/* ---- Monster Quarters: combat death rules ---- */
function monsterDied(m){const x=instOf(m.u);if(!x)return;x.up=Math.max(x.up,m.lv);
 if(x.reg){s.dead[x.uid]=1;note=T[m.t].n+' #'+x.n+' is down (protected). It returns after the battle.'}
 else{G.mons.splice(G.mons.indexOf(x),1);note=T[m.t].n+' #'+x.n+' fell and is lost forever. Summon a replacement.'}
 save();ui()}
/* battle over (wave cleared or keep fallen): dead registered monsters recover on their own, no gold charged */
function endBattle(){const ids=Object.keys(s.dead||{});if(!ids.length)return;const t=Date.now()+RECOVER_MS;for(const u of ids){const x=instOf(+u);if(x)x.rec=t}s.dead={};save();
 setTimeout(()=>{if(cur=='game')ui();if(cur=='quarters')quartersUI()},RECOVER_MS+60)}

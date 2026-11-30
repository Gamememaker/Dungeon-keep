/* MENUS + HUD: shop, summon, lords, fusion, facilities screens */
/* ---------- ui ---------- */
const prev={g:null,l:null,w:null,m:null};
function res(id,k,v,pn){const el=$(id),old=prev[k];prev[k]=v;if(old===null||old===v){el.textContent=v;return}
const tk=el._k=(el._k||0)+1,t0=performance.now();(function f(n){if(el._k!=tk)return;const q=Math.min(1,(n-t0)/380);el.textContent=Math.round(old+(v-old)*q);if(q<1)requestAnimationFrame(f)})(t0);
const p=$(pn);p.classList.remove('bump');void p.offsetWidth;p.classList.add('bump');const d=document.createElement('i');d.className='dl '+(v>old?'up':'dn');d.textContent=(v>old?'+':'')+(v-old);p.appendChild(d);setTimeout(()=>d.remove(),900)}
function banner(t,sub,cls){const b=$('banner');b.className='';b.innerHTML='<b>'+t+'</b><span>'+(sub||'')+'</span>';void b.offsetWidth;b.className='show '+(cls||'')}
function waveDone(rg,ge,nu){banner('Wave cleared','+'+rg+' gold &nbsp;·&nbsp; +'+ge+' gems &nbsp;·&nbsp; +'+((G.ess||0)-(s.e0||0))+' ✦'+(nu&&nu.length?' &nbsp;·&nbsp; Monster Summon unlocked: '+nu.join(', '):''),'win')}
function syncUnlocks(){const nu=[];T.forEach(t=>{if(!G.unlocked[t.n]&&G.best>=t.unlock){G.unlocked[t.n]=1;nu.push(t.n)}});return nu}
const ROLE=['Melee','Ranged','Tank','Magic'];
const nextStar=i=>starOf(i);
function buildShop(){$('types').innerHTML=T.map((t,i)=>'<button class="sc" data-i="'+i+'"><span class="cnt"></span><span class="art">'+(i?(MINI[i]?'<img alt="" src="'+MINI[i].src+'">':'<span style="font-size:26px">'+t.e+'</span>'):'<i class="gart"></i>')+'</span><b>'+t.n+'</b><span class="st"></span><span class="meta"><em>'+ROLE[i]+'</em><u>🪙'+t.cost+'</u></span><span class="lk">🔒<small>Wave '+t.unlock+'</small></span></button>').join('');
document.querySelectorAll('.sc').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(!run(i)){note='Monster Summon: '+T[i].n+' unlocks when you reach wave '+T[i].unlock+' in this run.';sel=null;ui();return}pick=i;sel=null;note='';ui()})}
function updShop(){const pl=placed(),used=pl.reduce((a,b)=>a+b,0);document.querySelectorAll('.sc').forEach((b,i)=>{const lk=!run(i),ns=nextStar(i);b.classList.toggle('on',i==pick);b.classList.toggle('lk',lk);b.classList.toggle('poor',!lk&&s.gold<T[i].cost);b.querySelector('.st').textContent=ns?stars(ns):'—';})}
function info(){const m=sel&&s.slots[sel.f][sel.i],el=$('info');
if(m){const D=T[m.t];el.innerHTML='<div class="iu"><b>'+D.n+'</b> <span class="st">'+stars(m.star)+'</span><div class="dim">Lv '+m.lv+'/5 · DMG '+dmgOf(m).toFixed(1)+' · HP '+Math.ceil(m.hp)+'/'+Math.ceil(m.max)+'</div></div><button id="up" '+(m.lv>=5||s.gold<upc(m)?'disabled':'')+'>Upgrade<small>'+(m.lv>=5?'max':upc(m)+' gold')+'</small></button><button id="sl">Sell<small>+'+Math.floor(D.cost*.6)+' gold</small></button>';
$('up').onclick=()=>{if(m.lv<5&&s.gold>=upc(m)){s.gold-=upc(m);m.lv++;const r=m.hp/m.max;m.max=maxHp(m);m.hp=m.max*r;calc(m);ui()}};
$('sl').onclick=()=>{s.gold+=Math.floor(D.cost*.6);s.slots[sel.f][sel.i]=null;sel=null;ui()}}
else el.innerHTML='<div class="hint">'+(note||'Monster Summon: tap a glowing pad to place a '+T[pick].n+' ('+T[pick].cost+' gold). '+T[pick].d+' Front pads hold the line; back pads suit ranged guards.')+'</div>'}
function ui(){if(cur!='game')return;
res('vG','g',s.gold,'rG');res('vL','l',s.lives,'rL');res('vW','w',s.wave,'rW');res('vM','m',G.gems,'rM');$('rL').classList.toggle('low',s.lives<=3&&!s.over);
const tb=$('tabs');tb.innerHTML='';if(s.floors>1)for(let f=0;f<s.floors;f++){const b=document.createElement('button');b.textContent='Floor '+(f+1);if(f==vf)b.className='on';b.onclick=()=>{vf=f;sel=null;ui()};tb.appendChild(b)}
updShop();info();$('skn').textContent=lord().skill;
$('digt').textContent=s.floors<MAXF?'Dig · '+digCost():'Max';$('dig').disabled=s.floors>=MAXF||s.gold<digCost()||s.over;$('spdt').textContent='Speed x'+speed;
$('autot').textContent='Auto: '+(G.auto?'On':'Off');$('auto').classList.toggle('on',!!G.auto);$('got').textContent=s.over?'Retry':s.active?'Wave in progress':'Start wave '+s.wave;$('go').disabled=s.active&&!s.over}
C.addEventListener('pointerdown',e=>{if(s.over)return;const r=C.getBoundingClientRect(),gx=(e.clientX-r.left)/r.width*360,gy=(e.clientY-r.top)/r.height*270;let b=-1,bd=1e9;
for(let i=0;i<5;i++){const dx=gx-MX(vf,i),dy=gy-(SY(i)-14),d=dx*dx+dy*dy;if(Math.abs(dx)<20&&Math.abs(dy)<32&&d<bd){bd=d;b=i}}
if(b<0){sel=null;note='';ui();return}
if(s.slots[vf][b]){if(s.slots[vf][b].st!='dead')sel={f:vf,i:b};ui();return}
const D=T[pick];sel=null;
if(!run(pick))note='Monster Summon: '+D.n+' unlocks at wave '+D.unlock+' of this run.';
else if(s.gold<D.cost)note='Not enough gold.';
else{const m=newM(pick,b,vf),tm=performance.now()/1000;s.gold-=D.cost;s.slots[vf][b]=m;sumfx.push({x:MX(vf,b),y:SY(b),t:tm,f:vf});note=''}
ui()});
$('go').onclick=()=>{if(s.over){init();ui();return}if(!s.active){startWave();banner('Wave '+s.wave,'The heroes approach!')}};
$('spd').onclick=()=>{speed=speed%3+1;ui()};
$('auto').onclick=()=>{G.auto=!G.auto;save();aT=aR=aO=0;ui()};
$('dig').onclick=()=>{const c=digCost();if(s.floors<MAXF&&s.gold>=c){s.gold-=c;s.floors++;vf=s.floors-1;sel=null;ui()}};
$('sk').onclick=()=>{if(s.over||s.skillCd>0)return;const K=lord().sk||{};for(const h of s.heroes){if(Math.min(h.f,s.floors-1)!=vf)continue;hurt(h,(K.base||40)+s.wave*(K.perWave||6));if(K.slow)h.slow=K.slow}s.skillCd=K.cd||25;s.flash=.4;s.cast=.6};
/* ---------- screens ---------- */
function show(id){cur=id;document.querySelectorAll('.scr').forEach(e=>e.classList.toggle('on',e.id==id));
if(id=='home')paintHome();homeFx(id=='home');
if(id=='sum')sumUI();if(id=='merge')mergeUI();if(id=='fac')facUI();
if(id=='lords')lordsUI();if(id=='gacha')gachaUI();if(id=='game'){syncUnlocks();buildShop();for(const k in prev)prev[k]=null;ui()}}
function lordsUI(){const wait=Math.max(0,G.lordAt+216e5-Date.now());$('lcards').innerHTML=LORDS.map(l=>{const on=l.id==G.lord,lock=G.best<l.unlock,bl=!on&&(lock||wait>0||s.active);
return`<div class="card"><b>${l.n}</b> · ${l.spec}${on?' ✅':''}<br>Passive: ${l.pas}<br>Skill: ${l.skill} — ${l.sd}<br><span class="dim">Ex-guard: ${l.ex}</span><br><button data-l="${l.id}" ${on||bl?'disabled':''} style="margin-top:6px;width:100%">${on?'Current lord':lock?'🔒 Reach wave '+l.unlock:s.active?'In a run':wait>0?'Wait '+fmt(wait):'Choose'}</button></div>`}).join('');
document.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{G.lord=b.dataset.l;G.lordAt=Date.now();save();lordsUI()})}
const pullsOf=i=>i==0?G.owned:(G.pulls[T[i].n]||[]);
const unlockedIdx=()=>T.map((_,i)=>i).filter(open);
function gachaUI(){const u=unlockedIdx();
$('rates').textContent='Drop rates: ★ 62% · ★★ 27% · ★★★ 8.5% · ★★★★ 2.2% · ★★★★★ 0.3%. A 10-pull guarantees at least one ★★. Pulls a random unlocked monster: '+u.map(i=>T[i].n).join(', ')+'.';
$('gm').textContent='💎 '+G.gems;
$('own').innerHTML=u.map(i=>{const p=pullsOf(i);return '<b>'+T[i].e+' '+T[i].n+'</b> · current <span class="st">'+stars(starOf(i))+'</span> · '+p.length+' pulled<br>'+[5,4,3,2,1].filter(n=>p.includes(n)).map(n=>'<span class="st">'+stars(n)+'</span> x'+p.filter(v=>v==n).length).join(' · ')}).join('<br><br>');
$('p1').disabled=G.gems<100;$('p10').disabled=G.gems<900}
function pull(n){const cost=n==1?100:900;if(G.gems<cost){$('res').textContent='Not enough gems.';return}G.gems-=cost;const u=unlockedIdx(),r=[],old={};u.forEach(i=>old[i]=starOf(i));
for(let k=0;k<n;k++){const x=Math.random();let st=x<.003?5:x<.025?4:x<.11?3:x<.38?2:1;if(n==10&&k==9&&Math.max(0,...r.map(q=>q.st))<2)st=2;r.push({i:u[Math.floor(Math.random()*u.length)],st})}
for(const q of r){if(q.i==0)G.owned.push(q.st);else{const nm=T[q.i].n;(G.pulls[nm]=G.pulls[nm]||[]).push(q.st);G.stars[nm]=Math.max(starOf(q.i),q.st)}}
const up=u.filter(i=>starOf(i)>old[i]).map(i=>T[i].n+' is now '+starOf(i)+'★');save();
$('res').innerHTML=(up.length?'<div class="st">'+up.join(' · ')+'</div>':'')+r.sort((a,b)=>b.st-a.st).map((q,k)=>`<span class="chip s${q.st}" style="animation-delay:${k*60}ms">${T[q.i].e} <span class="st">${stars(q.st)}</span></span>`).join('');gachaUI()}
$('p1').onclick=()=>pull(1);$('p10').onclick=()=>pull(10);
$('bGate').onclick=()=>{if(!s||s.over)init();show('game')};
$('bLord').onclick=()=>show('lords');$('bSum').onclick=()=>show('sum');$('bMerge').onclick=()=>show('merge');$('bFac').onclick=()=>show('fac');$('bGacha').onclick=()=>show('gacha');
document.querySelectorAll('.back').forEach(b=>b.onclick=()=>show('home'));
const R_=document.documentElement.style;R_.setProperty('--gob','url('+GB.src+')');R_.setProperty('--bgi','url('+BG.src+')');
const lm=()=>G.lord=='overlord'?1.15:1,dm=()=>lm()*(1+.06*F('forge')),hm=()=>(G.lord=='necro'?1.25:1)*(1+.08*F('infirm'));
function mergeOne(st){if(st>=5||G.owned.filter(v=>v==st).length-placed()[st]<5)return false;let c=0;G.owned=G.owned.filter(v=>v!=st||++c>5);G.owned.push(st+1);return true}
function mergeUI(msg){const pl=placed();$('mres').textContent=msg||'Combine 5 goblins of the same star into 1 goblin of the next star. Your highest goblin star applies to every goblin you summon.';
$('mcards').innerHTML=[1,2,3,4,5].map(st=>{const n=G.owned.filter(v=>v==st).length;return`<div class="card"><b class="st">${stars(st)}</b> × ${n}${pl[st]?' <span class="dim">('+pl[st]+' in use)</span>':''}<br>`+(st<5?`<button data-m="${st}" ${n-pl[st]<5?'disabled':''} style="margin-top:6px;width:100%">Merge 5 → 1 ${stars(st+1)}</button>`:'<span class="dim">Highest star</span>')+'</div>'}).join('');
document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const st=+b.dataset.m;if(mergeOne(st)){save();mergeUI('Merged into a '+stars(st+1)+' goblin!')}})}
$('mall').onclick=()=>{let c=0;for(let st=1;st<5;st++)while(mergeOne(st))c++;save();mergeUI(c?'Merged '+c+' times.':'Nothing to merge yet.')};
function sumUI0(){$('cards').innerHTML=T.map((t,i)=>{const sp=i==0?'<div class="sp"></div>':`<div class="sp" style="display:flex;align-items:center;justify-content:center;font-size:34px">${t.e}</div>`;
const lv=levelOf(i),st=starOf(i);const rows=i==0?'<table class="t"><tr><th>Star</th><th>Dmg</th><th>HP</th><th>Owned</th></tr>'+[1,2,3,4,5].map(s=>`<tr><td class="st">${stars(s)}</td><td>${(t.dmg*sm(s)*lvMul(lv)*dm()).toFixed(1)}</td><td>${Math.round(t.hp*sm(s)*lvMul(lv)*hm())}</td><td>${G.owned.filter(v=>v==s).length}</td></tr>`).join('')+'</table>':`<span class="dim">${stars(st)} · Level ${lv}/100 · Dmg ${(t.dmg*sm(st)*lvMul(lv)*dm()).toFixed(1)} · HP ${Math.round(t.hp*sm(st)*lvMul(lv)*hm())}</span>`;
return`<div class="card"><div class="mon">${sp}<div><b>${t.e} ${t.n}</b> <span class="st">${stars(starOf(i))}</span> · Lv ${levelOf(i)}${open(i)?'':' 🔒 wave '+t.unlock}<br>${t.d}</div></div><div class="dim" style="margin:6px 0">Cost ${t.cost}🪙 · Range ${t.range} · ${t.melee?'Melee, holds the line':'Ranged'} · Rate ${t.rate}s · DPS ${(t.dmg*sm(starOf(i))*dm()*spdMul(starOf(i))/t.rate).toFixed(1)}${t.aoe?' · Area '+t.aoe:''}${t.slow?' · Slows':''}</div>${rows}</div>`}).join('')
+`<div class="card dim">Stats include your lord (${lord().pas}), Forge +${6*F('forge')}% damage and Infirmary +${8*F('infirm')}% health. Each guard upgrade adds +50% damage and +20% health.</div>`}
const FAC=[{k:'forge',e:'⚒️',n:'Goblin Forge',d:'+6% damage to all guards per level'},{k:'infirm',e:'🏥',n:'Infirmary',d:'+8% health to all guards per level'},{k:'treas',e:'💰',n:'Treasury',d:'+6% gold from kills and +10 starting gold per level'},{k:'tower',e:'🗼',n:'Watchtower',d:'+1 starting life per level'},{k:'altar',e:'🔮',n:'Summoning Altar',d:'+3 gems per cleared wave per level'}],FC=[100,180,300,480,720];
function facUI(){$('fgem').textContent='💎 '+G.gems;$('fcards').innerHTML=FAC.map(f=>{const lv=F(f.k),c=FC[lv];return`<div class="card"><b>${f.e} ${f.n}</b> · Lv ${lv}/5<br>${[0,1,2,3,4].map(i=>'<i class="pip'+(i<lv?' on':'')+'"></i>').join('')}<br>${f.d}<br><button data-f="${f.k}" style="margin-top:6px;width:100%" ${lv>=5||G.gems<c?'disabled':''}>${lv>=5?'Max level':'Upgrade · '+c+' 💎'}</button></div>`}).join('');
document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{const k=b.dataset.f,c=FC[F(k)];if(F(k)<5&&G.gems>=c){G.gems-=c;G.fac[k]++;save();facUI()}})}
function sumUI(){sumUI0();const essEl=document.createElement('div');essEl.className='pill';essEl.style.marginBottom='8px';essEl.textContent='✦ Essence: '+(G.ess||0);$('cards').prepend(essEl);document.querySelectorAll('#cards .card').forEach((c,i)=>{if(i>=T.length||!open(i))return;const lv=levelOf(i),st=starOf(i),cost=lv>=100?0:Math.floor(8*Math.pow(1.065,lv-1));const n=document.createElement('div'),b=document.createElement('button');n.className='dim';n.textContent=abilityText(i,st)+' · Permanent Level '+lv+'/100 (+'+(Math.round((lvMul(lv)-1)*100))+'% HP/DMG)';b.style.cssText='margin-top:6px;width:100%';b.disabled=lv>=100||(G.ess||0)<cost;b.textContent=lv>=100?'Max Level 100':'Level Up → '+(lv+1)+' · '+cost+' ✦';b.onclick=()=>{if((G.ess||0)>=cost&&lv<100){G.ess-=cost;G.levels[T[i].n]=lv+1;save();sumUI()}};c.append(n,b)})}
let lastSk='',lastWp='';
function hudTick(){const sk=$('sk'),cd=s.skillCd,t=cd>0?Math.ceil(cd)+'s':'Ready';if(t!=lastSk){lastSk=t;$('skc').textContent=t;sk.classList.toggle('rdy',cd<=0)}sk.style.setProperty('--cd',(cd/25*100).toFixed(1)+'%');sk.disabled=cd>0||s.over;
const done=s.active?s.total-s.queue-s.heroes.length:0,txt=s.over?'The keep has fallen':s.active?'Wave '+s.wave+' · '+done+'/'+s.total+' heroes':'Wave '+s.wave+' · ready';if(txt!=lastWp){lastWp=txt;$('wpt').textContent=txt}$('wpf').style.width=(s.active?done/s.total*100:0)+'%'}
  

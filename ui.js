/* MENUS + HUD: shop, summon, lords, fusion, facilities screens */
/* ---------- ui ---------- */
const prev={g:null,l:null,w:null,m:null};
function res(id,k,v,pn){const el=$(id),old=prev[k];prev[k]=v;if(old===null||old===v){el.textContent=v;return}
const tk=el._k=(el._k||0)+1,t0=performance.now();(function f(n){if(el._k!=tk)return;const q=Math.min(1,(n-t0)/380);el.textContent=Math.round(old+(v-old)*q);if(q<1)requestAnimationFrame(f)})(t0);
const p=$(pn);p.classList.remove('bump');void p.offsetWidth;p.classList.add('bump');const d=document.createElement('i');d.className='dl '+(v>old?'up':'dn');d.textContent=(v>old?'+':'')+(v-old);p.appendChild(d);setTimeout(()=>d.remove(),900)}
function banner(t,sub,cls){const b=$('banner');b.className='';b.innerHTML='<b>'+t+'</b><span>'+(sub||'')+'</span>';void b.offsetWidth;b.className='show '+(cls||'')}
function waveDone(rg,ge,nu){banner('Wave cleared','+'+rg+' gold &nbsp;·&nbsp; +'+ge+' gems &nbsp;·&nbsp; +'+((G.ess||0)-(s.e0||0))+' ✦'+(nu&&nu.length?' &nbsp;·&nbsp; Monster Summon unlocked: '+nu.join(', '):''),'win')}
function syncUnlocks(){fixSave();return[]}
function buildShop(){if(!T[pick]||hid(pick))pick=Math.max(0,T.findIndex((t,i)=>!hid(i)));
$('types').innerHTML=T.map((t,i)=>'<button class="sc" data-i="'+i+'"'+(hid(i)?' style="display:none"':'')+'><span class="cnt"></span><span class="art">'+(t.gb?'<i class="gart"></i>':MINI[i]?'<img alt="" src="'+MINI[i].src+'">':'<span style="font-size:26px">'+t.e+'</span>')+'</span><b>'+t.n+'</b><span class="st" style="color:'+RAR[t.rar]+'">'+t.rar+'</span><span class="meta"><em>'+t.role+'</em><u>🪙'+t.cost+'</u></span><span class="lk">🔒<small></small></span></button>').join('');
document.querySelectorAll('.sc').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;pick=i;sel=null;note=run(i)?'':(owned(i)?T[i].n+': all copies are deployed.':'You do not own a '+T[i].n+'. Summon one at the '+DIMS[T[i].dim].n+' altar (Portals).');ui()})}
function updShop(){document.querySelectorAll('.sc').forEach((b,i)=>{const lk=!run(i);b.classList.toggle('on',i==pick);b.classList.toggle('lk',lk);b.querySelector('.cnt').textContent=owned(i)?'×'+avail(i)+'/'+owned(i):'';b.querySelector('.lk small').textContent=owned(i)?'All deployed':'Summon first'})}
function info(){const m=sel&&s.slots[sel.f][sel.i],el=$('info');
if(m){const D=T[m.t],ix=instOf(m.u);el.innerHTML='<div class="iu"><b>'+D.n+(ix?' #'+ix.n:'')+'</b> <span class="st">'+stars(m.star)+'</span> '+(m.reg?'<span title="Registered: protected from death">🛡</span>':'<span title="Normal: lost if it dies">⚠</span>')+'<div class="dim">Lv '+m.lv+'/5 · DMG '+dmgOf(m).toFixed(1)+' · HP '+Math.ceil(m.hp)+'/'+Math.ceil(m.max)+'</div></div><button id="up" '+(m.lv>=5||s.gold<upc(m)?'disabled':'')+'>Upgrade<small>'+(m.lv>=5?'max':upc(m)+' gold')+'</small></button><button id="sl">Recall<small>back to ready</small></button>';
$('up').onclick=()=>{if(m.lv<5&&s.gold>=upc(m)){s.gold-=upc(m);m.lv++;{const x=instOf(m.u);if(x){x.up=m.lv;save()}}const r=m.hp/m.max;m.max=maxHp(m);m.hp=m.max*r;calc(m);ui()}};
$('sl').onclick=()=>{{const x=instOf(m.u);if(x)x.up=m.lv;save()}s.slots[sel.f][sel.i]=null;sel=null;ui()}}
else el.innerHTML='<div class="hint">'+(note||'Tap a glowing pad to deploy '+T[pick].n+' ('+avail(pick)+' of '+owned(pick)+' ready). '+T[pick].ab+' Front pads hold the line; back pads suit ranged guards.')+'</div>'}
function ui(){if(cur!='game')return;
res('vG','g',s.gold,'rG');res('vL','l',s.lives,'rL');res('vW','w',s.wave,'rW');res('vM','m',G.gems,'rM');$('rL').classList.toggle('low',s.lives<=3&&!s.over);
const tb=$('tabs');tb.innerHTML='';if(s.floors>1)for(let f=0;f<s.floors;f++){const b=document.createElement('button');b.textContent='Floor '+(f+1);if(f==vf)b.className='on';b.onclick=()=>{vf=f;sel=null;ui()};tb.appendChild(b)}
updShop();info();$('skn').textContent=lord().skill;
$('digt').textContent=s.floors<MAXF?'Dig · '+digCost():'Max';$('dig').disabled=s.floors>=MAXF||s.gold<digCost()||s.over;$('spdt').textContent='Speed x'+speed;
$('autot').textContent='Auto: '+(G.auto?'On':'Off');$('auto').classList.toggle('on',!!G.auto);$('got').textContent=s.over?'Resuming…':s.active?'Wave in progress':'Start wave '+s.wave;$('go').disabled=s.active||s.over;const pb=$('push');pb.hidden=!(s.farm&&!s.active&&!s.over);pb.textContent='⚔ Push farther · Wave '+G.best}
C.addEventListener('pointerdown',e=>{if(s.over)return;const r=C.getBoundingClientRect(),gx=(e.clientX-r.left)/r.width*360,gy=(e.clientY-r.top)/r.height*270;let b=-1,bd=1e9;
for(let i=0;i<5;i++){const dx=gx-MX(vf,i),dy=gy-(SY(i)-14),d=dx*dx+dy*dy;if(Math.abs(dx)<20&&Math.abs(dy)<32&&d<bd){bd=d;b=i}}
if(b<0){sel=null;note='';ui();return}
if(s.slots[vf][b]){if(s.slots[vf][b].st!='dead')sel={f:vf,i:b};ui();return}
const D=T[pick];sel=null;
if(!run(pick))note=owned(pick)?D.n+': all copies are deployed.':'You do not own a '+D.n+'. Summon one at the '+DIMS[D.dim].n+' altar (Portals).';
else{const m=newM(pick,b,vf),tm=performance.now()/1000;s.slots[vf][b]=m;sumfx.push({x:MX(vf,b),y:SY(b),t:tm,f:vf});note=''}
ui()});
$('go').onclick=()=>{if(s.over){init();ui();return}if(!s.active){startWave();banner('Wave '+s.wave,'The heroes approach!')}};
$('push').onclick=()=>{if(!s.farm||s.active||s.over)return;s.farm=false;s.wave=Math.max(1,G.best||1);banner('Push','Wave '+s.wave+': new stage!');ui()};
$('spd').onclick=()=>{speed=speed%3+1;ui()};
$('auto').onclick=()=>{G.auto=!G.auto;save();aT=aR=aO=0;ui()};
$('dig').onclick=()=>{const c=digCost();if(s.floors<MAXF&&s.gold>=c){s.gold-=c;s.floors++;vf=s.floors-1;sel=null;ui()}};
$('sk').onclick=()=>{if(s.over||s.skillCd>0)return;const K=lord().sk||{};for(const h of s.heroes){if(Math.min(h.f,s.floors-1)!=vf)continue;hurt(h,(K.base||40)+s.wave*(K.perWave||6));if(K.slow)h.slow=K.slow}if(K.heal)for(const r of s.slots)for(const m of r)if(m&&m.hp>0)m.hp=Math.min(m.max,m.hp+m.max*K.heal);s.skillCd=K.cd||25;s.flash=.4;s.cast=.6};
/* ---------- screens ---------- */
/* Floating Back button: always on screen (no scrolling to the bottom). Hidden on home and on the first lord pick. */
function navBackSync(){const b=document.getElementById('navBack');if(!b)return;b.hidden=(cur=='home'||cur=='pick');b.classList.toggle('mini',cur=='game')}
{const b=document.getElementById('navBack');if(b)b.onclick=()=>{if(cur=='altar')$('alBack').click();else show('home')}}
function show(id){cur=id;navBackSync();window.scrollTo(0,0);document.querySelectorAll('.scr').forEach(e=>e.classList.toggle('on',e.id==id));
if(id=='home')paintHome();homeFx(id=='home');
if(id=='sum')sumUI();if(id=='fac')facUI();if(id=='quarters')quartersUI();
if(id=='lords')lordsUI();if(id=='portals')portalsUI();if(id=='pick')paintPick();if(id=='game'){syncUnlocks();buildShop();for(const k in prev)prev[k]=null;ui()}}
$('bGate').onclick=()=>{if(!s||s.over)init();show('game')};
$('bLord').onclick=()=>show('lords');$('bSum').onclick=()=>show('sum');$('bPortal').onclick=()=>show('portals');$('bFac').onclick=()=>{facSel=null;show('fac')};$('bCamp').onclick=()=>show('quarters');
document.querySelectorAll('.back').forEach(b=>b.onclick=()=>show('home'));
const R_=document.documentElement.style;R_.setProperty('--gob','url('+GB.src+')');R_.setProperty('--bgi','url('+BG.src+')');
const lm=()=>G.lord=='overlord'?1.15:1,dm=()=>lm()*(1+.06*F('forge')),hm=()=>(G.lord=='necro'?1.25:1)*(1+.08*F('infirm'));
const FAC=[{k:'forge',e:'⚒️',n:'Goblin Forge',d:'+6% damage to all guards per level'},{k:'infirm',e:'🏥',n:'Infirmary',d:'+8% health to all guards per level'},{k:'treas',e:'💰',n:'Treasury',d:'+6% gold from kills per level'},{k:'tower',e:'🗼',n:'Watchtower',d:'+1 starting life per level'},{k:'altar',e:'🔮',n:'Summoning Altar',d:'+3 gems per cleared wave per level'}],FC=[100,180,300,480,720];

function sumUI(){let h='<div class="pill">✦ Essence '+(G.ess||0)+' · 🛡 Quarters '+qUsed()+'/'+qCap()+'</div>';
for(const d in DIMS){h+='<h3 style="margin:10px 0 4px;color:'+DIMS[d].c1+'">'+DIMS[d].e+' '+DIMS[d].n+'</h3>';
T.forEach((t,i)=>{if(t.dim!=d)return;const lv=levelOf(i),n=owned(i),cost=lv>=100?0:Math.floor(8*Math.pow(1.065,lv-1));
h+='<div class="card"><b>'+t.e+' '+t.n+'</b> <span style="color:'+RAR[t.rar]+'">'+t.rar+'</span> · owned ×'+n+(instsOf(i).some(x=>x.reg)?' (🛡'+instsOf(i).filter(x=>x.reg).length+')':'')+' · Lv '+lv+'<br><span class="dim">'+t.role+' · HP '+Math.round(t.hp*lvMul(lv)*hm())+' · DMG '+(t.dmg*lvMul(lv)*dm()).toFixed(1)+' · '+t.ab+'</span>'+(n?'<button data-lv="'+i+'" style="margin-top:6px;width:100%"'+(lv>=100||(G.ess||0)<cost?' disabled':'')+'>'+(lv>=100?'Max Level 100':'Level Up → '+(lv+1)+' · '+cost+' ✦')+'</button>':'')+'</div>'})}
$('cards').innerHTML=h;document.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{const i=+b.dataset.lv,lv=levelOf(i),c=Math.floor(8*Math.pow(1.065,lv-1));if((G.ess||0)>=c&&lv<100){G.ess-=c;G.levels[T[i].n]=lv+1;save();sumUI()}})}
let lastSk='',lastWp='';
function hudTick(){const sk=$('sk'),cd=s.skillCd,t=cd>0?Math.ceil(cd)+'s':'Ready';if(t!=lastSk){lastSk=t;$('skc').textContent=t;sk.classList.toggle('rdy',cd<=0)}sk.style.setProperty('--cd',(cd/25*100).toFixed(1)+'%');sk.disabled=cd>0||s.over;
const done=s.active?s.total-s.queue-s.heroes.length:0,txt=s.over?'The keep has fallen':s.active?'Wave '+s.wave+' · '+done+'/'+s.total+' heroes':'Wave '+s.wave+(s.farm?' · farming':'')+' · ready';if(txt!=lastWp){lastWp=txt;$('wpt').textContent=txt}$('wpf').style.width=(s.active?done/s.total*100:0)+'%'}



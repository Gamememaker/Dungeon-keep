/* LORDS: 3 random lords are offered at the start; you pick ONE free. Every other lord unlocks for LORD_PRICE gold. */
const lordOpen=id=>!!G.lordsUnlocked[id];
function fixSave(){if(G.lord&&!LORDS[G.lord])G.lord=null;if(G.lord)G.lordsUnlocked[G.lord]=1;
 for(const d in DIMS)if(!DIMS[d].price)G.dimsUnlocked[d]=1;
 if(!DIMS[G.portal]||!G.dimsUnlocked[G.portal])G.portal='demon';
 G.mons=G.mons.filter(x=>T.some(t=>t.id==x.id));
 G.quarters=qLv();let n=0;for(const x of G.mons){x.up=Math.max(1,Math.min(5,x.up|0||1));x.xp=x.xp|0;if(x.reg&&++n>qCap())x.reg=0}}
/* the 3 offered lords are drawn once and saved, so reloading the page does not re-roll them */
function lordOffer(){const ids=Object.keys(LORDS);
 if(!Array.isArray(G.offer)||G.offer.length!=Math.min(3,ids.length)||G.offer.some(i=>!LORDS[i])){
  const p=ids.slice();for(let i=p.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[p[i],p[j]]=[p[j],p[i]]}
  G.offer=p.slice(0,3);save()}
 return G.offer}
const ROMAN=['I','II','III','IV','V','VI','VII','VIII'];
const gp=n=>Number(n).toLocaleString('en-US');
/* Medieval tarot-style lord card */
function lordCard(L,btn,free){const l=resolve(L),D=DIMS[l.dim]||{n:'?',e:'',c1:'#d4a84b',c2:'#1a1020'},op=free||lordOpen(l.id),cur=G.lord==l.id,
 num=ROMAN[Object.keys(LORDS).indexOf(l.id)]||'';
 let fig;if(l.art){const w=Math.round(150*l.art.fw/l.art.fh);fig='<div class="tc-fig" style="width:'+w+'px;height:150px;--fw:'+w+'px;--n:'+(l.art.frames||1)+';background-image:url('+l.art.sheet+')"></div>'}
 else fig='<div class="tc-emo">'+(l.e||'👑')+'</div>';
 let b='';if(btn)b=op?'<button class="tc-btn'+(cur?'':' go')+'" data-pick="'+l.id+'"'+(cur?' disabled':'')+'>'+(cur?'✦ Your Lord ✦':'Choose '+l.n)+'</button>'
  :'<button class="tc-btn" data-buy="'+l.id+'"'+(G.gold<l.price?' disabled':'')+'>🔒 Unlock · '+gp(l.price)+' 🪙</button>';
 return'<article class="tcard'+(op?'':' lkd')+(cur?' cur':'')+'" style="--c1:'+D.c1+';--c2:'+D.c2+'"><i class="cn a"></i><i class="cn b"></i><i class="cn c"></i><i class="cn d"></i>'+
 '<div class="tc-in"><div class="tc-head"><span class="tc-num">'+num+'</span><span class="tc-role">'+l.spec+'</span><span class="tc-num">'+num+'</span></div>'+
 '<div class="tc-art">'+fig+(op?'':'<div class="tc-lock"><span>🔒</span><b>'+gp(l.price)+' 🪙</b></div>')+'</div>'+
 '<h3 class="tc-name">'+l.n+'</h3><div class="tc-rule"></div><div class="tc-dim">'+D.e+' '+D.n+'</div>'+
 '<div class="tc-sec"><em>Passive</em>'+l.pas+'</div><div class="tc-sec"><em>Skill · '+l.skill+'</em>'+l.sd+'</div>'+b+'</div></article>'}
function lordList(el,first){const all=Object.values(LORDS),list=first?lordOffer().map(i=>LORDS[i]):all.slice().sort((a,b)=>(lordOpen(b.id)-lordOpen(a.id)));
 el.innerHTML='<div class="tc-bar"><span class="pill">🪙 '+gp(G.gold)+'</span><span class="tc-hint">'+(first?'Swipe to see all 3 ›':'Swipe ›')+'</span></div><div class="tcs">'+list.map(L=>lordCard(L,true,first)).join('')+'</div>';
 el.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{G.lord=b.dataset.pick;G.lordsUnlocked[G.lord]=1;G.lordAt=Date.now();save();init();buildShop();paintHome();show(first?'home':'lords')});
 el.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{const L=LORDS[b.dataset.buy];if(G.gold<L.price)return;G.gold-=L.price;G.lordsUnlocked[L.id]=1;save();lordList(el,first)})}
function paintPick(){lordList($('pcards'),true)}
function lordsUI(){lordList($('lcards'),false)}
/* New game: wipes the save (local and, if signed in, cloud) and shows the lord selection again */
function resetSave(){if(!confirm('Reset your save and start over? This cannot be undone.'))return;
 G=fresh();save();init();syncUnlocks();buildShop();paintDn();show('pick')}
{const b=document.getElementById('resetBtn');if(b)b.onclick=resetSave}

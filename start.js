/* LORDS: every lord is always listed. Unlocked lords can be chosen; locked ones show their gold price. Lord and portal are separate choices. */
const lordOpen=id=>!LORDS[id].price||!!G.lordsUnlocked[id];
function fixSave(){if(G.lord&&!LORDS[G.lord])G.lord=null;if(G.lord)G.lordsUnlocked[G.lord]=1;
 for(const d in DIMS)if(!DIMS[d].price)G.dimsUnlocked[d]=1;
 if(!DIMS[G.portal]||!G.dimsUnlocked[G.portal])G.portal='demon';
 for(const k in G.army)if(!T.some(t=>t.id==k))delete G.army[k]}
function lordCard(L,btn){const l=resolve(L),D=DIMS[l.dim]||{n:'?',e:''},op=lordOpen(l.id),cur=G.lord==l.id,
 pic=l.art?'<div style="float:right;width:'+Math.round(56*l.art.fw/l.art.fh)+'px;height:56px;background:url('+l.art.sheet+') 0 0/auto 100% no-repeat"></div>':'<div style="float:right;font-size:40px">'+(l.e||'👑')+'</div>';
 let b='';if(btn)b=op?'<button data-pick="'+l.id+'" style="margin-top:6px;width:100%"'+(cur?' disabled':'')+'>'+(cur?'Selected ✓':'Choose '+l.n)+'</button>':'<button data-buy="'+l.id+'" style="margin-top:6px;width:100%"'+(G.gold<l.price?' disabled':'')+'>🔒 Unlock · '+l.price+' 🪙</button>';
 return`<div class="card" style="${op?'':'opacity:.55;filter:grayscale(.7)'}">${pic}<b>${l.n}</b> · ${l.spec}${op?'':' 🔒 '+l.price+' 🪙'}<br><span class="dim">Dimension: ${D.e} ${D.n}</span><br>Passive: ${l.pas}<br>Skill: ${l.skill} — ${l.sd}${b}</div>`}
function lordList(el,first){el.innerHTML='<div class="pill">🪙 '+G.gold+'</div>'+Object.values(LORDS).sort((a,b)=>a.price-b.price).map(L=>lordCard(L,true)).join('');
 el.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{G.lord=b.dataset.pick;G.lordAt=Date.now();save();init();buildShop();paintHome();show(first?'home':'lords')});
 el.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{const L=LORDS[b.dataset.buy];if(G.gold<L.price)return;G.gold-=L.price;G.lordsUnlocked[L.id]=1;save();lordList(el,first)})}
function paintPick(){lordList($('pcards'),true)}
function lordsUI(){lordList($('lcards'),false)}
/* New game: wipes the save (local and, if signed in, cloud) and shows the lord selection again */
function resetSave(){if(!confirm('Reset your save and start over? This cannot be undone.'))return;
 G=fresh();save();init();syncUnlocks();buildShop();paintDn();show('pick')}
{const b=document.getElementById('resetBtn');if(b)b.onclick=resetSave}

/* START: first-time Dungeon Lord selection. Three random lords are offered; the choice is permanent. */
const pool=()=>Object.keys(LORDS);
function lordCard(L,btn){const l=resolve(L),D=DIMS[l.dim]||{n:'?',e:''},pic=l.art?'<div style="float:right;width:'+Math.round(56*l.art.fw/l.art.fh)+'px;height:56px;background:url('+l.art.sheet+') 0 0/auto 100% no-repeat"></div>':'<div style="float:right;font-size:40px">'+(l.e||'👑')+'</div>';
 return`<div class="card">${pic}<b>${l.n}</b> · ${l.spec}<br><span class="dim">Affinity: ${D.e} ${D.n}</span><br>Passive: ${l.pas}<br>Skill: ${l.skill} — ${l.sd}<br><span class="dim">Starts with: ${l.startingMonsters.map(i=>T[mid(i)].n).join(', ')}</span>${btn?'<button data-pick="'+l.id+'" style="margin-top:6px;width:100%">Choose '+l.n+'</button>':''}</div>`}
function paintPick(){if(G.lord)return;
 if(!G.offer){G.offer=pool().sort(()=>Math.random()-.5).slice(0,3);save()}
 $('pcards').innerHTML=G.offer.map(id=>lordCard(LORDS[id],true)).join('');
 document.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{G.lord=b.dataset.pick;G.offer=null;G.lordAt=Date.now();save();init();syncUnlocks();buildShop();show('home')})}

/* New game: wipes the save (local and, if signed in, cloud) and shows the lord selection again */
function resetSave(){if(!confirm('Reset your save and start over? This cannot be undone.'))return;
 G=fresh();save();init();syncUnlocks();buildShop();paintDn();paintPick();show('pick')}
{const b=document.getElementById('resetBtn');if(b)b.onclick=resetSave}

 /* MONSTER QUARTERS: management screen (opened from the main menu or from Dungeon facilities > Monster Quarters).
 * Rules live in game.js (QUARTERS table, statusOf, monsterDied, endBattle). Capacity per level and upgrade gold costs: QUARTERS in game.js.
 * Registered monsters are protected from permanent death; unregistering removes protection but never deletes the monster. */
const ST_COL={Available:'#6fcf6a',Deployed:'#4aa8ff',Dead:'#d6483a',Recovering:'#e8b23a'},RAR_ORD={Epic:0,Rare:1,Uncommon:2,Common:3};
let qT=0,qMsg='',lbSel=0;
function qUpgrade(){const nx=QUARTERS[qLv()];if(!nx||G.gold<nx.cost)return false;G.gold-=nx.cost;G.quarters=qLv()+1;save();return true}
function qArt(i){const t=T[i];return t.gb?'<i class="gart"></i>':MINI[i]?'<img alt="" src="'+MINI[i].src+'">':'<span class="qemo">'+t.e+'</span>'}
function qCard(x){const i=T.findIndex(t=>t.id==x.id),t=T[i],st=statusOf(x),left=Math.max(0,Math.ceil(((x.rec||0)-Date.now())/1000)),lock=st=='Deployed';
 return'<div class="qc'+(x.reg?' reg':'')+'"><div class="qa">'+qArt(i)+'</div><div class="qi"><b>'+t.n+' #'+x.n+'</b>'+(x.reg?' <span title="Registered">🛡</span>':'')+
 '<div class="dim">Lv '+levelOf(i)+' · <span style="color:'+RAR[t.rar]+'">'+t.rar+'</span> · Upgrade '+x.up+'/5 · XP '+x.xp+'</div>'+
 '<div class="qs"><i style="background:'+ST_COL[st]+'"></i>'+st+(st=='Recovering'?' ('+left+'s)':'')+'</div></div>'+
 '<button data-q="'+x.uid+'"'+(lock||(!x.reg&&qFree()<=0)?' disabled':'')+(x.reg?'':' class="go"')+'>'+(x.reg?'Unregister':'Register')+(lock?'<small>recall first</small>':'')+'</button></div>'}
function quartersUI(){clearTimeout(qT);lobbyUI();const L=qLv(),nx=QUARTERS[L],cap=qCap(),used=qUsed(),free=qFree();
 let slots='';for(let k=0;k<cap;k++)slots+='<i class="qp'+(k<used?' on':'')+'"></i>';
 $('qHead').innerHTML='<div class="card"><div class="fd-h"><b>🛡️ Monster Quarters</b><span>Lv '+L+'/'+QUARTERS.length+'</span></div><div class="qpips">'+slots+'</div>'+
  '<div>Registered <b>'+used+' / '+cap+'</b> · Free slots <b>'+free+'</b></div><div class="dim">Registered monsters never die for good: if one falls it is back after the battle, free of charge. Normal monsters that die are lost.</div>'+
  (qMsg?'<div style="color:#ff8d7a;margin-top:4px">'+qMsg+'</div>':'')+
  '<button id="qUp" class="go" style="margin-top:8px;width:100%"'+(!nx||G.gold<nx.cost?' disabled':'')+'>'+(nx?'Upgrade → capacity '+nx.cap+' · '+gp(nx.cost)+' 🪙':'Max level')+'</button><div class="dim" style="margin-top:4px">🪙 '+gp(G.gold)+'</div></div>';
 const by=(a,b)=>(RAR_ORD[T[T.findIndex(t=>t.id==a.id)].rar]-RAR_ORD[T[T.findIndex(t=>t.id==b.id)].rar])||(b.up-a.up)||(a.uid-b.uid),
  R=G.mons.filter(x=>x.reg).sort(by),N=G.mons.filter(x=>!x.reg).sort(by);
 $('qList').innerHTML='<h3 class="qh">Registered (protected)</h3>'+(R.length?R.map(qCard).join(''):'<div class="card dim">No registered monsters yet. Register your favourites below.</div>')+
  '<h3 class="qh">Normal monsters</h3>'+(N.length?N.map(qCard).join(''):'<div class="card dim">'+(G.mons.length?'Every monster you own is registered.':'You own no monsters. Summon some at a portal altar.')+'</div>');
 $('qUp').onclick=()=>{if(qUpgrade()){qMsg='';quartersUI()}};
 $('qList').querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{const x=instOf(+b.dataset.q);if(!x||statusOf(x)=='Deployed')return;
  if(x.reg)x.reg=0;else if(qFree()>0)x.reg=1;else{qMsg='Quarters are full. Unregister a monster or upgrade the Quarters.';quartersUI();return}
  qMsg='';save();quartersUI()});
 const nxr=Math.min(...G.mons.map(x=>x.rec||0).filter(r=>r>Date.now()),Infinity);
 if(nxr<Infinity)qT=setTimeout(()=>{if(cur=='quarters')quartersUI()},nxr-Date.now()+60)}

/* LOBBY: a hall where every monster you own waits. Tap one to choose it, then send it to the battlefield (deploying costs nothing). */
function lobbyUI(){const L=G.mons.slice().sort((a,b)=>(b.reg-a.reg)||(a.uid-b.uid));if(!L.some(x=>x.uid==lbSel))lbSel=0;
 const sel=instOf(lbSel),can=sel&&statusOf(sel)=='Available';
 $('qLobby').innerHTML='<div class="lobby"><div class="lb-t">⚔ Monster Lobby</div><div class="lb-row">'+(L.length?L.map((x,k)=>{const i=T.findIndex(t=>t.id==x.id),st=statusOf(x);
  return'<button class="lf'+(x.uid==lbSel?' on':'')+(st!='Available'?' off':'')+(x.reg?' reg':'')+'" data-l="'+x.uid+'" style="--d:'+((k*.37)%2).toFixed(2)+'s"><span class="lfa">'+qArt(i)+'</span><b>'+T[i].n+'</b><small><i style="background:'+ST_COL[st]+'"></i>'+(x.reg?'🛡 ':'')+st+'</small></button>'}).join(''):'<div class="dim" style="padding:30px 10px">The hall is empty. Summon monsters at a portal altar.</div>')+'</div>'+
  '<div class="lb-bar"><span class="dim">'+(sel?T.find(t=>t.id==sel.id).n+' #'+sel.n+' · '+statusOf(sel):'Tap a monster to choose it')+'</span><button id="lbGo" class="go"'+(can?'':' disabled')+'>Send to battle</button></div></div>';
 $('qLobby').querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{lbSel=+b.dataset.l;lobbyUI()});
 const g=$('lbGo');if(g)g.onclick=()=>{const x=instOf(lbSel);if(!x||statusOf(x)!='Available')return;wantU=x.uid;pick=T.findIndex(t=>t.id==x.id);sel=null;if(!s||s.over)init();show('game');note=T[pick].n+' #'+x.n+' is ready: tap a glowing pad to deploy it (free).';ui()}}

/* DUNGEON FACILITIES: a cutaway (cross-section) picture of your keep.
 * Watchtower on the surface, then Forge + Infirmary, Treasury + Altar, and the Monster Quarters underneath.
 * Tap a room to inspect it and upgrade it. Rooms look richer the higher their level; level 0 rooms are dark and unbuilt.
 * Costs and effects: FAC / FC in ui.js (gems), QUARTERS in game.js (gold). Edit scenes in the `SCENE` table below. */
let facSel=null,facFlash=null;
const FROOM={forge:{x:8,y:100,w:160,h:126},infirm:{x:192,y:100,w:160,h:126},treas:{x:8,y:232,w:160,h:126},altar:{x:192,y:232,w:160,h:126},quarters:{x:8,y:364,w:344,h:118}};
const rng=seed=>{let x=seed*9301+49297;return()=>{x=(x*9301+49297)%233280;return x/233280}};
const SPK=(x,y,r,d)=>'<g transform="translate('+x+' '+y+')"><path class="fl-tw" style="animation-delay:'+d+'s" d="M0-'+r+'L'+r*.28+'-'+r*.28+' '+r+' 0 '+r*.28+' '+r*.28+' 0 '+r+' -'+r*.28+' '+r*.28+' -'+r+' 0 -'+r*.28+'-'+r*.28+'Z" fill="#fff6c8"/></g>';

const SCENE={
forge(lv){let s='<rect width="160" height="126" fill="#2a1410"/><rect width="160" height="126" fill="url(#pBrick)"/><rect y="102" width="160" height="24" fill="#120a09"/><rect y="102" width="160" height="2" fill="#6a4426"/>';
 s+='<circle cx="40" cy="84" r="58" fill="url(#gGlow)" opacity="'+(.22+.1*lv).toFixed(2)+'"/>';
 s+='<path d="M12 104V46q0-8 8-8h40q8 0 8 8v58z" fill="#3b2b2b" stroke="#0a0505" stroke-width="2"/><path d="M24 104V64q0-10 10-10h12q10 0 10 10v40z" fill="#0d0504"/>';
 s+='<g transform="translate(40 104)"><g class="fl-flame"><path d="M-14 0q-6-18 6-30 2 10 8 14 4-12 4-22 10 16 6 38z" fill="url(#gFire)"/></g></g>';
 s+='<rect x="78" y="80" width="46" height="8" rx="2" fill="#6a667c" stroke="#0a0505" stroke-width="1.5"/><path d="M78 80L64 84l14 4z" fill="#6a667c" stroke="#0a0505" stroke-width="1.5"/><rect x="90" y="88" width="22" height="10" fill="#4e4a5e" stroke="#0a0505"/><rect x="82" y="98" width="38" height="6" rx="1" fill="#3a3646" stroke="#0a0505"/>';
 s+='<circle cx="142" cy="72" r="7" fill="#6aa84a" stroke="#0a0505"/><path d="M136 68l-6-3 5 7zM148 68l6-3-5 7z" fill="#6aa84a"/><circle cx="140" cy="71" r="1.2" fill="#ffe08a"/><circle cx="145" cy="71" r="1.2" fill="#ffe08a"/><rect x="136" y="78" width="14" height="26" rx="3" fill="#3a2418" stroke="#0a0505"/>';
 s+='<g transform="translate(130 76)"><g class="fl-hammer"><rect x="-34" y="-1.5" width="34" height="3" fill="#8a6038"/><rect x="-42" y="-8" width="11" height="16" rx="2" fill="#a09cb4" stroke="#0a0505"/></g></g>';
 const n=Math.min(2+lv,6),dx=[-16,-8,6,14,-22,20];for(let i=0;i<n;i++)s+='<g transform="translate(92 78)"><circle class="fl-spark" r="1.6" fill="#ffd36a" style="--dx:'+dx[i]+'px;--dy:'+(-14-(i%3)*6)+'px;animation-delay:'+(i*.07)+'s"/></g>';
 for(let i=0;i<Math.min(lv,5);i++){const x=82+i*13;s+='<g transform="translate('+x+' 14)"><path d="M0 0l2 4v28h-4V4z" fill="#b9b6c8" stroke="#0a0505" stroke-width=".8"/><rect x="-5" y="30" width="10" height="2.5" fill="#d4a84b"/><rect x="-1" y="32" width="2" height="7" fill="#5a3a22"/></g>'}
 return s},
infirm(lv){let s='<rect width="160" height="126" fill="#10262b"/><rect width="160" height="126" fill="url(#pBrick)" opacity=".7"/><rect y="102" width="160" height="24" fill="#0a171a"/><rect y="102" width="160" height="2" fill="#3d6a66"/>';
 s+='<circle class="fl-pulse" cx="80" cy="44" r="30" fill="#6dffb8" opacity=".14"/><circle cx="80" cy="44" r="13" fill="#eef6f0" stroke="#d4a84b" stroke-width="2"/><path d="M76 36h8v6h6v8h-6v6h-8v-6h-6v-8h6z" fill="#d9302a"/>';
 s+='<path d="M14 0v26M22 0v20" stroke="#6b5a36" stroke-width="1"/><ellipse cx="14" cy="30" rx="4" ry="7" fill="#5aa05a"/><ellipse cx="22" cy="24" rx="3.4" ry="6" fill="#74b46a"/>';
 const n=1+Math.min(lv,3),W=32,gap=6,x0=(160-(n*W+(n-1)*gap))/2,cl=['#2f8f86','#b84a4a','#3a6fb0','#8a6ab8'];
 for(let i=0;i<n;i++){const x=x0+i*(W+gap);s+='<g transform="translate('+x+' 80)"><rect x="1" y="14" width="3" height="10" fill="#4a3a28"/><rect x="'+(W-4)+'" y="14" width="3" height="10" fill="#4a3a28"/><rect y="8" width="'+W+'" height="9" rx="2" fill="#eef0e6" stroke="#0a0505" stroke-width="1"/><rect x="8" y="8" width="'+(W-8)+'" height="9" rx="2" fill="'+cl[i]+'" stroke="#0a0505" stroke-width="1"/><rect x="2" y="3" width="9" height="6" rx="2" fill="#fff"/>'+(i<lv?'<circle cx="8" cy="5" r="4" fill="#e8c09a" stroke="#0a0505" stroke-width=".8"/>':'')+'</g>'}
 if(lv>0)s+='<text class="fl-float" x="40" y="86" font-size="11" fill="#7dffb8">+</text><text class="fl-float" style="animation-delay:1.2s" x="118" y="86" font-size="11" fill="#7dffb8">+</text>';
 return s},
treas(lv){const h=10+lv*9,r=rng(7);let s='<rect width="160" height="126" fill="#1f160a"/><rect width="160" height="126" fill="url(#pBrick)" opacity=".8"/><path d="M14 104V44q66-52 132 0v60" fill="none" stroke="#5a4520" stroke-width="3"/><rect y="102" width="160" height="24" fill="#0f0a05"/><rect y="102" width="160" height="2" fill="#6a5020"/>';
 s+='<circle cx="80" cy="90" r="64" fill="url(#gGlow)" opacity="'+(.12+.08*lv).toFixed(2)+'"/>';
 s+='<path d="M4 104Q38 '+(104-h)+' 80 '+(104-h*.75)+'T156 104Z" fill="url(#gGold)" stroke="#6a4a10" stroke-width="1.5"/>';
 for(let i=0;i<6+lv*4;i++){const x=14+r()*132,top=104-h*(.35+.5*Math.sin(Math.PI*x/160)),y=top+r()*(104-top-4);s+='<ellipse cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" rx="3.4" ry="1.8" fill="#ffd96a" stroke="#8a5e10" stroke-width=".6"/>'}
 s+='<g transform="translate(18 84)"><rect y="6" width="32" height="14" rx="2" fill="#6b3f1a" stroke="#0a0505"/><path d="M0 8q16-14 32 0z" fill="#8a5428" stroke="#0a0505"/><rect x="14" y="4" width="4" height="12" fill="#d4a84b"/></g>';
 if(lv>=3)s+='<g transform="translate(112 84)"><rect y="6" width="32" height="14" rx="2" fill="#6b3f1a" stroke="#0a0505"/><path d="M0 8q16-14 32 0z" fill="#8a5428" stroke="#0a0505"/><rect x="14" y="4" width="4" height="12" fill="#d4a84b"/></g>';
 if(lv>=4)for(let i=0;i<3;i++)s+='<rect x="'+(60+i*14)+'" y="92" width="12" height="6" fill="#ffd96a" stroke="#8a5e10"/>';
 for(let i=0;i<Math.min(lv,5);i++)s+=SPK((20+r()*120).toFixed(0),(44+r()*50).toFixed(0),4+r()*2,(r()*2).toFixed(1));
 return s},
altar(lv){let s='<rect width="160" height="126" fill="#150c28"/><rect width="160" height="126" fill="url(#pBrick)" opacity=".6"/><rect y="102" width="160" height="24" fill="#0b0618"/><rect y="102" width="160" height="2" fill="#4a2f80"/>';
 s+='<rect x="8" y="18" width="12" height="86" fill="#2c2440" stroke="#0a0505"/><rect x="140" y="18" width="12" height="86" fill="#2c2440" stroke="#0a0505"/>';
 s+='<path d="M72 16L52 100h56L88 16z" fill="url(#gBeam)" opacity="'+(.18+.06*lv).toFixed(2)+'"/>';
 s+='<ellipse cx="80" cy="104" rx="58" ry="11" fill="none" stroke="#b68cff" stroke-width="1.6" stroke-dasharray="6 5" class="fl-dash"/><ellipse cx="80" cy="104" rx="38" ry="7" fill="#2a1250" stroke="#7a4cd0" stroke-width="1.2"/>';
 const sc=.8+lv*.12;s+='<g transform="translate(80 54)"><g class="fl-bob"><circle r="'+(22*sc).toFixed(1)+'" fill="url(#gViolet)" class="fl-pulse"/><path d="M0-14L10 0 0 14-10 0Z" transform="scale('+sc.toFixed(2)+')" fill="url(#gGem)" stroke="#e8d6ff" stroke-width="1.2"/><path d="M0-14V14M-10 0H10" transform="scale('+sc.toFixed(2)+')" stroke="#fff" stroke-opacity=".55" stroke-width=".8"/></g></g>';
 const cp=[[26,104],[134,104],[46,114],[114,114],[80,118]];for(let i=0;i<Math.min(lv,5);i++){const p=cp[i];s+='<g transform="translate('+p[0]+' '+p[1]+')"><rect x="-2" y="-9" width="4" height="9" fill="#efe4c4"/><g transform="translate(0 -9)"><g class="fl-flame"><path d="M0 0q-3-4 0-9 3 5 0 9z" fill="#ffb347"/></g></g></g>'}
 return s},
quarters(lv){const W=344;let s='<rect width="344" height="118" fill="#18160f"/><rect width="344" height="118" fill="url(#pBrick)" opacity=".5"/><rect y="96" width="344" height="22" fill="#0d0b07"/><rect y="96" width="344" height="2" fill="#6a5a30"/>';
 const n=qLv(),cols=['#7a3030','#2f5a7a','#5a7a30','#7a5a2f','#5a3a7a'];
 for(let i=0;i<n;i++){const x=44+i*56;s+='<g transform="translate('+x+' 84)"><path d="M-30 0L0-36 30 0z" fill="'+cols[i]+'" stroke="#0a0505" stroke-width="1.5"/><path d="M-8 0L0-18 8 0z" fill="#0d0805"/><path d="M0-36V-46" stroke="#d4a84b" stroke-width="1.5"/><path d="M0-46l9 3-9 3z" fill="#d4a84b"/></g>'}
 s+='<g transform="translate(316 96)"><circle cy="-8" r="26" fill="url(#gGlow)" opacity=".5"/><path d="M-12 0l24-6M12 0l-24-6" stroke="#5a3a22" stroke-width="3"/><g class="fl-flame"><path d="M-8-4q-5-12 4-22 1 7 5 9 3-8 3-14 8 12 3 27z" fill="url(#gFire)"/></g></g>';
 const L=[];for(const x of G.mons)if(x.reg){const i=T.findIndex(t=>t.id==x.id);if(i>=0)L.push(i)}
 L.slice(0,11).forEach((i,j)=>{const x=14+j*24,m=(typeof MINI!=='undefined')&&MINI[i];s+='<g transform="translate('+x+' 66)"><g class="fl-march" style="animation-delay:-'+(j*.17).toFixed(2)+'s">'+(m&&m.src?'<image href="'+m.src+'" width="28" height="28"/>':'<text y="22" font-size="22">'+T[i].e+'</text>')+'</g></g>'});
 if(!L.length)s+='<text x="172" y="72" text-anchor="middle" class="fl-t" font-size="9" fill="#a89870">No registered monsters · tap to manage the quarters</text>';
 return s}
};

function facDefs(){return'<defs>'+
'<linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#090b26"/><stop offset=".7" stop-color="#2d1f4e"/><stop offset="1" stop-color="#7a4a58"/></linearGradient>'+
'<linearGradient id="gEarth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2030"/><stop offset="1" stop-color="#0d0a12"/></linearGradient>'+
'<linearGradient id="gGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".5" stop-color="#e0a82a"/><stop offset="1" stop-color="#8a5a10"/></linearGradient>'+
'<linearGradient id="gFire" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#d9381a"/><stop offset=".55" stop-color="#ff9a2a"/><stop offset="1" stop-color="#ffe58a"/></linearGradient>'+
'<linearGradient id="gBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9b8ff"/><stop offset="1" stop-color="#d9b8ff" stop-opacity="0"/></linearGradient>'+
'<linearGradient id="gGem" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e4ccff"/><stop offset="1" stop-color="#6a2cd0"/></linearGradient>'+
'<radialGradient id="gGlow"><stop offset="0" stop-color="#ffa63a" stop-opacity=".9"/><stop offset="1" stop-color="#ffa63a" stop-opacity="0"/></radialGradient>'+
'<radialGradient id="gViolet"><stop offset="0" stop-color="#c79bff" stop-opacity=".85"/><stop offset="1" stop-color="#c79bff" stop-opacity="0"/></radialGradient>'+
'<radialGradient id="gVig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>'+
'<pattern id="pBrick" width="32" height="16" patternUnits="userSpaceOnUse"><path d="M0 .5H32M0 8.5H32M.5 0V8M16.5 8V16" stroke="#000" stroke-opacity=".35" fill="none"/></pattern>'+
'<pattern id="pRock" width="60" height="44" patternUnits="userSpaceOnUse"><ellipse cx="10" cy="10" rx="6" ry="3.5" fill="#fff" opacity=".04"/><ellipse cx="42" cy="26" rx="8" ry="4" fill="#fff" opacity=".035"/><ellipse cx="24" cy="38" rx="5" ry="3" fill="#000" opacity=".25"/><path d="M0 22q15-6 30 0t30 0" stroke="#000" stroke-opacity=".22" fill="none"/></pattern></defs>'}

function facSurface(){const r=rng(3),lv=F('tower'),sel=facSel=='tower',fl=facFlash=='tower';let s='<rect width="360" height="94" fill="url(#gSky)"/>';
 for(let i=0;i<16;i++)s+='<circle class="fl-tw" style="animation-delay:'+(r()*3).toFixed(1)+'s" cx="'+(r()*360).toFixed(0)+'" cy="'+(r()*50).toFixed(0)+'" r="'+(.6+r()*.9).toFixed(1)+'" fill="#fff"/>';
 s+='<circle cx="46" cy="26" r="11" fill="#f4ecc8"/><circle cx="51" cy="23" r="10" fill="#1a1636"/>';
 s+='<g transform="translate(0 30)"><g class="fl-bat"><path d="M0 0q4-5 8 0 4-5 8 0-4 2-8 6-4-4-8-6z" fill="#05030a"/></g></g>';
 s+='<path d="M0 94V70Q50 52 110 72T230 66 360 78V94z" fill="#150f1e"/>';
 s+='<g transform="translate(180 94)"><path d="M-26 0V-22l8-8h36l8 8V0z" fill="#2b2336" stroke="#0a0505" stroke-width="1.5"/><path d="M-12 0V-14q12-12 24 0V0z" fill="#07040a"/><g transform="translate(-34 -6)"><g class="fl-flame"><path d="M0 0q-4-6 0-14 4 8 0 14z" fill="url(#gFire)"/></g></g><g transform="translate(34 -6)"><g class="fl-flame"><path d="M0 0q-4-6 0-14 4 8 0 14z" fill="url(#gFire)"/></g></g></g>';
 s+='<g class="tw'+(sel?' sel':'')+(fl?' flash':'')+'" data-room="tower" tabindex="0" role="button" aria-label="Watchtower">';
 if(G.fac.tower>=3)s+='<rect x="246" y="52" width="16" height="42" fill="#3a3346" stroke="#0a0505" stroke-width="1.5"/>';
 s+='<rect x="262" y="28" width="38" height="66" fill="#443c52" stroke="#0a0505" stroke-width="1.5"/><rect x="262" y="28" width="38" height="66" fill="url(#pBrick)"/>';
 for(let i=0;i<4;i++)s+='<rect x="'+(260+i*10.5)+'" y="21" width="7" height="8" fill="#443c52" stroke="#0a0505" stroke-width="1.2"/>';
 const W=[[274,38],[288,38],[274,54],[288,54],[281,70]];W.forEach((p,i)=>{const on=i<lv;s+='<g transform="translate('+p[0]+' '+p[1]+')">'+(on?'<circle r="9" fill="url(#gGlow)" opacity=".8"/>':'')+'<path d="M-3 7V-1q3-6 6 0v8z" fill="'+(on?'#ffd36a':'#0b0810')+'" stroke="#0a0505"/></g>'});
 s+='<path d="M281 21V6" stroke="#c9b27a" stroke-width="1.5"/><g transform="translate(281 6)"><g class="fl-wave"><path d="M0 0h16l-4 4.500 4 4.500H0z" fill="'+(lv?'#8a52d6':'#555')+'" stroke="#0a0505" stroke-width=".8"/></g></g>';
 s+='<g transform="translate(144 8)"><rect width="'+(lv?100:114)+'" height="14" rx="4" fill="#0b0710" fill-opacity=".85" stroke="#8a6f3a"/><text x="6" y="10.500" class="fl-t" font-size="8.500" fill="#f1e6cc">🗼 Watchtower · '+(lv?'Lv '+lv:'Unbuilt')+'</text></g>';
 if(!lv)s+='<rect x="246" y="20" width="60" height="74" fill="#05030a" opacity=".4"/>';
 s+='<rect class="fr-edge" x="244" y="2" width="64" height="92" rx="4" fill="none"/><rect class="hit" x="156" y="2" width="156" height="92" fill="transparent"/></g>';
 return s}

function facRoom(k,name,e,lv,scene){const r=FROOM[k],sel=facSel==k,fl=facFlash==k,w=r.w,h=r.h,tw=Math.round(20+name.length*5.4),tag=lv?'Lv '+lv:'Unbuilt';
 return'<g class="fr'+(sel?' sel':'')+(fl?' flash':'')+'" data-room="'+k+'" tabindex="0" role="button" aria-label="'+name+'" transform="translate('+r.x+' '+r.y+')">'+
 '<clipPath id="cp-'+k+'"><rect width="'+w+'" height="'+h+'" rx="6"/></clipPath><g clip-path="url(#cp-'+k+')">'+scene+(lv?'':'<rect width="'+w+'" height="'+h+'" fill="#05030a" opacity=".5"/>')+'<rect width="'+w+'" height="'+h+'" fill="url(#gVig)"/></g>'+
 '<g transform="translate(6 6)"><rect width="'+tw+'" height="15" rx="4" fill="#0b0710" fill-opacity=".85" stroke="#8a6f3a"/><text x="6" y="10.800" class="fl-t" font-size="8.500" fill="#f1e6cc">'+e+' '+name+'</text></g>'+
 '<g transform="translate('+(w-48)+' 6)"><rect width="42" height="15" rx="4" fill="'+(lv?'#d4a84b':'#3a3346')+'" stroke="#0a0505"/><text x="21" y="10.800" text-anchor="middle" class="fl-t" font-size="8.500" fill="'+(lv?'#2a1206':'#a89cb8')+'" font-weight="700">'+tag+'</text></g>'+
 '<rect class="fr-edge" width="'+w+'" height="'+h+'" rx="6" fill="none"/><rect class="hit" width="'+w+'" height="'+h+'" fill="transparent"/></g>'}

function facSvg(){
 let ladder='';for(let y=104;y<484;y+=11)ladder+='<path d="M174 '+y+'H186"/>';
 return'<svg viewBox="0 0 360 490" role="img" aria-label="Cutaway of your dungeon">'+facDefs()+facSurface()+
 '<rect y="94" width="360" height="396" fill="url(#gEarth)"/><rect y="94" width="360" height="396" fill="url(#pRock)"/><rect y="92" width="360" height="4" fill="#3a5a2a"/>'+
 '<rect x="171" y="94" width="18" height="392" fill="#07040a"/><g stroke="#6b5530" stroke-width="1.2" fill="none"><path d="M174 94V486M186 94V486"/>'+ladder+'</g>'+
 '<g transform="translate(0 0)"><g class="fl-lift"><rect x="170" y="198" width="20" height="5" rx="1" fill="#8a6038" stroke="#0a0505"/><text x="180" y="197" text-anchor="middle" font-size="10">😈</text></g></g>'+
 facRoom('forge','Goblin Forge','⚒️',F('forge'),SCENE.forge(F('forge')))+facRoom('infirm','Infirmary','🏥',F('infirm'),SCENE.infirm(F('infirm')))+
 facRoom('treas','Treasury','💰',F('treas'),SCENE.treas(F('treas')))+facRoom('altar','Summoning Altar','🔮',F('altar'),SCENE.altar(F('altar')))+
 facRoom('quarters','Monster Quarters  ·  '+qUsed()+'/'+qCap(),'🛡️',qLv(),SCENE.quarters(qLv()))+'</svg>'}

const FEFF={forge:l=>'+'+6*l+'% guard damage',infirm:l=>'+'+8*l+'% guard health',treas:l=>'+'+6*l+'% gold from kills',tower:l=>'+'+l+' starting '+(l==1?'life':'lives'),altar:l=>'+'+3*l+' gems per cleared wave'};
function facDetail(){const k=facSel;let e,n,lv,max=5,desc,now,next,cost,cur,bal;
 if(k=='quarters'){lv=qLv();const nx=QUARTERS[lv];e='🛡️';n='Monster Quarters';desc='Register your favourite monsters here. Registered monsters can never die permanently: if one falls in battle it recovers for free when the battle ends.';now='Registered '+qUsed()+' / '+qCap()+' · '+qFree()+' slot'+(qFree()==1?'':'s')+' free';next=nx?'Next level: capacity '+nx.cap+' (+'+(nx.cap-qCap())+')':'';cost=nx?nx.cost:0;cur='🪙';bal=G.gold}
 else{const f=FAC.find(x=>x.k==k);e=f.e;n=f.n;lv=F(k);desc=f.d+'.';now=lv?'Now: '+FEFF[k](lv):'Not built yet';next=lv<5?'Next level: '+FEFF[k](lv+1):'';cost=lv<5?FC[lv]:0;cur='💎';bal=G.gems}
 const maxed=lv>=max;
 return'<div class="pill-row"><span class="pill">💎 '+gp(G.gems)+'</span><span class="pill">🪙 '+gp(G.gold)+'</span></div>'+
 '<div class="card fd"><div class="fd-h"><b>'+e+' '+n+'</b><span>Lv '+lv+'/'+max+'</span></div><div>'+[0,1,2,3,4].map(i=>'<i class="pip'+(i<lv?' on':'')+'"></i>').join('')+'</div>'+
 '<div class="dim" style="margin-top:4px">'+desc+'</div><div class="fd-now">'+now+'</div>'+(next?'<div class="dim">'+next+'</div>':'')+
 '<button id="facUp" class="go" style="margin-top:8px;width:100%"'+(maxed||bal<cost?' disabled':'')+'>'+(maxed?'Max level':(lv?'Upgrade':'Build')+' · '+gp(cost)+' '+cur)+'</button>'+(k=='quarters'?'<button id="qOpen" style="margin-top:6px;width:100%">Manage monsters</button>':'')+'</div>'}
function facUI(){if(!facSel)facSel='forge';
 $('fdetail').innerHTML=facDetail();$('dgv').innerHTML=facSvg();facFlash=null;
 const b=$('facUp');if(b)b.onclick=()=>{const k=facSel;
  if(k=='quarters'){if(!qUpgrade())return}
  else{const lv=F(k),c=FC[lv];if(lv>=5||G.gems<c)return;G.gems-=c;G.fac[k]++}
  save();facFlash=k;facUI()}
 const q=$('qOpen');if(q)q.onclick=()=>show('quarters')}
{const d=$('dgv'),pickRoom=e=>{const g=e.target.closest&&e.target.closest('[data-room]');if(g){facSel=g.dataset.room;facUI()}};
 d.onclick=pickRoom;d.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();pickRoom(e)}}}

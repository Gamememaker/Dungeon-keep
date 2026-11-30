/* ARMY CAMP + PORTALS + SUMMONING ALTARS
 * Army Camp: capacity limit for owned monsters. CAMP[level-1] = {cap, cost to reach that level (gold)}.
 * Portals: pick/unlock dimensions (DIMS). Altar: each dimension summons ONLY its own 4 monsters with its own ritual look. */
const CAMP=[{cap:5,cost:0},{cap:10,cost:400},{cap:18,cost:900},{cap:28,cost:1800},{cap:42,cost:3500}];
const campMax=()=>CAMP[Math.min(G.camp||1,CAMP.length)-1].cap,campUsed=()=>T.reduce((a,t)=>a+(G.army[t.id]||0)*t.cap,0),campFree=()=>campMax()-campUsed();
function campCardHTML(){const L=Math.min(G.camp||1,5),nx=CAMP[L];
 return'<div class="card"><b>⛺ Army Camp</b> · Lv '+L+'/5<br>Capacity <b>'+campUsed()+' / '+campMax()+'</b><br><span class="dim">Every monster you own uses camp capacity. 🪙 '+G.gold+'</span><br>'+
 (nx?'Next: capacity '+nx.cap+' (+'+(nx.cap-campMax())+')<button id="campUp" style="margin-top:6px;width:100%"'+(G.gold<nx.cost?' disabled':'')+'>Upgrade · '+nx.cost+' 🪙</button>':'<span class="dim">Maximum level</span>')+'</div>'}
function bindCamp(){const b=$('campUp');if(b)b.onclick=()=>{const nx=CAMP[Math.min(G.camp||1,5)];if(!nx||G.gold<nx.cost)return;G.gold-=nx.cost;G.camp=(G.camp||1)+1;save();facUI()}}
/* ---------- portals ---------- */
function portalsUI(){$('pgold').textContent='🪙 '+G.gold+' · Selected: '+DIMS[G.portal].e+' '+DIMS[G.portal].n;
 $('pcardsP').innerHTML=Object.keys(DIMS).map(id=>{const D=DIMS[id],op=!!G.dimsUnlocked[id],sel=G.portal==id,mons=T.filter(t=>t.dim==id).map(t=>t.e).join(' ');
  return'<div class="ptl'+(op?'':' lkd')+(sel?' sel':'')+'" style="--pc:'+D.c1+'"><div class="pv" style="background:radial-gradient(circle at 40px 50%,'+D.c1+'55,'+D.c2+' 70%)"><div class="ring" style="background:conic-gradient('+D.c1+','+D.c2+','+D.c1+')">'+D.e+'</div><div><b style="font-size:16px">'+D.n+'</b><br><span style="opacity:.85">'+D.d+'</span><br>'+mons+'</div></div>'+(op?'':'<div class="lockov">🔒<small style="font-size:11px">'+D.price+' 🪙</small></div>')+
  '<div class="pb">'+(op?'<button data-sel="'+id+'"'+(sel?' disabled':'')+'>'+(sel?'Selected ✓':'Select portal')+'</button><button data-alt="'+id+'" class="go">Summoning altar</button>':'<button data-unl="'+id+'"'+(G.gold<D.price?' disabled':'')+'>Unlock · '+D.price+' 🪙</button>')+'</div></div>'}).join('');
 document.querySelectorAll('[data-sel]').forEach(b=>b.onclick=()=>{G.portal=b.dataset.sel;save();s&&!s.active&&init();buildShop();portalsUI()});
 document.querySelectorAll('[data-unl]').forEach(b=>b.onclick=()=>{const D=DIMS[b.dataset.unl];if(G.gold<D.price)return;G.gold-=D.price;G.dimsUnlocked[b.dataset.unl]=1;save();portalsUI()});
 document.querySelectorAll('[data-alt]').forEach(b=>b.onclick=()=>{show('altar');altarOpen(b.dataset.alt)})}
/* ---------- summoning altar ---------- */
let alDim='demon',alSel=0,alRit=null,alRaf=0,alP=[],alMsg='',alLast=0;
const alMons=()=>T.map((t,i)=>i).filter(i=>T[i].dim==alDim);
function altarOpen(d){alDim=d;alSel=alMons()[0];alRit=null;alP=[];alMsg='';alUI();cancelAnimationFrame(alRaf);alLoop(performance.now())}
function alUI(){const D=DIMS[alDim],t=T[alSel];$('alTitle').textContent=D.e+' '+D.n+' altar';
 $('alCards').innerHTML=alMons().map(i=>'<button class="ac'+(i==alSel?' on':'')+'" data-a="'+i+'"><span>'+T[i].e+'</span>'+T[i].n+'<small style="color:'+RAR[T[i].rar]+'">'+T[i].rar+'</small><small>🪙'+T[i].cost+' · ⛺'+T[i].cap+'</small></button>').join('');
 $('alCards').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{if(alRit&&!alRit.done)return;alSel=+b.dataset.a;alRit=null;alMsg='';alUI()});
 $('alInfo').innerHTML='<b>'+t.e+' '+t.n+'</b> <span style="color:'+RAR[t.rar]+'">'+t.rar+'</span> · '+t.role+'<br><span class="dim">'+t.d+'</span><br>Ability: '+t.ab+'<br>HP '+t.hp+' · DMG '+t.dmg+' · Range '+t.range+'<br>Cost <b>'+t.cost+' 🪙</b> (you have '+G.gold+') · Capacity <b>'+t.cap+'</b> · Camp <b>'+campUsed()+'/'+campMax()+'</b> · Owned ×'+owned(alSel)+(alMsg?'<div style="color:#ff8d7a;margin-top:6px">'+alMsg+'</div>':'');
 $('alGo').textContent='Summon · '+t.cost+' 🪙';$('alGo').disabled=!!(alRit&&!alRit.done)}
$('alBack').onclick=()=>{cancelAnimationFrame(alRaf);show('portals')};
$('alGo').onclick=()=>{if(alRit&&!alRit.done)return;const t=T[alSel];alMsg='';
 if(G.gold<t.cost)alMsg='Not enough gold: you need '+t.cost+' 🪙.';
 else if(campFree()<t.cap)alMsg='Army Camp is full: '+t.n+' needs '+t.cap+' capacity but only '+Math.max(0,campFree())+' is free. Upgrade the Army Camp (Dungeon facilities).';
 if(alMsg){alUI();return}
 G.gold-=t.cost;G.army[t.id]=(G.army[t.id]||0)+1;save();alRit={t:0,i:alSel};alP=[];alUI()};
const rnd=(a,b)=>a+Math.random()*(b-a);
function alLoop(now){if(cur!='altar')return;const dt=Math.min(.05,(now-alLast)/1000||0);alLast=now;alDraw(dt);alRaf=requestAnimationFrame(alLoop)}
function monImg(c,i,x,y,h){const t=T[i];let im,sx=0,fw,fh;if(t.gb&&ok(GB)){im=GB;fw=130;fh=100}else if(!t.gb&&MS[i]&&ok(MS[i].im)){im=MS[i].im;fw=MS[i].fw;fh=MS[i].fh}
 if(im){const w=h*fw/fh;c.drawImage(im,0,0,fw,fh,x-w/2,y-h,w,h)}else{c.font=h*.8+'px serif';c.textAlign='center';c.fillText(t.e,x,y-h*.1)}}
function alDraw(dt){const c=$('rc').getContext('2d'),D=DIMS[alDim],F=D.fx,W=360,H=260,cx=180,cy=140,R=105,tm=performance.now()/1000;
 c.setTransform(2,0,0,2,0,0);c.globalAlpha=1;const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,F.bg[0]);g.addColorStop(1,F.bg[1]);c.fillStyle=g;c.fillRect(0,0,W,H);
 const r=alRit;if(r){r.t=Math.min(3.4,r.t+dt)}const T_=r?r.t:0;
 const e=!r?.35:T_<.8?.35+.65*T_/.8:T_<2?1:Math.max(.5,1-(T_-2)/1.4);   // circle energy
 const spin=tm*(.25+e*.9);
 /* special effects behind the circle */
 if(F.extra=='cracks'){c.strokeStyle=F.a;c.globalAlpha=.25+.5*e;c.lineWidth=1.5;for(let k=0;k<9;k++){const a=k*.7+1;c.beginPath();let x=cx,y=cy+6;c.moveTo(x,y);for(let j=1;j<=4;j++){x+=Math.cos(a+Math.sin(k*j)*.4)*R*.3*e*1.3;y+=Math.sin(a+Math.sin(k*j)*.4)*R*.2*e*1.3;c.lineTo(x,y)}c.stroke()}c.globalAlpha=1}
 if(F.extra=='beam'&&T_>.9){const a=Math.min(1,(T_-.9)/.5)*(T_<2.8?1:Math.max(0,1-(T_-2.8)/.6)),gb=c.createLinearGradient(0,0,0,cy);gb.addColorStop(0,'rgba(255,255,255,0)');gb.addColorStop(1,'rgba(255,240,170,'+.75*a+')');c.fillStyle=gb;c.beginPath();c.moveTo(cx-18,0);c.lineTo(cx+18,0);c.lineTo(cx+46,cy+10);c.lineTo(cx-46,cy+10);c.fill()}
 if(F.extra=='mist'){c.fillStyle='rgba(170,220,255,.07)';for(let k=0;k<6;k++){c.beginPath();c.ellipse((cx+Math.sin(tm*.3+k*1.7)*110+W)%W,H-40-k*14+Math.sin(tm*.5+k)*4,70,18,0,0,7);c.fill()}}
 if(F.extra=='roots'){c.strokeStyle='#6b4a22';c.lineWidth=3;c.globalAlpha=.35+.65*e;for(let k=0;k<8;k++){const a=k*Math.PI/4+.3,L=R*(.5+.5*e);c.beginPath();c.moveTo(cx+Math.cos(a)*R*1.15,cy+Math.sin(a)*R*.95);c.quadraticCurveTo(cx+Math.cos(a+.5)*R*.7,cy+Math.sin(a+.5)*R*.6,cx+Math.cos(a)*(R*1.15-L),cy+Math.sin(a)*(R*.95-L*.85));c.stroke()}c.globalAlpha=1}
 /* ritual circle */
 c.save();c.translate(cx,cy);c.strokeStyle=F.a;c.fillStyle=F.a;
 const gl=c.createRadialGradient(0,0,R*.2,0,0,R*1.1);gl.addColorStop(0,F.a+'00');gl.addColorStop(1,F.a+(e>.7?'66':'33'));c.fillStyle=gl;c.beginPath();c.arc(0,0,R*1.1,0,7);c.fill();
 c.globalAlpha=.4+.6*e;c.lineWidth=2.4;c.beginPath();c.arc(0,0,R,0,7);c.stroke();c.lineWidth=1.2;c.beginPath();c.arc(0,0,R*.82,0,7);c.stroke();
 c.save();c.rotate(-spin*.6);c.lineWidth=1.6;const n=F.pts,st=n==5||n==8||n==12?2:n==6?2:1;c.beginPath();for(let k=0;k<=n;k++){const a=k*st*2*Math.PI/n-Math.PI/2;(k?c.lineTo:c.moveTo).call(c,Math.cos(a)*R*.82,Math.sin(a)*R*.82)}c.stroke();c.restore();
 c.save();c.rotate(spin);c.fillStyle=F.b;c.font='11px serif';c.textAlign='center';const RN='ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃ';for(let k=0;k<12;k++){c.save();c.rotate(k*Math.PI/6);c.globalAlpha=(.35+.65*e)*(.6+.4*Math.sin(tm*3+k));c.fillText(RN[k],0,-R*.91);c.restore()}c.restore();
 if(F.extra=='skulls'){c.globalAlpha=.9;c.font='15px serif';c.textAlign='center';for(let k=0;k<5;k++){const a=tm*.9+k*1.256;c.fillText('💀',Math.cos(a)*R*.95,Math.sin(a)*R*.55)}}
 c.restore();c.globalAlpha=1;
 /* particles: ambient always, gathering during the ritual */
 if(Math.random()<(r?.5:.12))alP.push({x:cx+rnd(-R,R),y:cy+rnd(0,60),vx:rnd(-6,6),vy:-rnd(10,30),l:rnd(1.5,3),m:3,g:1,a:.7});
 if(r&&T_>.7&&T_<1.9)for(let k=0;k<2;k++){const a=rnd(0,6.28),d=rnd(R*.9,R*1.4);alP.push({x:cx+Math.cos(a)*d,y:cy+Math.sin(a)*d*.7,tx:cx,ty:cy,l:1,m:1,p:1,a:1})}
 if(r&&!r.boom&&T_>=2){r.boom=1;for(let k=0;k<46;k++){const a=rnd(0,6.28),v=rnd(40,150);alP.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.8-20,l:rnd(.6,1.3),m:1.3,a:1,b:1})}}
 for(const p of alP){p.l-=dt;if(p.p){p.x+=(p.tx-p.x)*Math.min(1,dt*3.2);p.y+=(p.ty-p.y)*Math.min(1,dt*3.2)}else{p.x+=p.vx*dt;p.y+=p.vy*dt}
  const al=Math.max(0,p.l/p.m)*(p.a||1);c.globalAlpha=al;if(p.g){c.font='10px serif';c.textAlign='center';c.fillText(F.glyph,p.x,p.y)}else{c.fillStyle=p.b?F.b:F.a;c.beginPath();c.arc(p.x,p.y,p.b?2.2:1.8,0,7);c.fill()}}
 alP=alP.filter(p=>p.l>0);c.globalAlpha=1;
 if(r&&T_>=2&&T_<2.25){c.fillStyle='rgba(255,255,255,'+(.8*(1-(T_-2)/.25))+')';c.fillRect(0,0,W,H)}
 if(F.extra=='cracks'&&r&&T_>1.6&&T_<2.8){const gf=c.createLinearGradient(0,0,0,cy+10);gf.addColorStop(0,'rgba(255,120,40,0)');gf.addColorStop(1,'rgba(255,140,50,.7)');c.fillStyle=gf;c.fillRect(cx-22,0,44,cy+10)}
 /* the summoned monster rises out of the circle */
 if(r&&T_>=2.0){const k=Math.min(1,(T_-2)/.9),ez=1-Math.pow(1-k,3);c.globalAlpha=Math.min(1,k*1.6);monImg(c,r.i,cx,cy+34-ez*14,26+ez*66);c.globalAlpha=1}
 if(r&&T_>=2.9){const q=Math.min(1,(T_-2.9)/.4),t=T[r.i];c.globalAlpha=q;c.fillStyle='rgba(0,0,0,.55)';c.fillRect(0,H-46,W,46);c.textAlign='center';c.fillStyle='#f0e3c0';c.font='bold 16px Georgia,serif';c.fillText(t.n,cx,H-26);c.fillStyle=RAR[t.rar];c.font='bold 11px system-ui';c.fillText('✦ '+t.rar.toUpperCase()+' ✦ · ⛺'+t.cap,cx,H-10);c.globalAlpha=1;if(!r.done){r.done=1;alUI()}}
 if(!r){c.globalAlpha=.9;monImg(c,alSel,cx,cy+34,46);c.globalAlpha=1}}

/* HOME SCREEN: dungeon name, rank, gate art, effects */
function dn(){return G.dungeon&&G.dungeon.name?G.dungeon.name.toUpperCase():''}
function paintDn(){const n=dn()||'UNREGISTERED DUNGEON';$('hdn').textContent=$('dname').textContent=$('rname').textContent=n;document.title=dn()?dn()+' · Dungeon Keep':'Dungeon Keep';$('rdate').textContent=G.dungeon?'Registered '+new Date(G.dungeon.at).toLocaleDateString():'Not registered yet';$('bReg').textContent=G.dungeon?'Update Dungeon Name':'Register Dungeon'}
function regDn(){const v=$('dnIn').value.replace(/\s+/g,' ').trim(),er=$('dnErr');er.style.color='#ff8d7a';
if(!v)return void(er.textContent='Enter a name for your dungeon.');if(v.length<3)return void(er.textContent='Use at least 3 characters.');
if(!/^[\p{L}\p{N}][\p{L}\p{N} '’.\-]*$/u.test(v))return void(er.textContent='Use letters, numbers, spaces, - . or apostrophes only.');
G.dungeon={name:v,at:Date.now()};save();paintDn();er.style.color='#7dd6a0';er.textContent='Registered: '+v.toUpperCase()}
$('dnIn').oninput=()=>{$('dnCount').textContent=$('dnIn').value.length+'/20';$('dnErr').textContent=''};
$('dnIn').onkeydown=e=>{if(e.key=='Enter')regDn()};$('bReg').onclick=regDn;
$('bDn').onclick=()=>{$('dnIn').value=G.dungeon?G.dungeon.name:'';$('dnCount').textContent=$('dnIn').value.length+'/20';$('dnErr').textContent='';show('reg')};


const RANKS=[[1,'Squire'],[5,'Warden'],[10,'Captain'],[15,'Overseer'],[25,'Archlord']];
function paintHome(){let r=RANKS[0][1];for(const a of RANKS)if(G.best>=a[0])r=a[1];
$('hWave').textContent=G.best;$('hGem').textContent=G.gems;$('hEss').textContent=G.ess||0;$('hLord').textContent=lord().n;$('hRank').textContent=r}
function buildGate(){
const cx=180,cy=152,ro=150,ri=112;let v='',b='',pl='',ru='',bands='',riv='';
for(let k=0;k<=12;k++){const a=Math.PI+k*Math.PI/12,c=Math.cos(a),s=Math.sin(a);v+='M'+(cx+ri*c).toFixed(1)+' '+(cy+ri*s).toFixed(1)+'L'+(cx+ro*c).toFixed(1)+' '+(cy+ro*s).toFixed(1)}
for(let y=162;y<300;y+=20)b+='M30 '+y+'H68M292 '+y+'H330';
for(let x=86;x<290;x+=18)pl+='M'+x+' 20V300';
const GL=['M0 0L6 7L0 14M6 7H12','M3 0V14M0 4L6 0L9 4M0 10L6 14','M0 0H8L2 7H10L0 14','M0 14L5 0L10 14M2 9H8','M5 0V14M0 5L5 9L10 5'];
for(let i=0;i<5;i++){const y=176+i*24;ru+='<path d="'+GL[i]+'" transform="translate(43 '+y+')"/><path d="'+GL[i]+'" transform="translate(305 '+y+')"/>'}
for(const y of [84,168,252]){bands+='<rect x="68" y="'+y+'" width="224" height="9"/>';for(let x=80;x<290;x+=24)riv+='<circle cx="'+x+'" cy="'+(y+4.5)+'" r="1.8"/>'}
const torch=(x,dl)=>'<g transform="translate('+x+' 262)"><circle class="fg" r="54" cy="-26" fill="url(#fl)" style="animation-delay:-'+dl+'s"/><path d="M-13 38V6h26v32z" fill="#241e2d" stroke="#0a070e"/><path d="M-18 -4h36l-6 12h-24z" fill="#3b3344" stroke="#d4a84b" stroke-width="1"/><path class="fm" style="animation-delay:-'+dl+'s" d="M0 -2C-11 -14 -7 -28 0 -44 7 -28 11 -14 0 -2Z" fill="#ff8f2a"/><path class="fm f2" style="animation-delay:-'+dl+'s" d="M0 -3C-5 -10 -3 -19 0 -29 3 -19 5 -10 0 -3Z" fill="#ffe08a"/></g>';
const skull=x=>'<g transform="translate('+x+' 288)"><ellipse rx="6" ry="5.500" cy="-2" fill="#cfc5ae"/><rect x="-3.500" y="1" width="7" height="4" rx="1" fill="#cfc5ae"/><circle cx="-2.300" cy="-2" r="1.500" fill="#120d18"/><circle cx="2.300" cy="-2" r="1.500" fill="#120d18"/></g>';
$('gateSvg').innerHTML=
'<defs><linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1624"/><stop offset="1" stop-color="#0a070e"/></linearGradient>'+
'<linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4056"/><stop offset="1" stop-color="#241e2d"/></linearGradient>'+
'<radialGradient id="lt" cx=".5" cy=".85" r=".8"><stop offset="0" stop-color="#c79bff"/><stop offset=".35" stop-color="#6a2cd0"/><stop offset="1" stop-color="#150a26"/></radialGradient>'+
'<linearGradient id="dr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#171117"/><stop offset=".6" stop-color="#2c212b"/><stop offset="1" stop-color="#1b141b"/></linearGradient>'+
'<radialGradient id="fl"><stop offset="0" stop-color="#ffa63a" stop-opacity=".6"/><stop offset="1" stop-color="#ffa63a" stop-opacity="0"/></radialGradient>'+
'<radialGradient id="sp"><stop offset="0" stop-color="#c9a3ff" stop-opacity=".85"/><stop offset="1" stop-color="#c9a3ff" stop-opacity="0"/></radialGradient>'+
'<pattern id="bk" width="36" height="18" patternUnits="userSpaceOnUse"><path d="M0 .5H36M0 9.500H36M.5 0V9M18.500 9V18" stroke="#000" stroke-opacity=".4" fill="none"/></pattern>'+
'<clipPath id="op"><path d="M68 300V152A112 112 0 0 1 292 152V300Z"/></clipPath>'+
'<filter id="bl" x="-200%" y="-5%" width="500%" height="110%"><feGaussianBlur stdDeviation="2.600"/></filter></defs>'+
'<rect width="360" height="300" fill="url(#wl)"/><rect width="360" height="300" fill="url(#bk)" opacity=".55"/>'+
'<path class="lt" d="M68 300V152A112 112 0 0 1 292 152V300Z" fill="url(#lt)"/>'+
'<g clip-path="url(#op)"><rect x="68" y="30" width="111" height="272" fill="url(#dr)"/><rect x="181" y="30" width="111" height="272" fill="url(#dr)"/>'+
'<path d="'+pl+'" stroke="#000" stroke-opacity=".38"/><g fill="#3b3341" stroke="#0a070e" stroke-width="1.200">'+bands+'</g><g fill="#8d7a5a">'+riv+'</g>'+
'<rect class="seam" x="177.500" y="30" width="5" height="272" fill="#d0a8ff" filter="url(#bl)"/><rect class="seam" x="179.200" y="30" width="1.600" height="272" fill="#f1e2ff" opacity=".9"/></g>'+
'<g transform="translate(180 196)"><path d="M0-34L26 0 0 34-26 0Z" fill="#150f18" stroke="#d4a84b" stroke-width="2"/><path d="M0-22L16 0 0 22-16 0Z" fill="none" stroke="#7a5f2e" stroke-width="1.500"/><path class="rune" d="M0-13v26M-8 0h16" stroke="#b68cff" stroke-width="1.600" stroke-linecap="round"/></g>'+
'<path d="M30 300V152A150 150 0 0 1 330 152V300H292V152A112 112 0 0 0 68 152V300Z" fill="url(#st)" stroke="#0a070e" stroke-width="2"/>'+
'<path d="'+v+b+'" stroke="#0a070e" stroke-width="1.600" fill="none"/>'+
'<g class="rune" fill="none" stroke="#b68cff" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round">'+ru+'</g>'+
'<path d="M6 -4Q10 70 52 118" fill="none" stroke="#0a070e" stroke-width="5"/><path d="M6 -4Q10 70 52 118" fill="none" stroke="#7a7388" stroke-width="3.200" stroke-dasharray="5 3.400"/>'+
'<path d="M354 -4Q350 70 308 118" fill="none" stroke="#0a070e" stroke-width="5"/><path d="M354 -4Q350 70 308 118" fill="none" stroke="#7a7388" stroke-width="3.200" stroke-dasharray="5 3.400"/>'+
skull(49)+skull(311)+
'<ellipse class="spill" cx="180" cy="297" rx="100" ry="15" fill="url(#sp)"/>'+
torch(30,.3)+torch(330,.7)+
'<path d="M0 300v-14l12-6 14 5 10 15z" fill="#0a070e"/><path d="M360 300v-16l-14-6-16 6-8 16z" fill="#0a070e"/>'}
const fxC=$('fx'),fx=fxC.getContext('2d'),RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
let fxOn=false,fxRaf=0,fxLast=0,P=[];
function fxSpawn(k){const W=fxC.width,H=fxC.height;
if(k=='e')return{k,x:(Math.random()<.5?30:330)/360*W+(Math.random()-.5)*10,y:218/300*H,vx:(Math.random()-.5)*8,vy:-(20+Math.random()*30),l:0,m:1.4+Math.random()*1.6,r:.8+Math.random()*1.4};
return{k:'m',x:W*(.22+Math.random()*.56),y:H*(.25+Math.random()*.6),vx:(Math.random()-.5)*6,vy:-(3+Math.random()*7),l:0,m:3+Math.random()*3,r:1+Math.random()*1.6}}
function fxLoop(t){fxRaf=0;if(!fxOn||document.hidden)return;
const dt=Math.min(.05,(t-fxLast)/1000);fxLast=t;
const dpr=Math.min(2,devicePixelRatio||1),w=Math.round(fxC.clientWidth*dpr),h=Math.round(fxC.clientHeight*dpr);
if(fxC.width!=w||fxC.height!=h){fxC.width=w;fxC.height=h;P=[]}
if(!P.length&&w)for(let i=0;i<34;i++){const p=fxSpawn(i<20?'e':'m');p.l=Math.random()*p.m;P.push(p)}
fx.clearRect(0,0,w,h);fx.globalCompositeOperation='lighter';
for(let i=0;i<P.length;i++){const p=P[i];p.l+=dt;if(p.l>=p.m){P[i]=fxSpawn(p.k);continue}
p.x+=(p.vx+(p.k=='e'?Math.sin(p.l*5+i)*6:Math.sin(p.l*1.5+i)*4))*dt*dpr;p.y+=p.vy*dt*dpr;
const a=Math.sin(Math.PI*p.l/p.m);
fx.fillStyle=p.k=='e'?'rgba(255,'+(140+Math.round(80*(1-p.l/p.m)))+',60,'+(a*.9).toFixed(2)+')':'rgba(190,140,255,'+(a*.7).toFixed(2)+')';
fx.beginPath();fx.arc(p.x,p.y,p.r*dpr*(p.k=='e'?1:1.3),0,6.283);fx.fill()}
fxRaf=requestAnimationFrame(fxLoop)}
function homeFx(on){fxOn=on&&!RM;if(fxOn&&!fxRaf){fxLast=performance.now();fxRaf=requestAnimationFrame(fxLoop)}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)homeFx(cur=='home')});

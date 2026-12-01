/* DRAWING: everything painted on the game canvas (monsters, heroes, background, effects) */
function glow(x,y,r,rgb,a){const g=X.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');X.fillStyle=g;X.fillRect(x-r,y-r,r*2,r*2)}
function hbar(x,y,p,w){w=w||26;p=Math.max(0,Math.min(1,p));X.fillStyle='rgba(6,3,10,.9)';X.beginPath();X.roundRect(x-w/2-1,y-1,w+2,6,3);X.fill();X.fillStyle=p>.6?'#6fcf6a':p>.3?'#e8b23a':'#d6483a';X.beginPath();X.roundRect(x-w/2,y,Math.max(2,w*p),4,2);X.fill();X.fillStyle='rgba(255,255,255,.35)';X.fillRect(x-w/2+1,y+.6,Math.max(0,w*p-2),1)}
function arch(x,c){const g=X.createRadialGradient(x,226,2,x,226,32);g.addColorStop(0,c+'66');g.addColorStop(1,c+'00');X.fillStyle=g;X.fillRect(x-32,194,64,64);X.fillStyle='rgba(5,3,8,.72)';X.beginPath();X.roundRect(x-10,188,20,46,[10,10,2,2]);X.fill();X.strokeStyle=c;X.lineWidth=1.2;X.stroke()}
function torch(x,tm){const fl=Math.sin(tm*9+x)*.5+Math.sin(tm*13.7+x*2)*.5;glow(x,150,80+fl*8,'150,90,255',.3+.06*fl);glow(x,225,60,'150,90,255',.12+.03*fl);
X.fillStyle='#2a2530';X.fillRect(x-6,160,12,44);X.fillStyle='#17131e';for(let k=0;k<4;k++)X.fillRect(x-6,168+k*10,12,1);X.fillStyle='#3a3340';X.beginPath();X.moveTo(x-10,152);X.lineTo(x+10,152);X.lineTo(x+6,162);X.lineTo(x-6,162);X.fill();
X.save();X.translate(x,152);X.scale(1,1+fl*.1);const g=X.createRadialGradient(0,-10,1,0,-10,16);g.addColorStop(0,'#f6e8ff');g.addColorStop(.35,'#b77bff');g.addColorStop(1,'rgba(110,50,220,0)');X.fillStyle=g;X.beginPath();X.moveTo(-7,0);X.quadraticCurveTo(-10,-14,0,-28+fl*3);X.quadraticCurveTo(10,-14,7,0);X.closePath();X.fill();X.restore()}
function parts(tm){X.globalCompositeOperation='lighter';for(let k=0;k<26;k++){const ph=k*1.7,sp=5+(k%5)*2.2,x=(k*53.7+Math.sin(tm*.5+ph)*12)%360,y=270-((tm*sp+k*37)%250),a=.35+.25*Math.sin(tm*2+ph),r=.8+(k%3)*.5,c=k%4==0?'255,150,70':'170,110,255';glow(x,y,r*5,c,a*.45);X.fillStyle='rgba('+c+','+a+')';X.fillRect(x-r/2,y-r/2,r,r)}X.globalCompositeOperation='source-over'}
function pad(x,y,i,on,m,tm){const bl=i%2==0,rx=bl?19:15,ry=bl?7:5.5,col=bl?'240,180,80':'160,120,255';
glow(x,y+3,rx+10,col,on?.6:m?.2:.3+.08*Math.sin(tm*2+i));X.save();X.translate(x,y+3);X.beginPath();X.ellipse(0,0,rx,ry,0,0,7);X.fillStyle='rgba(12,8,18,.6)';X.fill();
X.lineWidth=on?2.2:1.4;X.strokeStyle=on?'#ffd36a':'rgba('+col+','+(m?.55:.9)+')';if(!m){X.setLineDash([4,3]);X.lineDashOffset=-tm*8}X.stroke();X.setLineDash([]);
X.beginPath();X.ellipse(0,0,rx-4,ry-1.8,0,0,7);X.strokeStyle='rgba('+col+',.35)';X.lineWidth=.8;X.stroke();
if(!m){X.fillStyle='rgba('+col+','+(.7+.25*Math.sin(tm*3+i))+')';X.font='bold 10px sans-serif';X.textAlign='center';X.fillText('+',0,3.5)}X.restore()}
function drawLord(tm){const A=lordArt(lord());if(!ok(A.im))return;const h=A.h,w=h*A.fw/A.fh,ev=vf%2==0,x=ev?314:46,act=s.flash>0||s.heroes.some(q=>hpos(q).f==vf),fi=act?Math.floor(tm*7)%A.frames:0;
glow(x,200,52,'150,60,255',.25);X.save();X.translate(x,238);if(!ev)X.scale(-1,1);X.drawImage(A.im,fi*A.fw,0,A.fw,A.fh,-w/2,-h,w,h);X.restore();
X.fillStyle='#ffd98a';X.font='12px "Pirata One",serif';X.textAlign='center';X.shadowColor='#000';X.shadowBlur=4;X.fillText(lord().n,x,256);X.shadowBlur=0}
function lighter(fn,a){X.globalCompositeOperation='lighter';X.globalAlpha=a;fn();X.globalAlpha=1;X.globalCompositeOperation='source-over'}
function drawMinion(m,tm,on){const x=m.x,y=m.y,i=m.i,d=m.dir||1,ps=m.st=='attack'?Math.min(1,m.at/m.dur):0,dd=m.st=='dead'?Math.min(1,m.deadT/.55):0,age=Math.min(1,(tm-(m.born||0))/.45),e=1-Math.pow(1-age,3),go=m.st=='move'||ps>0;let top=30;
const ring=['','','#4aa8ff','#b06bff','#ffd36a'][m.star-1];if(ring){X.strokeStyle=ring;X.globalAlpha=.85*(1-dd);X.lineWidth=1.5;X.beginPath();X.ellipse(x,y+2,16,4.6,0,0,7);X.stroke();X.globalAlpha=1}
if(m.star>=5&&m.st!='dead')glow(x,y-20,32,'255,200,90',.2);
X.save();X.translate(x+d*Math.sin(ps*3.14)*(m.t?4:0),y);X.globalAlpha=Math.min(1,e*1.4)*(1-dd*.85);X.scale(1,.25+.75*e);if(dd)X.rotate(dd*1.3*d);
const one=()=>{X.save();X.scale(d,1);if(m.st=='hurt')X.scale(1.06,.94);
if(T[m.t].gb&&ok(GB)){const sc=.4+.02*m.star,w=130*sc,h=100*sc,fi=ps>0?Math.min(8,1+Math.floor(ps*8)):m.st=='move'?Math.floor(tm*8+i)%2:0;X.drawImage(GB,130*fi,0,130,100,-w/2,-h+2,w,h);top=h}
else if(!T[m.t].gb&&MS[m.t]&&ok(MS[m.t].im)){const S=MS[m.t],sc=1+.03*(m.star-1),dh=S.dh*sc,dw=dh*S.fw/S.fh,k=S.loop?Math.floor(tm*6+i)%8:ps>0?Math.min(3,Math.floor(ps*4)):m.st=='move'?4+Math.floor(tm*10+i)%4:0;X.drawImage(S.im,S.fw*k,0,S.fw,S.fh,-dw/2,-dh+2,dw,dh);top=dh*(m.t==2?.8:1)}
else if(!T[m.t].gb&&MINI[m.t]&&ok(MINI[m.t])){const z=30+m.star*2,b=go?-Math.abs(Math.sin(tm*10+i))*3:0;X.drawImage(MINI[m.t],-z/2,-z+2+b,z,z);top=z}else if(!T[m.t].gb){X.font='26px serif';X.textAlign='center';X.fillText(T[m.t].e,0,-2);top=30}X.restore()};
one();if(m.flash>0)lighter(one,.55);X.restore();
if(m.st=='dead')return;X.fillStyle='#ffd36a';X.font='8px sans-serif';X.textAlign='center';X.fillText((m.reg?'🛡':'')+stars(m.star)+(m.lv>1?' L'+m.lv:''),x,y+14);
if(m.hp<m.max||m.st=='attack')hbar(x,y-top-7,m.hp/m.max,28);
if(on){X.fillStyle='#ffd36a';const bb=Math.sin(tm*5)*2;X.beginPath();X.moveTo(x,y-top-11+bb+6);X.lineTo(x-4,y-top-11+bb);X.lineTo(x+4,y-top-11+bb);X.fill()}}
function drawHero(h,tm){const c=h.ch,d=h.dir||1,u=.44*(c?.95:1)*(h.k=='k'?1.2:1),SS=HERO_ART[h.k]||null,w=SS?SS.dw:HOW*u,hh=SS?SS.dh:HOH*u,ps=h.st=='attack'?Math.min(1,h.at/h.dur):0,dd=h.st=='dead'?Math.min(1,h.deadT/.55):0;
let row=c*2,fi=0;if(h.st=='move'){row++;fi=Math.floor(tm*13+h.d*.07)%9}else if(ps>0)fi=Math.min(8,Math.floor(ps*9));
X.fillStyle='rgba(0,0,0,.4)';X.globalAlpha=1-dd*.7;X.beginPath();X.ellipse(h.x,h.y+1,17,4,0,0,7);X.fill();
if(h.slow>0){X.fillStyle='rgba(90,160,255,.35)';X.beginPath();X.ellipse(h.x,h.y+1,20,5.5,0,0,7);X.fill()}
X.save();X.translate(h.x-(h.st=='hurt'?d*3:0),h.y+2);X.globalAlpha=1-dd*.85;if(dd)X.rotate(dd*1.3*d);X.scale(d,1);
const one=()=>{if(SS){if(ok(SS.im)){const k=h.st=='move'?4+Math.floor(tm*10+h.d*.05)%4:ps>0?Math.min(3,Math.floor(ps*4)):0;X.drawImage(SS.im,SS.fw*k,0,SS.fw,SS.fh,-w/2,-hh,w,hh)}}else if(ok(HR))X.drawImage(HR,HOW*fi,HOH*row,HOW,HOH,-w/2,-hh,w,hh)};one();if(h.flash>0)lighter(one,.55);X.restore();X.globalAlpha=1;
if(h.st!='dead'&&(h.hp<h.max||ps>0))hbar(h.x,h.y-hh+4,h.hp/h.max,28)}
let sumfx=[];
function draw(tm){X.setTransform(2,0,0,2,0,0);X.fillStyle='#0c0a10';X.fillRect(0,0,360,270);
const B=bgFor(vf);if(B&&ok(B._im)){const im=B._im,n=B.frames||1,fw=B.fw||im.naturalWidth/n,fh=B.fh||im.naturalHeight,fi=Math.floor(tm*(B.fps||8))%n,sw=fw/fh>4/3?fh*4/3:fw,sh=fw/fh>4/3?fh:fw*3/4;X.drawImage(im,fi*fw+(fw-sw)/2,fh-sh,sw,sh,0,0,360,270)}else if(ok(BG))X.drawImage(BG,134,0,811,608,0,0,360,270);
const fg=X.createLinearGradient(0,196,0,270);fg.addColorStop(0,'rgba(120,70,200,.10)');fg.addColorStop(1,'rgba(0,0,0,.4)');X.fillStyle=fg;X.fillRect(0,196,360,74);
torch(12,tm);torch(348,tm);
const fin=vf==s.floors-1;arch(vf%2?330:30,'#8a6bd8');if(fin)drawLord(tm);else arch(vf%2?30:330,'#e8803a');
for(let i=0;i<5;i++)pad(MX(vf,i),SY(i),i,sel&&sel.f==vf&&sel.i==i,!!s.slots[vf][i],tm);
const ents=[];for(let i=0;i<5;i++){const m=s.slots[vf][i];if(m)ents.push([m.y,()=>drawMinion(m,tm,sel&&sel.f==vf&&sel.i==i)])}
for(const h of s.heroes)if(Math.min(h.f,s.floors-1)==vf)ents.push([h.y,()=>drawHero(h,tm)]);
ents.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]());
for(const p of s.proj){if(p.f!=vf)continue;if(p.h){X.save();X.translate(p.x,p.y);X.rotate(p.a||0);X.fillStyle='#e8dcc0';X.fillRect(-7,-.7,12,1.4);X.fillStyle='#bbb';X.fillRect(5,-1.4,3,2.8);X.restore()}else glow(p.x,p.y,p.ao?11:7,p.ao?'255,150,60':'230,225,200',.95)}
sumfx=sumfx.filter(e=>tm-e.t<.8);for(const e of sumfx){if(e.f!=vf)continue;const a=(tm-e.t)/.8;X.globalCompositeOperation='lighter';X.strokeStyle='rgba(190,140,255,'+(1-a)+')';X.lineWidth=2;X.beginPath();X.ellipse(e.x,e.y+3,8+a*26,(8+a*26)*.38,0,0,7);X.stroke();
const g=X.createLinearGradient(0,e.y-70,0,e.y+3);g.addColorStop(0,'rgba(190,140,255,0)');g.addColorStop(1,'rgba(225,185,255,'+.8*(1-a)+')');X.fillStyle=g;const w=14*(1-a*.6);X.fillRect(e.x-w/2,e.y-70,w,73);
for(let k=0;k<8;k++){const an=k*.785+a*3,r=a*22;X.fillStyle='rgba(255,230,160,'+(1-a)+')';X.fillRect(e.x+Math.cos(an)*r,e.y-a*45+Math.sin(an)*r*.4,1.6,1.6)}X.globalCompositeOperation='source-over'}
parts(tm);
X.textAlign='center';X.font='bold 11px Cinzel,serif';X.lineWidth=3;X.strokeStyle='#000';for(const p of s.pop){if(p.fl!=vf)continue;X.globalAlpha=Math.min(1,p.t/.5);const yy=p.y-(.9-p.t)*25;X.strokeText('+'+p.g,p.x,yy);X.fillStyle='#ffd36a';X.fillText('+'+p.g,p.x,yy);if(p.e){X.strokeText('+'+p.e+'✦',p.x,yy+14);X.fillStyle='#c79bff';X.fillText('+'+p.e+'✦',p.x,yy+14)}X.globalAlpha=1}
const vg=X.createRadialGradient(180,135,100,180,135,240);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');X.fillStyle=vg;X.fillRect(0,0,360,270);
if(s.flash>0){X.fillStyle='rgba(150,60,255,'+s.flash*.7+')';X.fillRect(0,0,360,270);X.strokeStyle='rgba(220,180,255,'+s.flash*2+')';X.lineWidth=3;const r=(.4-s.flash)*600;X.beginPath();X.ellipse(vf%2?46:314,236,r,r*.3,0,0,7);X.stroke()}
if(s.over){X.fillStyle='rgba(0,0,0,.65)';X.fillRect(0,0,360,270);X.fillStyle='#ffd98a';X.shadowColor='#f08a2e';X.shadowBlur=14;X.font='34px "Pirata One",serif';X.fillText('The keep has fallen',180,125);X.shadowBlur=0;X.fillStyle='#f1e6cc';X.font='13px Cinzel,serif';X.fillText('You reached wave '+s.wave,180,150)}}

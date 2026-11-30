/* ---------- auto battle: farms the best wave you've reached ---------- */
let aT=0,aR=0,aO=0,fails=0;
function autoBoot(w){s.wave=w;s.gold+=(w-1)*60;s.autoInit=1}
function autoSpend(){
 for(let n=0;n<14;n++){
  let empty=false,placedOne=false;
  for(let f=0;f<s.floors&&!placedOne;f++)for(let i=0;i<5;i++)if(!s.slots[f][i]){
   empty=true;const t=autoPick(i,f);
   if(t!==undefined){s.gold-=T[t].cost;s.slots[f][i]=newM(t,i,f);sumfx.push({x:MX(f,i),y:SY(i),t:performance.now()/1000,f});placedOne=true}break}
  if(placedOne)continue;if(empty)return;
  const ms=[];for(const r of s.slots)for(const m of r)if(m&&m.lv<5)ms.push(m);
  if(s.floors<MAXF&&(s.floors<3||!ms.length)){if(s.gold>=digCost()){s.gold-=digCost();s.floors++;continue}return}
  ms.sort((a,b)=>a.lv-b.lv);const m=ms[0];
  if(m&&s.gold>=upc(m)){s.gold-=upc(m);m.lv++;const r=m.hp/m.max;m.max=maxHp(m);m.hp=m.max*r;calc(m);continue}
  return}
}
function autoTick(dt){
 if(!G.auto||!s)return;
 if(s.over){aO+=dt;if(aO>2.5){aO=0;fails++;init();autoBoot(Math.max(1,G.best-fails));autoSpend();startWave();banner('Auto retry','Wave '+s.wave);ui()}return}
 aT+=dt;if(aT<.5)return;aT=0;
 if(!s.active&&!s.autoInit&&s.wave==1&&G.best>1&&!s.slots.some(r=>r.some(Boolean)))autoBoot(Math.max(1,G.best-fails));
 autoSpend();
 if(!s.active){if(++aR>=3){aR=0;startWave();banner('Wave '+s.wave,'Auto battle');ui()}}else aR=0;
 if(s.active&&s.skillCd<=0&&s.heroes.some(h=>Math.min(h.f,s.floors-1)==vf))$('sk').onclick();
 if(cur=='game')ui()}
/* which monster to put on a pad: ranged on odd pads, melee on even pads, strongest affordable first, rotating for variety */
function autoPick(i,f){const ok=T.map((_,x)=>x).filter(x=>run(x)&&s.gold>=T[x].cost);if(!ok.length)return;
 const want=ok.filter(x=>!!T[x].melee==(i%2==0)),a=(want.length?want:ok).sort((p,q)=>T[q].cost-T[p].cost);return a[(f*5+i)%a.length]}

/* MAIN LOOP + START-UP (runs last) */
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;
if(cur=='game'){for(let k=0;k<speed;k++){step(dt);autoTick(dt)}draw(now/1000);hudTick()}else if(G.auto&&s){step(dt);autoTick(dt)}
requestAnimationFrame(loop)}
buildGate();
syncUnlocks();save();buildShop();paintDn();init();show(G.lord?'home':'pick');requestAnimationFrame(t=>{last=t;loop(t)});

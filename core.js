/* CORE: canvas, player save data (G), save() */
const C=document.getElementById('c'),X=C.getContext('2d'),$=id=>document.getElementById(id);
/* SAVE: versioned permanent-dungeon save. A save with another version is discarded (fresh start, no migration). */
const SAVE_V=2,KEY='dk4';
const fresh=()=>({v:SAVE_V,lord:null,offer:null,gems:300,ess:0,owned:[1,1,1],best:1,lordAt:0,stars:{},levels:{},unlocked:{},pulls:{},fac:{forge:0,infirm:0,treas:0,tower:0,altar:0},dungeon:null,gold:600,portal:'demon',dimsUnlocked:{demon:1},lordsUnlocked:{},quarters:1,mons:[],uid:1,seq:{}});
/* one owned monster = one record: {uid,id,n(serial #),reg(1=registered in Monster Quarters),up(upgrade level 1-5),xp,rec(recovery-ends timestamp),at} */
const mkInst=(g,id)=>{g.seq[id]=(g.seq[id]||0)+1;return{uid:g.uid++,id,n:g.seq[id],reg:0,up:1,xp:0,rec:0,at:Date.now()}};
const norm=j=>{if(!j||j.v!==SAVE_V)return fresh();const g=Object.assign(fresh(),j);for(const k of['stars','pulls','levels','unlocked','fac','dimsUnlocked','lordsUnlocked','seq'])g[k]=Object.assign({},fresh()[k],j[k]);
 /* migrate old saves: G.army counts become individual monster records (all Normal, nothing is lost) */
 if(!Array.isArray(j.mons)){g.mons=[];g.uid=1;g.seq={};for(const id in(j.army||{}))for(let k=0;k<(j.army[id]|0);k++)g.mons.push(mkInst(g,id))}
 delete g.army;delete g.camp;return g};
let G=fresh();try{G=norm(JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const F=k=>G.fac[k]||0;
const save=()=>{try{G.ts=Date.now();localStorage.setItem(KEY,JSON.stringify(G))}catch(e){}window.dkCloudSave&&window.dkCloudSave()};
window.dkGet=()=>G;window.dkSaveV=SAVE_V;
window.dkApply=j=>{G=norm(j);try{localStorage.setItem(KEY,JSON.stringify(G))}catch(e){}syncUnlocks();buildShop();paintDn();show(G.lord?'home':'pick')};
/* tiny helpers: IM('file.webp') loads an image file; ok(img) says if it has loaded */
const IM=b=>{const i=new Image();i.src=/^[\w\-\/]+\.(webp|png|gif|jpg)$/.test(b)?b:'data:image/webp;base64,'+b;return i},ok=i=>i.complete&&i.naturalWidth;

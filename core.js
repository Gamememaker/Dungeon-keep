/* CORE: canvas, player save data (G), save() */
const C=document.getElementById('c'),X=C.getContext('2d'),$=id=>document.getElementById(id);
let G={gems:300,ess:0,owned:[1,1,1],best:1,lord:'overlord',lordAt:0,stars:{},levels:{},unlocked:{},dungeon:null};
try{const j=JSON.parse(localStorage.getItem('dk3'));if(j)G=Object.assign(G,j)}catch(e){}
G.stars=Object.assign({},G.stars);G.pulls=Object.assign({},G.pulls);G.levels=Object.assign({},G.levels);G.unlocked=Object.assign({},G.unlocked);G.fac=Object.assign({forge:0,infirm:0,treas:0,tower:0,altar:0},G.fac);const F=k=>G.fac[k]||0;
const save=()=>{try{G.ts=Date.now();localStorage.setItem('dk3',JSON.stringify(G))}catch(e){}window.dkCloudSave&&window.dkCloudSave()};
window.dkGet=()=>G;
window.dkApply=j=>{G=Object.assign({gems:300,ess:0,owned:[1,1,1],best:1,lord:'overlord',lordAt:0,stars:{},levels:{},unlocked:{},dungeon:null},j);G.stars=Object.assign({},G.stars);G.pulls=Object.assign({},G.pulls);G.levels=Object.assign({},G.levels);G.unlocked=Object.assign({},G.unlocked);G.fac=Object.assign({forge:0,infirm:0,treas:0,tower:0,altar:0},G.fac);try{localStorage.setItem('dk3',JSON.stringify(G))}catch(e){}syncUnlocks();buildShop();paintDn();show('home')};
/* tiny helpers: IM('file.webp') loads an image file; ok(img) says if it has loaded */
const IM=b=>{const i=new Image();i.src=/^[\w\-\/]+\.(webp|png|gif|jpg)$/.test(b)?b:'data:image/webp;base64,'+b;return i},ok=i=>i.complete&&i.naturalWidth;

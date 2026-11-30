/* ART: loads the picture files (they sit next to index.html) and builds the sprite tables. */
const BG=IM('img-background.webp'),LD=IM('img-lord.webp'),GB=IM('img-goblin.webp'),HR=IM('img-heroes.webp');
const HOW=186,HOH=136; // frame size of the old hero sheet
const MINI=[];         // shop icons, filled from each monster's art.icon
const MS=T.map(t=>t.art?{im:IM(t.art.sheet),fw:t.art.fw,fh:t.art.fh,dh:t.art.h,dw:t.art.h*t.art.fw/t.art.fh,loop:!!t.art.loop}:null);
T.forEach((t,i)=>{if(t.art&&t.art.icon)MINI[i]=IM(t.art.icon)});

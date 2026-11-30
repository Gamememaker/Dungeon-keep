/* ART: loads the picture files (they sit next to index.html) and builds the sprite tables. */
const BG=IM('img-background.webp'),LD=IM('img-lord.webp'),GB=IM('img-goblin.webp'),HR=IM('img-heroes.webp');
const HOW=186,HOH=136; // frame size of the old hero sheet
const MINI=[];         // shop icons, filled from each monster's art.icon
const MS=T.map(t=>t.art?{im:IM(t.art.sheet),fw:t.art.fw,fh:t.art.fh,dh:t.art.h,dw:t.art.h*t.art.fw/t.art.fh,loop:!!t.art.loop}:null);
T.forEach((t,i)=>{if(t.art&&t.art.icon)MINI[i]=IM(t.art.icon)});

/* Backgrounds and lord characters: pictures are loaded when first needed. */
const IMGS={},img=p=>IMGS[p]||(IMGS[p]=IM(p));
/* a background entry is a file name, or {sheet,fw,fh,frames,fps} for an animated one (frames side by side) */
function bgFor(f){const l=lord(),e=(l.bg&&l.bg.length&&l.bg[f%l.bg.length])||(FLOOR_BG.length&&FLOOR_BG[f%FLOOR_BG.length]);if(!e)return null;const o=typeof e=='string'?{sheet:e}:e;if(!o._im)o._im=img(o.sheet);return o}
const LD_DEF={im:LD,fw:187,fh:180,frames:6,h:86};
function lordArt(l){if(!l.art)return LD_DEF;if(!l._a)l._a={im:img(l.art.sheet),fw:l.art.fw,fh:l.art.fh,frames:l.art.frames||1,h:l.art.h||86};return l._a}

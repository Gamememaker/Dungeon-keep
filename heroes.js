/* HERO TYPES: the enemies. Each wave, heroKind() decides what kind of hero spawns.
 * Rules are checked from top to bottom; the first match wins. w = wave number, i = hero number in this wave.
 * Stats start from the default hero (set in game.js spawn()) and are changed here.
 * To add a hero: add a rule below, and (optionally) a picture in HERO_ART using the same letter k. */
const HERO_ART={
  m:{im:IM('img-hero-mage.webp'),fw:132,fh:112,dh:56,dw:66},      // Dark Mage  (8 frames: 1-4 attack, 5-8 walk)
  g:{im:IM('img-hero-guardian.webp'),fw:129,fh:112,dh:60,dw:69}   // Shield Hero
};
function heroKind(h,w,i){
  if(w>=20&&i%6==5){ // Shield Hero: slow, very tanky (wave 20+)
    h.k='g';h.ch=0;h.hp*=3.2;h.sp=22;h.gold+=10;h.atk*=1.4}
  else if(w>=10&&i%5==4){ // Dark Mage: ranged caster (wave 10+)
    h.k='m';h.ch=1;h.hp*=.9;h.sp=30;h.rng=120;h.aggro=120;h.rate=1.1;h.atk*=1.3;h.gold+=5}
  else if(w>=3&&i%3==2){ // Knight: tough melee (wave 3+)
    h.k='k';h.ch=0;h.hp*=2.2;h.sp=20;h.gold+=6;h.atk*=1.5}
  else if(i%2==1){ // Ranger: shoots from a distance
    h.k='r';h.ch=1;h.hp*=.7;h.sp=34;h.rng=100;h.aggro=100;h.rate=1.0;h.atk*=.7}
  /* otherwise: Swordsman (default stats) */
}

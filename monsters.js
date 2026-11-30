/* MONSTERS: one block per monster. To add a monster, copy a block, change the numbers, and add art.
 *   n=name  e=emoji  cost=gold  range=attack range  dmg=damage  rate=seconds between hits  hp=health
 *   unlock=wave of a run when it becomes available  d=description
 *   art={sheet:image file, icon:shop icon file, fw/fh:size of one frame, h:height in game, loop:true = always animate}
 *   Animation sheet = 8 frames side by side: frames 1-4 attack, 5-8 walk. */
const T=[
/* ---------- MONSTER 0: Goblin ---------- */
{n:'Goblin',e:'👺',cost:30,range:40,dmg:7,rate:1.05,hp:70,unlock:1,star:1,d:'Sword fighter. Holds the line.',melee:1},
/* ---------- MONSTER 1: Skeleton ---------- */
{n:'Skeleton',e:'💀',cost:50,range:115,dmg:6,rate:1.0,hp:45,unlock:5,star:1,art:{sheet:'img-skeleton.webp',icon:'img-skeleton-icon.webp',fw:115,fh:112,h:46},d:'Throws bones from range.'},
/* ---------- MONSTER 2: Slime ---------- */
{n:'Slime',e:'🟢',cost:40,range:45,dmg:2,rate:1.35,hp:90,unlock:3,star:1,art:{sheet:'img-slime.webp',icon:'img-slime-icon.webp',fw:115,fh:112,h:34,loop:true},d:'Tough. Slows heroes.',slow:1,melee:1},
/* ---------- MONSTER 3: Imp ---------- */
{n:'Imp',e:'😈',cost:80,range:95,dmg:5.5,rate:1.0,hp:40,unlock:8,star:1,art:{sheet:'img-imp.webp',icon:'img-imp-icon.webp',fw:125,fh:112,h:46},d:'Fireballs hit groups.',aoe:40}];

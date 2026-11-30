/* MONSTERS: one block per monster. Every monster has a unique id (used by lords). unlock:99 = not obtainable yet (nests/portals come later). To add a monster, copy a block, change the numbers, and add art.
 *   n=name  e=emoji  cost=gold  range=attack range  dmg=damage  rate=seconds between hits  hp=health
 *   unlock=wave of a run when it becomes available  d=description
 *   art={sheet:image file, icon:shop icon file, fw/fh:size of one frame, h:height in game, loop:true = always animate}
 *   Animation sheet = 8 frames side by side: frames 1-4 attack, 5-8 walk. */
const T=[
/* ---------- MONSTER 0: Goblin ---------- */
{id:'goblin',n:'Goblin',e:'👺',cost:30,range:40,dmg:7,rate:1.05,hp:70,unlock:1,star:1,d:'Sword fighter. Holds the line.',melee:1},
/* ---------- MONSTER 1: Skeleton ---------- */
{id:'skeleton_mage',n:'Skeleton Mage',e:'💀',cost:50,range:115,dmg:6,rate:1.0,hp:45,unlock:5,star:1,art:{sheet:'img-skeleton.webp',icon:'img-skeleton-icon.webp',fw:115,fh:112,h:46},d:'Throws bones from range.'},
/* ---------- MONSTER 2: Slime ---------- */
{id:'green_slime',n:'Green Slime',e:'🟢',cost:40,range:45,dmg:2,rate:1.35,hp:90,unlock:3,star:1,art:{sheet:'img-slime.webp',icon:'img-slime-icon.webp',fw:115,fh:112,h:34,loop:true},d:'Tough. Slows heroes.',slow:1,melee:1},
/* ---------- MONSTER 3: Imp ---------- */
{id:'fire_imp',n:'Fire Imp',e:'😈',cost:80,range:95,dmg:5.5,rate:1.0,hp:40,unlock:8,star:1,art:{sheet:'img-imp.webp',icon:'img-imp-icon.webp',fw:125,fh:112,h:46},d:'Fireballs hit groups.',aoe:40},
/* ---------- MONSTER 4: Hellhound (placeholder) ---------- */
{id:'hellhound',n:'Hellhound',e:'🐕',cost:45,range:40,dmg:9,rate:0.9,hp:80,unlock:99,star:1,d:'Fast demon hound.',melee:1},
/* ---------- MONSTER 5: Bone Guard (placeholder) ---------- */
{id:'bone_guard',n:'Bone Guard',e:'🦴',cost:40,range:40,dmg:5,rate:1.2,hp:120,unlock:99,star:1,d:'Sturdy undead soldier.',melee:1},
/* ---------- MONSTER 6: Cave Spider (placeholder) ---------- */
{id:'cave_spider',n:'Cave Spider',e:'🕷️',cost:35,range:45,dmg:4,rate:0.8,hp:55,unlock:99,star:1,d:'Quick biter. Slows heroes.',slow:1,melee:1},
/* ---------- MONSTER 7: Light Sprite (placeholder) ---------- */
{id:'light_sprite',n:'Light Sprite',e:'✨',cost:55,range:110,dmg:4,rate:0.9,hp:40,unlock:99,star:1,d:'Fires light bolts from range.'},
/* ---------- MONSTER 8: Celestial Guard (placeholder) ---------- */
{id:'celestial_guard',n:'Celestial Guard',e:'🛡️',cost:70,range:40,dmg:6,rate:1.2,hp:160,unlock:99,star:1,d:'Heavenly wall.',melee:1},
/* ---------- MONSTER 9: Frost Wolf (placeholder) ---------- */
{id:'frost_wolf',n:'Frost Wolf',e:'🐺',cost:55,range:42,dmg:7,rate:1.0,hp:85,unlock:99,star:1,d:'Chilling bite. Slows heroes.',slow:1,melee:1},
/* ---------- MONSTER 10: Ice Sprite (placeholder) ---------- */
{id:'ice_sprite',n:'Ice Sprite',e:'❄️',cost:55,range:105,dmg:5,rate:1.0,hp:40,unlock:99,star:1,d:'Frost bolts slow heroes.',slow:1},
/* ---------- MONSTER 11: Voidling (placeholder) ---------- */
{id:'voidling',n:'Voidling',e:'⚫',cost:50,range:100,dmg:7,rate:1.1,hp:45,unlock:99,star:1,d:'Void blasts hit groups.',aoe:30},
/* ---------- MONSTER 12: Shadow Wraith (placeholder) ---------- */
{id:'shadow_wraith',n:'Shadow Wraith',e:'👻',cost:75,range:95,dmg:8,rate:1.0,hp:60,unlock:99,star:1,d:'Haunting caster.'}];

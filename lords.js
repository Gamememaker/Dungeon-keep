/* DUNGEON LORDS (the player's class). To add a lord, copy a line, change it, and keep the commas between lines.
 *   id = unique short name      n = display name      unlock = best wave needed
 *   spec / pas / skill / sd / ex = text shown in the menus
 *   dmg = guard damage multiplier (1.15 = +15%)       hp = guard health multiplier (1.25 = +25%)
 *   sk = skill effect: base + perWave*wave damage to heroes on the floor, slow = seconds of slow, cd = cooldown seconds
 *   art = this lord's character picture: {sheet:'img-lord-warlord.webp',fw:187,fh:180,frames:6,h:86}
 *         (frames side by side in one image; fw/fh = size of ONE frame; h = height in game; the character should face LEFT)
 *   bg  = this lord's backgrounds, one per floor: ['img-bg-warlord-1.webp','img-bg-warlord-2.webp'] (cycles if fewer than floors)
 * Example: {id:'warlord',n:'Warlord',spec:'Offense',pas:'+20% damage to all guards',dmg:1.2,skill:'War Cry',sd:'Heavy damage to every hero on this floor',sk:{base:60,perWave:8,cd:30},ex:'Blood Knight',unlock:8} */
const LORDS=[
  {id:'overlord',n:'Overlord',spec:'Balanced',pas:'+15% damage to all guards',dmg:1.15,skill:'Shadow Blast',sd:'Blasts every hero on this floor',sk:{base:40,perWave:6},ex:'Shadow Soldier',unlock:1},
  {id:'necro',n:'Necromancer',spec:'Summoning',pas:'+25% health to all guards',hp:1.25,skill:'Bone Storm',sd:'Hurts and slows every hero on this floor',sk:{base:20,perWave:3,slow:3},ex:'Skeleton Warrior',unlock:4,
    art:{'sheet':'img-lord-necro.webp','fw':257,'fh':200,'frames':9,'h':90},
    bg:[{'sheet':'img-bg-necro.webp','fw':505,'fh':335,'frames':9}]},
  {id:'warlord',n:'Warlord',spec:'Offense',pas:'+20% damage to all guards',dmg:1.2,skill:'War Cry',sd:'Heavy damage to every hero on this floor',sk:{base:60,perWave:8,cd:30},ex:'Blood Knight',unlock:8,
    art:{'sheet':'img-lord-warlord.webp','fw':269,'fh':200,'frames':9,'h':97},
    bg:[{'sheet':'img-bg-warlord.webp','fw':501,'fh':337,'frames':9}]}
];
const lord=()=>LORDS.find(l=>l.id==G.lord)||LORDS[0];

/* DUNGEON LORDS (the player's class). One line per lord. spec/pas/skill/sd = text shown in the menus. */
const LORDS=[
  {id:'overlord',n:'Overlord',spec:'Balanced',pas:'+15% damage to all guards',skill:'Shadow Blast',sd:'Blasts every hero on this floor',ex:'Shadow Soldier',unlock:1},
  {id:'necro',n:'Necromancer',spec:'Summoning',pas:'+25% health to all guards',skill:'Bone Storm',sd:'Hurts and slows every hero on this floor',ex:'Skeleton Warrior',unlock:4},
  {id:'warlord',n:'Warlord',spec:'Offense',pas:'+20% attack speed to all guards',skill:'War Cry',sd:'Heavy damage to every hero on this floor',ex:'Blood Knight',unlock:8},
];
const lord=()=>LORDS.find(l=>l.id==G.lord)||LORDS[0];

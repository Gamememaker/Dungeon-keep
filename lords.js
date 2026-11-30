/* DUNGEON LORDS (the player's class): 6 lords, 3 random ones are offered at the start.
 *   id/n/e = id, name, emoji     dim = dimension affinity (dimensions.js)     role = short title
 *   passive / active = names defined in abilities.js (effects live there)
 *   startingMonsters = monster ids (monsters.js) usable from wave 1
 *   art = character picture {sheet,fw,fh,frames,h} (frames side by side, face LEFT)    bg = background list, one per floor (optional)
 * A lord without art/bg uses the default look. */
const LORDS={
  demon:{id:'demon',n:'Infernal Warlord',e:'⚔️',dim:'demon',role:'Aggressive Commander',passive:'demon_damage',active:'infernal_command',startingMonsters:['fire_imp','hellhound'],
    art:{'sheet':'img-lord-necro.webp','fw':257,'fh':200,'frames':9,'h':90},
    bg:['img-bg-necro-bones.webp']},
  necropolis:{id:'necropolis',n:'Death Monarch',e:'💀',dim:'necropolis',role:'Undead Master',passive:'undead_recruitment',active:'raise_army',startingMonsters:['bone_guard','skeleton_mage'],
    art:{'sheet':'img-lord-necro.webp','fw':257,'fh':200,'frames':9,'h':90},
    bg:['img-bg-necro-bones.webp']},
  forest:{id:'forest',n:'Verdant Sovereign',e:'🌿',dim:'forest',role:'Nature Keeper',passive:'monster_growth',active:'forest_blessing',startingMonsters:['green_slime','cave_spider']},
  elysium:{id:'elysium',n:'Celestial Arbiter',e:'☁️',dim:'elysium',role:'Divine Guardian',passive:'monster_defense',active:'divine_judgment',startingMonsters:['light_sprite','celestial_guard']},
  frost:{id:'frost',n:'Frost King',e:'❄️',dim:'frost',role:'Frost Controller',passive:'frost_mastery',active:'winters_grasp',startingMonsters:['frost_wolf','ice_sprite']},
  void:{id:'void',n:'Void Lord',e:'🌌',dim:'void',role:'Arcane Manipulator',passive:'magic_damage',active:'void_rift',startingMonsters:['voidling','shadow_wraith']}
};
const mid=id=>T.findIndex(t=>t.id==id);
/* resolve(): lord + its abilities, in the shape the game code uses */
function resolve(L){const P=ABILITIES.passives[L.passive]||{},K=ABILITIES.actives[L.active]||{};
 return Object.assign({},L,{spec:L.role,pas:P.desc||'',dmg:P.dmg,hp:P.hp,regen:P.regen,skill:K.n||'',sd:K.desc||'',sk:K.sk,start:L.startingMonsters.map(mid).filter(i=>i>=0)})}
const _R={};
const lord=()=>{const id=LORDS[G.lord]?G.lord:'demon';return _R[id]||(_R[id]=resolve(LORDS[id]))};

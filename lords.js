/* DUNGEON LORDS (the player's class): 6 lords, 3 random ones are offered at the start.
 *   id/n/e = id, name, emoji     dim = dimension affinity (dimensions.js)     role = short title
 *   passive / active = names defined in abilities.js (effects live there)
 *   price = gold to unlock this lord (all use LORD_PRICE = 50,000; your first pick from the 3 offered is free). A lord's dim picks its affinity dimension; portal selection is separate.
 *   art = character picture {sheet,fw,fh,frames,h} (frames side by side, face LEFT)    bg = background list, one per floor (optional)
 * A lord without art/bg uses the default look. */
/* Every lord costs the same to unlock (50,000 gold). At the start of a game you are offered 3 random lords and pick ONE for free. */
const LORD_PRICE=50000;
const LORDS={
  demon:{id:'demon',price:LORD_PRICE,n:'Infernal Warlord',e:'⚔️',dim:'demon',role:'Aggressive Commander',passive:'demon_damage',active:'infernal_command',startingMonsters:[],
    art:{'sheet':'img-lord-infernal.webp','fw':245,'fh':256,'frames':4,'h':96},
    bg:['img-bg-necro-bones.webp']},
  necropolis:{id:'necropolis',price:LORD_PRICE,n:'Death Monarch',e:'💀',dim:'necropolis',role:'Undead Master',passive:'undead_recruitment',active:'raise_army',startingMonsters:[],
    art:{'sheet':'img-lord-necropolis.webp','fw':344,'fh':256,'frames':4,'h':96},
    bg:['img-bg-necro-bones.webp']},
  forest:{id:'forest',price:LORD_PRICE,n:'Verdant Sovereign',e:'🌿',dim:'forest',role:'Nature Keeper',passive:'monster_growth',active:'forest_blessing',startingMonsters:[],
    art:{'sheet':'img-lord-forest.webp','fw':205,'fh':256,'frames':4,'h':96}},
  elysium:{id:'elysium',price:LORD_PRICE,n:'Void King',e:'🌑',dim:'elysium',role:'Divine Guardian',passive:'monster_defense',active:'divine_judgment',startingMonsters:[],
    art:{'sheet':'img-lord-void.webp','fw':216,'fh':256,'frames':4,'h':96}},
  frost:{id:'frost',price:LORD_PRICE,n:'Frost King',e:'❄️',dim:'frost',role:'Frost Controller',passive:'frost_mastery',active:'winters_grasp',startingMonsters:[],
    art:{'sheet':'img-lord-frost.webp','fw':206,'fh':256,'frames':4,'h':96}},
};
const mid=id=>T.findIndex(t=>t.id==id);
/* resolve(): lord + its abilities, in the shape the game code uses */
function resolve(L){const P=ABILITIES.passives[L.passive]||{},K=ABILITIES.actives[L.active]||{};
 return Object.assign({},L,{spec:L.role,pas:P.desc||'',dmg:P.dmg,hp:P.hp,regen:P.regen,skill:K.n||'',sd:K.desc||'',sk:K.sk,start:(L.startingMonsters||[]).map(mid).filter(i=>i>=0)})}
const _R={};
const lord=()=>{const id=LORDS[G.lord]?G.lord:'demon';return _R[id]||(_R[id]=resolve(LORDS[id]))};

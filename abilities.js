/* ABILITIES: what each lord passive / active does. lords.js points to these by name.
 * passives: dmg = guard damage x, hp = guard health x, regen = guard health regained per second (0.02 = 2%)
 * actives:  n = name, desc = text, sk = {base, perWave, slow, cd, heal}: damage = base + perWave x wave to heroes on the floor,
 *           slow = seconds of slow, cd = cooldown seconds, heal = fraction of max health restored to all guards */
const ABILITIES={
  passives:{
    demon_damage:{desc:'+20% damage to all guards',dmg:1.2},
    undead_recruitment:{desc:'+15% health to all guards (cheaper undead recruitment comes with nests)',hp:1.15},
    monster_growth:{desc:'Guards regenerate 2% health per second, +10% health',hp:1.1,regen:.02},
    monster_defense:{desc:'+30% health to all guards',hp:1.3},
    frost_mastery:{desc:'+10% damage and +10% health to all guards',dmg:1.1,hp:1.1},
    magic_damage:{desc:'+20% damage to all guards',dmg:1.2}
  },
  actives:{
    infernal_command:{n:'Infernal Command',desc:'Burns every hero on this floor',sk:{base:60,perWave:8,cd:30}},
    raise_army:{n:'Raise Army',desc:'Hurts and slows every hero on this floor',sk:{base:20,perWave:3,slow:3}},
    forest_blessing:{n:'Forest Blessing',desc:'Heals all guards and hurts heroes on this floor',sk:{base:10,perWave:1,heal:.35,cd:22}},
    divine_judgment:{n:'Divine Judgment',desc:'Smites every hero on this floor',sk:{base:70,perWave:9,cd:32}},
    winters_grasp:{n:"Winter's Grasp",desc:'Hurts and heavily slows every hero on this floor',sk:{base:15,perWave:2,slow:6,cd:24}},
    void_rift:{n:'Void Rift',desc:'Tears every hero on this floor',sk:{base:55,perWave:8,cd:28}}
  }
};

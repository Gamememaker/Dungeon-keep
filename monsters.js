/* MONSTERS: exactly 5 dimensions x 4 monsters. Each monster belongs to ONE dimension (dim = id from dimensions.js).
 *   id=unique id   n=name   e=emoji (shown when a monster has no art)   dim=dimension id   rar=Common|Uncommon|Rare|Epic
 *   cap=Army Camp capacity used   cost=gold price at the summoning altar   role=short role   ab=ability text   d=appearance
 *   range/dmg/rate/hp = combat stats   melee:1 = fights up close (otherwise ranged)   spd=walk speed
 *   slow:1 = slows heroes   aoe=blast radius   cleave=melee splash radius   stun=seconds heroes are stunned   aura=ally heal per second (fraction of max HP)
 *   art={sheet,icon,fw,fh,h,loop} animation sheet (8 frames: 1-4 attack, 5-8 walk)   gb:1 = use the goblin sheet
 * To add a monster: add a line below with the right dim. To add art, add an art:{} block. No other file needs editing. */
const M=(id,n,e,dim,rar,cap,cost,role,ab,d,st,x)=>Object.assign({id,n,e,dim,rar,cap,cost,role,ab,d,star:1},st,x||{});
const MELEE={range:40,dmg:7,rate:1.05,hp:70,melee:1},FAST={range:42,dmg:10,rate:.8,hp:85,melee:1,spd:80},TANK={range:45,dmg:11,rate:1.5,hp:250,melee:1,spd:32};
const ART={imp:{sheet:'img-imp.webp',icon:'img-imp-icon.webp',fw:125,fh:112,h:46},skel:{sheet:'img-skeleton.webp',icon:'img-skeleton-icon.webp',fw:115,fh:112,h:46},slime:{sheet:'img-slime.webp',icon:'img-slime-icon.webp',fw:115,fh:112,h:34,loop:true}};
const T=[
/* ===== DEMON WORLD ===== */
M('ash_imp','Ash Imp','😈','demon','Common',1,50,'Ranged','Throws small fireballs.','Small red demon with two short horns and glowing orange eyes.',{range:105,dmg:6,rate:1.0,hp:45},{art:ART.imp}),
M('hellhound','Hellhound','🐕','demon','Uncommon',2,120,'Fast melee','Fiery charge: sprints into battle.','Black demon wolf with glowing red cracks.',Object.assign({},FAST,{spd:88})),
M('demon_brute','Demon Brute','👹','demon','Rare',4,300,'Heavy tank','Ground Slam: stuns nearby heroes.','Huge dark-red demon with thick horns and massive fists.',Object.assign({},TANK,{dmg:12,cleave:38,stun:.8})),
M('abyssal_knight','Abyssal Knight','🗡️','demon','Epic',5,650,'Elite warrior','Infernal Cleave: sweeping attack.','Tall demon in black armor with a massive blade.',{range:50,dmg:22,rate:1.3,hp:240,melee:1,spd:46,cleave:46}),
/* ===== NECROPOLIS ===== */
M('skeleton_warrior','Skeleton Warrior','💀','necropolis','Common',1,50,'Melee','Basic sword strike.','Simple skeleton with a rusty sword and small shield.',MELEE),
M('skeleton_archer','Skeleton Archer','🏹','necropolis','Uncommon',1,120,'Ranged','Fires bone arrows from afar.','Thin hooded skeleton with an old bow.',{range:120,dmg:8,rate:.85,hp:50},{art:ART.skel}),
M('bone_golem','Bone Golem','🦴','necropolis','Rare',4,300,'Heavy tank','Bonequake: damages nearby heroes.','Giant creature built from bones and skulls.',Object.assign({},TANK,{hp:260,dmg:10,cleave:40})),
M('lich','Lich','🧙','necropolis','Epic',3,650,'Magic ranged','Soul Bolt: powerful dark projectile.','Floating skeletal mage in torn royal robes.',{range:135,dmg:20,rate:1.4,hp:95}),
/* ===== PRIMORDIAL FOREST ===== */
M('forest_goblin','Forest Goblin','👺','forest','Common',1,50,'Melee','Quick Thrust.','Small green goblin with a crude wooden spear.',{range:42,dmg:8,rate:.9,hp:70,melee:1},{gb:1}),
M('thornling','Thornling','🌿','forest','Uncommon',2,120,'Ranged','Fires thorn projectiles.','Small walking plant covered in vines and leaves.',{range:110,dmg:7,rate:.9,hp:60},{art:ART.slime}),
M('treant_guardian','Treant Guardian','🌳','forest','Rare',4,300,'Tank','Root Bind: slows heroes.','Large walking tree with glowing green eyes.',Object.assign({},TANK,{hp:300,dmg:8,slow:1,spd:30})),
M('ancient_basilisk','Ancient Basilisk','🦎','forest','Epic',5,650,'Heavy melee','Primal Roar: hits nearby heroes.','Mossy ancient reptile with glowing emerald eyes.',{range:50,dmg:24,rate:1.4,hp:250,melee:1,spd:40,cleave:40}),
/* ===== ELYSIUM ===== */
M('light_wisp','Light Wisp','✨','elysium','Common',1,50,'Magic ranged','Fires light bolts.','Small floating golden spirit with a bright core.',{range:110,dmg:6,rate:.9,hp:40}),
M('celestial_hound','Celestial Hound','🐺','elysium','Uncommon',2,120,'Fast melee','Radiant Dash.','White wolf with golden markings.',Object.assign({},FAST,{spd:84})),
M('seraph_guardian','Seraph Guardian','👼','elysium','Rare',3,300,'Support','Radiant Shield: heals nearby guards.','Winged armored guardian with a golden spear.',{range:55,dmg:12,rate:1.2,hp:200,melee:1,spd:44,aura:.03}),
M('solar_colossus','Solar Colossus','☀️','elysium','Epic',5,650,'Heavy tank','Solar Burst: radiant shockwave.','Giant golden stone guardian with a sun-like core.',Object.assign({},TANK,{hp:340,dmg:14,rate:1.6,cleave:48,spd:30})),
/* ===== FROST REALM ===== */
M('frostling','Frostling','❄️','frost','Common',1,50,'Ranged','Throws ice shards.','Small blue ice creature with crystal spikes.',{range:108,dmg:6,rate:1.0,hp:45,slow:1}),
M('snowfang','Snowfang','🐺','frost','Uncommon',2,120,'Fast melee','Frost Bite: slows heroes.','White wolf with icy blue claws.',Object.assign({},FAST,{dmg:9,hp:85,slow:1,spd:76})),
M('ice_troll','Ice Troll','🧊','frost','Rare',4,300,'Heavy tank','Glacial Slam.','Massive pale-blue troll in frozen armor.',Object.assign({},TANK,{hp:280,dmg:12,cleave:38})),
M('frost_wyrm','Frost Wyrm','🐉','frost','Epic',5,650,'Elite ranged','Blizzard Breath: freezing wave.','Serpentine ice dragon with crystal horns.',{range:125,dmg:15,rate:1.2,hp:140,aoe:38,slow:1})
];
const RAR={Common:'#b8b8c8',Uncommon:'#5fd36a',Rare:'#4aa8ff',Epic:'#b06bff'};

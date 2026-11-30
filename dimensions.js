/* DIMENSIONS = PORTALS. Exactly 5. Each has its own monsters (monsters.js, matching dim id), unlock price in gold, colours and summoning-ritual look.
 *   price = gold to unlock (0 = free)   c1/c2 = portal colours   fx = ritual look: bg [top,bottom], a/b = main/second colour, glyph = floating particle emoji,
 *   pts = points of the ritual star, extra = special effect (cracks | skulls | roots | beam | mist)  Lords point to one with dim:'id'. */
const DIMS={
  demon:{n:'Demon World',e:'😈',price:0,c1:'#ff3b2f',c2:'#1a0505',d:'Hellfire and destruction.',fx:{bg:['#2a0505','#0a0202'],a:'#ff3b2f',b:'#ffb347',glyph:'🔥',pts:5,extra:'cracks'}},
  necropolis:{n:'Necropolis',e:'💀',price:500,c1:'#8a3cff',c2:'#0d1a12',d:'Death, bones and ancient magic.',fx:{bg:['#1a0a2a','#07110c'],a:'#a05cff',b:'#7dffb0',glyph:'💀',pts:6,extra:'skulls'}},
  forest:{n:'Primordial Forest',e:'🌲',price:1000,c1:'#2fd06a',c2:'#2a1a0a',d:'Ancient nature and wild guardians.',fx:{bg:['#0b2412','#120a05'],a:'#3fe07a',b:'#c9a35a',glyph:'🍃',pts:8,extra:'roots'}},
  elysium:{n:'Elysium',e:'☁️',price:2000,c1:'#ffe27a',c2:'#6ab8ff',d:'Celestial guardians and divine light.',fx:{bg:['#3a4a6a','#10182a'],a:'#ffe27a',b:'#ffffff',glyph:'🪶',pts:12,extra:'beam'}},
  frost:{n:'Frost Realm',e:'❄️',price:3000,c1:'#6ad0ff',c2:'#0a1230',d:'Frozen wilds and winter beasts.',fx:{bg:['#0c1c3a','#050a18'],a:'#6ad0ff',b:'#ffffff',glyph:'❄️',pts:6,extra:'mist'}}
};

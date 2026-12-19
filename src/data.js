// ================= DATA =================
const $=id=>document.getElementById(id);
const TH=100;
const GAME={key:'fbt4-save',title:'Fireball Tower 4',sub:'Trance of True Flames',next:{name:"Fireball Tower 5: The Olympian's Way",file:'Fireball Tower 5.html',url:'https://claude.ai/artifact/12uQ9J6vTWZgkqN5qoAFXQ'},heroes:null};
const GODS={
 shadowhades:{name:'Shadow of Hades',robe:'#050508',shirt:'#20202a',gear:'short',wpn:'staff',acc:'#7dff9a'},
 anubis:{name:'Anubis Guard',robe:'#1a1a1a',gear:'helmet',plume:'#ffd23f',wpn:'spear',acc:'#ffd23f'},
 butler:{name:'Ghost Butler',robe:'#20202a',gear:'hair',wpn:'sword',acc:'#c0c0c0'},
 iceknight:{name:'Ice Knight',robe:'#7ec8e3',gear:'helmet',plume:'#ffffff',wpn:'sword',acc:'#e8f6ff'},
 icequeen:{name:'Ice Queen',robe:'#bfe6ff',gear:'crown',wpn:'staff',acc:'#6ad1ff',beard:null},
 flameknight:{name:'Flame Knight',robe:'#8b1e1e',gear:'helmet',plume:'#ff7a1a',wpn:'sword',acc:'#ffd23f'},
 firegiant:{name:'Fire Giant',robe:'#c2410c',gear:'crown',wpn:'staff',acc:'#ff7a1a',beard:'#ff5a00'},
 forestguard:{name:'Forest Guard',robe:'#3f7a3a',gear:'hair',wpn:'spear',acc:'#ffd23f'},
 deathknight:{name:'Death Knight',robe:'#2a2a36',gear:'helmet',plume:'#7dff9a',wpn:'sword',acc:'#7dff9a'},
 lich:{name:'The Lich',robe:'#3d2b5a',gear:'crown',wpn:'staff',acc:'#7dff9a',beard:'#cfc8b0'},
 hades:{name:'Hades',robe:'#111114',shirt:'#3a3a42',gear:'short',wpn:'staff',acc:'#b14cff'}
};
// species: [name, kind, color, options]
function SP(name,kind,col,o){return Object.assign({name,kind,col},o||{})}
const WORLDS=[
 {name:'Ashen Dunes',song:0,sky:0,fog:0xe8b888,amp:26,gLow:'#c99a5e',gHigh:'#e8c48a',gAcc:'#a8784a',hemi:[0xffe2b8,0x8a5a30],tower:0,
  wall:'#c9a070',wall2:'#b08a5e',floor:'#8a6a44',torch:0xff9a3a,deco:'tomb',
  lands:[{type:'pyramid',name:'Small Pyramid',size:300},{type:'pyramid',name:'Sun Pyramid',size:380},{type:'pyramid',name:'Great Pyramid',size:520}],
  species:[SP('Desert Zombie','zombie','#b8a070'),SP('Mummy','zombie','#e8dcc0',{hp:1.4,sp:.8}),SP('Skeleton Archer','skeleton','#ece6d6'),SP('Bone Warrior','skeleton','#d9c9a3',{atk:'melee',hp:1.3}),
   SP('Jackal','wolf','#c98a3a'),SP('Desert Wolf','wolf','#8a6a44',{hp:1.3}),SP('Sand Witch','witch','#d9a066'),SP('Snake Sorceress','witch','#3f8f5a',{hp:1.2}),
   SP('Giant Scarab','golem','#1f5a6a',{acc:'#ffd23f',r:.55,hp:.8,sp:1.6}),SP('Sand Golem','golem','#d9b07a',{acc:'#ffb000',r:.8,hp:2.2}),SP('Desert Minotaur','zombie','#7a4a2a',{horns:1,hp:1.8,r:1.2}),SP('Anubis Guard','god','#1a1a1a',{god:'anubis',hp:2}),SP('Dust Devil','witch','#e0c08a',{r:.7,sp:1.6,hp:.7}),SP('Desert Drake','dragon','#d9a066',{r:.5,hp:.3}),SP('Sphinx Cat','wolf','#d9b07a',{tier:2,hp:1.5}),SP('Scorpion','wolf','#7a3a1a',{hp:1.2}),SP('Cobra Priest','witch','#2f6a4a',{hp:1.1}),SP('Cactus Golem','golem','#4f8a3a',{acc:'#ffd23f',r:.8,hp:2}),SP('Tomb Bat','dragon','#3a2a1a',{r:.35,hp:.22,sp:1.4}),SP('Pharaoh Ghost','witch','#ffd23f',{hp:1.2})],
  dspec:[[1,2,8,3],[9,4,11,5],[11,10,7,3]],
  final:SP('Pharaoh King','zombie','#ffd23f',{tier:3,r:3.4,hp:1.6}),
  bosses:[SP('Mutant Dragon','dragon','#7a0010',{tier:2,r:1.3,hp:.17,hit:.45,spell:'breath'}),SP('Great Sand Golem','golem','#d9b07a',{acc:'#ffb000',r:2.2,spell:'quake'}),SP('Giant Mummy','zombie','#e8dcc0',{tier:3,r:3.6,spell:'sandstorm'})]},
 {name:'Frosted Mansion',song:1,sky:1,fog:0xbfd8f0,amp:34,gLow:'#cfe2f2',gHigh:'#ffffff',gAcc:'#9fc0dc',hemi:[0xcfe8ff,0x4a6080],tower:1,
  wall:'#5a6b85',wall2:'#46566e',floor:'#3a4a60',torch:0x9fe3ff,deco:'ice',
  lands:[{type:'cave',name:'Ice Cave',size:300},{type:'crypt',name:'Frozen Crypt',size:300},{type:'mansion',name:'The Frosted Mansion',size:560}],
  species:[SP('Frost Zombie','zombie','#9fc0dc'),SP('Ice Skeleton','skeleton','#dfe9f2',{atk:'melee'}),SP('Frost Archer','skeleton','#bfe6ff'),SP('Ice Witch','witch','#5fa8e8'),
   SP('Snow Wolf','wolf','#eef4ff'),SP('Yeti','golem','#f2f8ff',{acc:'#9fd0ff',r:.9,hp:2}),SP('Ice Golem','golem','#9fd8ff',{acc:'#4aa3ff',r:.8,hp:2.4}),SP('Frost Minotaur','zombie','#6a8aa8',{horns:1,hp:1.8,r:1.2}),
   SP('Ghost Butler','god','#20202a',{god:'butler',hp:1.6}),SP('Ice Knight','god','#7ec8e3',{god:'iceknight',hp:2.2}),SP('Snow Wraith','witch','#f2f8ff',{tier:4,hp:1.3}),SP('Frost Drake','dragon','#7ec8e3',{r:.6,hp:.35}),SP('Frost Hound','wolf','#9fc0dc',{tier:2}),SP('Snow Imp','witch','#bfe6ff',{r:.7,sp:1.5,hp:.7}),SP('Ice Minion','zombie','#7ec8e3',{r:.7,sp:1.4,hp:.6}),SP('Penguin Knight','zombie','#1a1a2a',{hp:1.3}),SP('Living Snowman','golem','#ffffff',{acc:'#111111',r:.75,hp:2}),SP('Ice Spider','wolf','#9fd8ff',{tier:2}),SP('Snow Owl','dragon','#f2f8ff',{r:.4,hp:.25,sp:1.3}),SP('Crystal Golem','golem','#bfe6ff',{acc:'#b14cff',r:.85,hp:2.2})],
  dspec:[[0,4,5,3],[1,2,10,8],[8,9,6,11]],
  final:SP('Frost Titan','golem','#bfe6ff',{acc:'#4aa3ff',r:3,hp:1.6}),
  bosses:[SP('Yeti King','golem','#ffffff',{acc:'#6ad1ff',r:2.2,spell:'blizzard'}),SP('Ice Queen','god','#bfe6ff',{god:'icequeen',r:2.4,spell:'spikes'}),SP('Mutant Frost Monster','golem','#cfeaff',{acc:'#4aa3ff',r:2.6,spell:'nova'})]},
 {name:'Fireball Destruction World Land',song:2,sky:2,fog:0x5a1a0a,amp:40,gLow:'#3a1a12',gHigh:'#5a2a1a',gAcc:'#ff5a00',hemi:[0xffb080,0x401008],tower:2,
  wall:'#2a1418',wall2:'#3a1e22',floor:'#1e1012',torch:0xff5a00,deco:'lava',
  lands:[{type:'volcano',name:'Fire Cave',size:340},{type:'volcano',name:'Magma Forge',size:380},{type:'volcano',name:'Heart of the Volcano',size:560}],
  species:[SP('Lava Zombie','zombie','#c2410c',{tier:2}),SP('Fire Skeleton','skeleton','#ffcf9e',{atk:'melee'}),SP('Flame Archer','skeleton','#ff9a5a'),SP('Lava Witch','witch','#e2512b'),
   SP('Lava Hound','wolf','#c2410c',{tier:2}),SP('Magma Golem','golem','#3a1a12',{acc:'#ff6a00',r:.85,hp:2.2}),SP('Obsidian Golem','golem','#1a1020',{acc:'#b14cff',r:.85,hp:2.6}),SP('Fire Minotaur','zombie','#8a2a10',{horns:1,hp:1.9,r:1.2}),
   SP('Ember Imp','witch','#ff3b3b',{r:.7,sp:1.5,hp:.7}),SP('Flame Knight','god','#8b1e1e',{god:'flameknight',hp:2.2}),SP('Ash Wraith','witch','#3a3a3a',{tier:4}),SP('Inferno Drake','dragon','#ff6a00',{r:.6,hp:.35}),SP('Magma King','golem','#3a1a12',{acc:'#ff6a00',r:1.1,hp:3}),SP('Fire Wolf','wolf','#ff7a1a',{tier:3}),SP('Cinder Zombie','zombie','#3a1a12',{tier:4,hp:1.2}),SP('Salamander','wolf','#ff6a00',{tier:2}),SP('Ember Bat','dragon','#3a1a12',{r:.35,hp:.25,sp:1.4}),SP('Flame Spirit','witch','#ffb000',{r:.8,sp:1.4}),SP('Volcano Ogre','zombie','#7a3a2a',{hp:2,r:1.25}),SP('Lava Slug','golem','#ff4a00',{acc:'#ffd23f',r:.7,hp:1.8,sp:.7})],
  dspec:[[0,1,8,4],[5,7,2,3],[9,6,11,10]],
  final:SP('Inferno Titan','golem','#3a1a12',{acc:'#ff6a00',r:3.1,hp:1.6}),
  bosses:[SP('Mutant Dragon','dragon','#7a0010',{tier:2,r:1.3,spell:'meteor'}),SP('Fire Giant','god','#c2410c',{god:'firegiant',r:2.6,spell:'lava'}),SP('Mutant Lava Monster','golem','#2a0e08',{acc:'#ff4a00',r:2.8,spell:'inferno'})]},
 {name:'Earth Gardens',song:3,sky:3,fog:0xcfeac0,amp:22,gLow:'#4f9a3f',gHigh:'#7cc45a',gAcc:'#3f7a3a',hemi:[0xeaffd8,0x2f5a2a],tower:3,
  wall:'#5a7a3a',wall2:'#4a6a2e',floor:'#3a5a2a',torch:0xffe14d,deco:'garden',
  lands:[{type:'tree',name:'Hollow Tree',size:300},{type:'tree',name:'Root Maze',size:340},{type:'tree',name:'The Great Tree',size:520}],
  species:[SP('Moss Zombie','zombie','#5a8a3a'),SP('Vine Skeleton','skeleton','#c9e0a0',{atk:'melee'}),SP('Thorn Archer','skeleton','#9be04a'),SP('Swamp Witch','witch','#4f7d3a'),
   SP('Thorn Beast','wolf','#5b7a2e',{tier:3}),SP('Mud Golem','golem','#6b4a2a',{acc:'#9be04a',r:.85,hp:2.2}),SP('Treant','golem','#4a3018',{acc:'#3fcf5b',r:.95,hp:2.8}),SP('Boar Minotaur','zombie','#6b4423',{horns:1,hp:1.9,r:1.2}),
   SP('Bee Witch','witch','#ffd23f',{r:.7,sp:1.6,hp:.7}),SP('Forest Guard','god','#3f7a3a',{god:'forestguard',hp:2.2}),SP('Mushroom Imp','witch','#e0303a',{r:.6,hp:.8}),SP('Garden Drake','dragon','#2f8f5b',{r:.6,hp:.35}),SP('Stone Golem','golem','#8a8a7a',{acc:'#9be04a',r:.8,hp:2.4}),SP('Vine Wolf','wolf','#3f7a3a',{tier:2}),SP('Pixie','witch','#ff9ad5',{r:.6,sp:1.7,hp:.6}),SP('Giant Frog','wolf','#4caf50',{hp:1.4}),SP('Beetle Knight','zombie','#2a4a8a',{hp:1.6}),SP('Flower Trap','witch','#3f9f3f',{hp:1.2}),SP('Owlbear','golem','#7a5a3a',{acc:'#ffd23f',r:.8,hp:2.4}),SP('Rock Turtle','wolf','#6a6a5a',{hp:2,sp:.6})],
  dspec:[[0,4,10,2],[5,6,7,8],[9,6,11,3]],
  final:SP('Gaia Beast','wolf','#3f7a3a',{tier:3,r:3,hp:1.6}),
  bosses:[SP('Giant Treant','golem','#4a3018',{acc:'#3fcf5b',r:2.6,spell:'vines'}),SP('Swamp Hag','witch','#2f5a2a',{tier:3,r:2.6,spell:'bloom'}),SP('Earth Dragon','dragon','#8a6038',{tier:3,r:1.6,hp:.4,hit:.7,spell:'thorns',dv:'wood'})]},
 {name:'Land of the Dead',song:4,sky:4,fog:0x1a1426,amp:18,gLow:'#2a2338',gHigh:'#3a3050',gAcc:'#1a1420',hemi:[0xc9a0ff,0x1a1426],tower:4,
  wall:'#2a2338',wall2:'#3a3050',floor:'#16121e',torch:0x7dff9a,deco:'dead',rain:1,
  lands:[{type:'crypt',name:'Old Crypt',size:300},{type:'crypt',name:'Catacombs',size:360},{type:'crypt',name:'Gates of the Underworld',size:540}],
  species:[SP('Ghoul','zombie','#8a9a8a',{tier:4}),SP('Skeleton Knight','skeleton','#c9c9d6',{atk:'melee',tier:4,hp:1.4}),SP('Bone Archer','skeleton','#d8d4c8',{tier:4}),SP('Necromancer','witch','#3d2b5a',{tier:4}),
   SP('Hellhound','wolf','#3a1f2a',{tier:4}),SP('Bone Golem','golem','#d8d4c8',{acc:'#7dff9a',r:.85,hp:2.4}),SP('Ghost','witch','#e8f6ff',{tier:4,hp:.9,sp:1.3}),SP('Grave Minotaur','zombie','#4a4458',{horns:1,hp:2,r:1.2,tier:4}),
   SP('Death Knight','god','#2a2a36',{god:'deathknight',hp:2.4}),SP('Wraith','witch','#20202a',{tier:4,hp:1.2}),SP('Banshee','witch','#b8a8ff',{tier:4,r:.8}),SP('Bone Drake','dragon','#d8d4c8',{tier:4,r:.6,hp:.35}),SP('Zombie Knight','zombie','#5a6a5a',{tier:4,hp:1.6}),SP('Shadow Wolf','wolf','#111114',{tier:4}),SP('Grim Reaper','witch','#111114',{tier:4,hp:1.4}),SP('Pumpkin Head','zombie','#3a2a4a',{tier:4}),SP('Vampire','witch','#2a0a1a',{tier:4}),SP('Skull Spider','wolf','#d8d4c8',{tier:4}),SP('Phantom Knight','skeleton','#8ab8ff',{atk:'melee',tier:4,hp:1.5}),SP('Giant Bat','dragon','#2a1a3a',{tier:4,r:.45,hp:.3})],
  dspec:[[0,2,4,6],[1,5,7,3],[8,9,10,11]],
  final:SP('Shadow of Hades','god','#050508',{god:'shadowhades',r:3.2,hp:1.6}),
  bosses:[SP('The Lich','god','#3d2b5a',{god:'lich',r:2.4,spell:'ghosts'}),SP('Bone Dragon','dragon','#d8d4c8',{tier:4,r:1.6,hp:.45,hit:.7,spell:'souls'}),SP('Hades','god','#111114',{god:'hades',r:2.8,spell:'hades'})]}
];
const BASE={zombie:{hp:40,sp:70,r:14,atk:'melee',hit:6,cd:1},skeleton:{hp:28,sp:95,r:12,atk:'arrow',hit:5,cd:1.6},witch:{hp:50,sp:80,r:15,atk:'fire',hit:8,cd:2},
 wolf:{hp:38,sp:150,r:15,atk:'melee',hit:6,cd:.8},golem:{hp:70,sp:55,r:30,atk:'melee',hit:12,cd:1.4},dragon:{hp:600,sp:60,r:34,atk:'fire',hit:16,cd:2},god:{hp:60,sp:75,r:16,atk:'melee',hit:9,cd:1.1}};
const GODATK={spear:'spear',staff:'fire',sword:'melee',bolt:'bolt',bow:'arrow'};
const SPELLS={
 fire:{name:'Fire Blast',need:8,col:'#ff7a1a',type:'nova',rad:220,dmg:6},
 sandstorm:{name:'Ashfall',need:12,col:'#d9a066',type:'dot',rad:320,dmg:1.2,dur:5},
 quake:{name:'Earthquake',need:14,col:'#8b6b3d',type:'knock',rad:380,dmg:8},
 breath:{name:"Dragon's Breath",need:14,col:'#e63946',type:'nova',rad:420,dmg:10},
 blizzard:{name:'Blizzard',need:14,col:'#bfe6ff',type:'freeze',rad:420,dmg:3,dur:5},
 spikes:{name:'Ice Spikes',need:12,col:'#4aa3ff',type:'freeze',rad:280,dmg:9,dur:2},
 nova:{name:'Frost Nova',need:16,col:'#9fe3ff',type:'nova',rad:450,dmg:14},
 meteor:{name:'Meteor Storm',need:16,col:'#ff5a1a',type:'meteor',rad:500,dmg:9},
 lava:{name:'Lava Flood',need:14,col:'#ff6a00',type:'pool',rad:300,dmg:1.6,dur:6},
 inferno:{name:'Inferno',need:18,col:'#ff3b00',type:'nova',rad:520,dmg:18},
 vines:{name:'Vine Trap',need:12,col:'#6fcf5b',type:'freeze',rad:360,dmg:2,dur:6,vine:1},
 bloom:{name:'Healing Bloom',need:14,col:'#ff8fd0',type:'heal'},
 thorns:{name:'Thorn Storm',need:16,col:'#3fae3a',type:'dot',rad:420,dmg:2.4,dur:5},
 ghosts:{name:'Army of the Dead',need:16,col:'#7dff9a',type:'ghosts',dmg:10},
 souls:{name:'Souls of Tartarus',need:20,col:'#6d2bb3',type:'kill',rad:420,dmg:30},
 hades:{name:'Ring of Hades',need:22,col:'#b14cff',type:'kill',rad:520,dmg:45}
};
const HEROLIST=[
 {id:0,name:'The Knight',from:'Fireball Tower 1'},{id:1,name:'The Frost Mage',from:'Fireball Tower 1'},{id:2,name:'The Flame Warrior',from:'Fireball Tower 1'},
 {id:3,name:'The Forest Ranger',from:'Fireball Tower 1'},{id:4,name:'The Ghost Knight',from:'Fireball Tower 1'},{id:5,name:'The Spartan Hero',from:'Fireball Tower 1'},
 {id:6,name:'Nicolo',from:'Fireball Tower 2 and 3'},{id:7,name:'Amber',from:'Fireball Tower 2 and 3'},{id:8,name:'Gruff the dog',from:'Fireball Tower 2 and 3'}
];
const UPS=[{k:'atk',name:'Fire power',desc:'Fireballs hit 25% harder',cost:40},{k:'hp',name:'Toughness',desc:'+30 max health',cost:40},{k:'rate',name:'Attack speed',desc:'Throw fireballs 15% more often',cost:50},{k:'fbs',name:'Fireball speed',desc:'Fireballs fly 20% faster',cost:45},{k:'spd',name:'Swift boots',desc:'Walk 8% faster',cost:35},{k:'team',name:'Team training',desc:'Your monsters hit 20% harder',cost:60}];

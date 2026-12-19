// ================= FIREBALL TOWER 7: THE GREAT WORLD =================
Object.assign(GAME,{key:'fbt7-save',title:'Fireball Tower 7',sub:'The Great World',heroes:null,next:{name:'Fireball Tower 8',file:'Fireball Tower 8.html',url:'https://claude.ai/artifact/8WBzQ3HY7XS9aaDbVnkFvV'},ws:10000,
 desc:'Every single world from Fireball Tower 4, 5 and 6 plus 3 brand-new lands (the Crystal Wastes, the Mushroom Wilds and the Coral Coast) joined into one giant world with lakes and oceans. Every land has its own tower and Elder. Climb the spiral staircase to 4 sky lands, and from there climb another staircase to the Peak of Atlas, or dive down 6 whirlpools into the Great Ocean. Find 30 bosses hiding deep in their own caves, win the Giant Middle Battle with the other heroes, then walk down into 4 brand-new Underworld worlds: the River Styx, the Fields of Asphodel, Tartarus and the Palace of Hades.'});
const BIO=(W,name,extra)=>Object.assign({name:name||W.name,deco:W.deco,gLow:W.gLow,gHigh:W.gHigh,gAcc:W.gAcc,src:W},extra||{});
(function(){
 const bi=[BIO(W4[0]),BIO(W4[1],'Frosted Lands'),BIO(W4[2]),BIO(W4[3]),BIO(W5[0]),BIO(W5[1]),BIO(W6[1]),BIO(W6[2])];
 const late=[BIO(W4[4]),BIO(W5[2],null,{deco:'beach',gLow:'#c9b48a',gHigh:'#e0d0a0',gAcc:'#5a7a8a'}),BIO(W5[3]),BIO(W5[4]),BIO(W6[0],null,{deco:'beach',gLow:'#d9c08a',gHigh:'#f0dca8',gAcc:'#8a7a5a'}),BIO(W6[3]),BIO(W6[5])];
 // three brand-new lands that only exist in Fireball Tower 7
 const TP=[['Crawler','wolf',{},['legs8','eyesbig','short']],['Slime','witch',{hp:1.2},['b_blob:C']],['Wisp','witch',{sp:1.4,hp:.8},['b_orb:C','halo']],['Serpent','witch',{hp:1.3},['b_snake:C','spikes:A']],
  ['Beetle','golem',{r:.55,hp:1.2,sp:1.4},['shell:A','antennae','legs8','short']],['Bat','dragon',{r:.4,hp:.25,sp:1.5},['ears','fangs']],['Ogre','zombie',{hp:2,r:1.25},['tusks','club:A','wide']],
  ['Knight','skeleton',{atk:'melee',hp:1.4},['helmet:A','shield:A']],['Colossus','golem',{r:.95,hp:2.6},['horns','crystals:A']],['Hound','wolf',{hp:1.3},['mane:A','spikes:A']],
  ['Shaman','zombie',{hp:1.2},['hood:A','staff:A','orbs:A']],['Imp','witch',{r:.7,sp:1.6,hp:.7},['b_imp:C','horns','batwings:A']]];
 const NEWL=[{name:'The Crystal Wastes',deco:'ice',gLow:'#4a3a7a',gHigh:'#8a7ac8',gAcc:'#2a1a5a',pre:['Crystal','Prism','Amethyst','Shard','Gem','Quartz'],pal:['#b14cff','#8a7ac8','#e0c8ff','#6ad1ff']},
  {name:'The Mushroom Wilds',deco:'garden',gLow:'#4a2a5a',gHigh:'#7a4a7a',gAcc:'#2a1a3a',pre:['Spore','Toadstool','Mold','Fungus','Puffball','Truffle'],pal:['#e0303a','#ffb8e0','#7a4a9a','#f2ead3']},
  {name:'The Coral Coast',deco:'beach',gLow:'#d9c08a',gHigh:'#f0dca8',gAcc:'#8a7a5a',pre:['Coral','Tide','Shell','Surf','Reef','Pearl'],pal:['#ff6a8a','#4ad1c8','#ffd23f','#ff9a3a']}];
 NEWL.forEach(L=>{const sp=[];TP.forEach((t,i)=>{const nm=L.pre[i%L.pre.length]+' '+t[0],c=L.pal[i%L.pal.length],a=L.pal[(i+2)%L.pal.length];const o=Object.assign({},t[2]);if(t[1]==='golem')o.acc=a;sp.push(SP(nm,t[1],c,o));LOOKS_X[nm]=t[3].map(f=>f.replace(':C',':'+c).replace(':A',':'+a))});
  bi.push({name:L.name,deco:L.deco,gLow:L.gLow,gHigh:L.gHigh,gAcc:L.gAcc,src:{species:sp}})});
 bi.push(...late);
 const species=[];bi.forEach(b=>{b.sp=[];b.src.species.slice(0,20).forEach(s=>{b.sp.push(species.length);species.push(s)})});
 const field=[];const addF=(spec,b)=>field.push({spec,b});
 [0,1,2,3].forEach(i=>{W4[i].bosses.forEach(s=>addF(s,i));if(i<3)addF(W4[i].final,i)});
 W5[0].bosses.forEach(s=>addF(s,4));W5[1].bosses.forEach(s=>addF(s,5));
 W6[1].bosses.forEach(s=>addF(s,6));W6[2].bosses.forEach(s=>addF(s,7));
 addF(SP('The Crystal Wyrm','dragon','#8a7ac8',{tier:3,r:1.5,hp:.4,hit:.7,spell:'blizzard'}),8);addF(SP('The Mushroom King','golem','#e0303a',{acc:'#ffd23f',r:2.6,spell:'bloom'}),9);addF(SP('The Coral Leviathan','dragon','#ff6a8a',{hydra:1,tier:3,r:1.5,hp:.4,hit:.7,spell:'tidal'}),10);
 const great={name:'The Great World',song:3,sky:3,fog:0xcfe8ff,fogFar:5200,amp:58,water:-60,ocean:1,gLow:'#7aa84a',gHigh:'#a8c870',gAcc:'#5a8a3a',hemi:[0xfff6e0,0x5a7a3a],tower:5,
  wall:'#e6e1d4',wall2:'#cfc8b8',floor:'#a89a80',torch:0xffb84d,deco:'greek',biomes:bi,field,species,
  lands:W5[4].lands,dspec:null,bosses:W5[4].bosses,
  final:SP('Typhon, King of Monsters','dragon','#3a2a4a',{hydra:1,tier:4,r:1.9,hp:.9,hit:.9}),skyIdx:1,nextIdx:4,mult:1,whirls:[{b:12,to:2,k:0},{b:15,to:2,k:1},{b:10,to:2,k:2},{b:3,to:2,k:3},{b:17,to:2,k:4},{b:8,to:2,k:5}]};
 const SKYL=[{name:'The Cloud Kingdom',deco:'sky',gLow:'#e8dce8',gHigh:'#fff6fa',gAcc:'#c8b8d8',pre:['Cloud','Puff','Nimbus','Feather','Breeze','Mist'],pal:['#ffffff','#ffb8e0','#bfe6ff','#ffd23f']},
  {name:'The Storm Peaks',deco:'storm',gLow:'#4a5060',gHigh:'#7a8090',gAcc:'#2a3040',pre:['Thunder','Gale','Bolt','Storm','Squall','Static'],pal:['#ffe14d','#5a6070','#8a8aa8','#3a4a6a']},
  {name:'The Starlight Isles',deco:'sky',gLow:'#2a2a5a',gHigh:'#4a4a8a',gAcc:'#1a1a3a',pre:['Star','Comet','Moon','Nova','Twinkle','Meteor'],pal:['#e8e0ff','#ffd23f','#6ad1ff','#b14cff']}];
 const SB=W6[4],skySp=SB.species.slice(),skyBi=[{name:SB.name,deco:SB.deco,gLow:SB.gLow,gHigh:SB.gHigh,gAcc:SB.gAcc,sp:skySp.map((x,i)=>i)}];
 SKYL.forEach(L=>{const b={name:L.name,deco:L.deco,gLow:L.gLow,gHigh:L.gHigh,gAcc:L.gAcc,sp:[]};TP.forEach((t,i)=>{const nm=L.pre[i%L.pre.length]+' '+t[0],c=L.pal[i%L.pal.length],a=L.pal[(i+2)%L.pal.length];const o=Object.assign({},t[2]);if(t[1]==='golem')o.acc=a;b.sp.push(skySp.length);skySp.push(SP(nm,t[1],c,o));LOOKS_X[nm]=t[3].map(f=>f.replace(':C',':'+c).replace(':A',':'+a))});skyBi.push(b)});
 const sky=Object.assign({},SB,{viaStairs:0,noPortal:1,biomes:skyBi,species:skySp,mult:3,skyIdx:3});
 GODS.prometheus={name:'Prometheus',robe:'#8a3a1a',gear:'hair',wpn:'staff',acc:'#ff6a00',beard:'#5a3a2a'};GODS.ouranos={name:'Ouranos',robe:'#1a2a6a',gear:'crown',wpn:'staff',acc:'#fff36a',beard:'#c8d8ff'};
 const atlasW={name:'The Peak of Atlas',song:3,sky:3,fog:0xdfe8f2,amp:95,gLow:'#6a6a70',gHigh:'#c8c8d0',gAcc:'#4a4a50',hemi:[0xffffff,0x5a5a60],tower:5,atlas:1,
  wall:'#6a6a70',wall2:'#5a5a60',floor:'#4a4a50',torch:0xffd23f,deco:'atlas',noPortal:1,mult:20,species:[],genN:20,
  pre:['Titan','Granite','Summit','Crag','Boulder','Peak'],pal:['#8a8a90','#ffd23f','#5a6a8a','#c8c8d0'],dspec:null,
  lands:[{type:'cave',name:'Granite Cavern',size:320},{type:'temple',name:'Temple of Prometheus',size:400},{type:'temple',name:'The Summit Throne',size:580}],
  bosses:[SP('The Mountain Giant','golem','#7a7a80',{acc:'#ffd23f',r:2.8,spell:'quake'}),SP('Prometheus, the Fire-Bringer','god','#8a3a1a',{god:'prometheus',r:2.8,spell:'inferno'}),SP('Atlas, Holder of the Sky','god','#5a4a3a',{god:'atlas',r:3.4,spell:'atlas'})],
  final:SP('Ouranos, the Living Sky','god','#1a2a6a',{god:'ouranos',r:3.8,hp:2.2})};
 const UW=(o)=>Object.assign({song:4,sky:4,amp:34,tower:4,deco:'dead',torch:0xff6a00,wall:'#3a1e18',wall2:'#2e1612',floor:'#20100c'},o,{sky:2,sunI:.55,fogNear:500,fogFar:3200});
 // ===== the Great Ocean: one big underwater world reached by 8 whirlpools =====
 const OC=[
  {name:'The Sea of Lightning',gLow:'#5a8a8a',gHigh:'#8ab0a0',gAcc:'#3a5a6a',src:W5[2].species.slice(0,12),bosses:W5[2].bosses},
  {name:'The Sea of Oceanus',gLow:'#4a8a9a',gHigh:'#7ab0b8',gAcc:'#2a5a6a',src:W6[0].species.slice(0,12),bosses:W6[0].bosses},
  {name:'The Abyssal Trench',gLow:'#1a2a3a',gHigh:'#2a3a4a',gAcc:'#0a1420',pre:['Abyss','Gloom','Deep','Lantern','Pressure','Void'],pal:['#1a2a4a','#6ad1ff','#b14cff','#2a3a5a'],bosses:[SP('Giant Anglerfish','wolf','#1a2a4a',{tier:4,r:3,spell:'ghosts'}),SP('Abyss Serpent','dragon','#2a1a5a',{tier:4,r:1.5,hp:.4,hit:.7,spell:'venom'}),SP('The Deep One','golem','#0a1a2a',{acc:'#6ad1ff',r:2.8,spell:'souls'})]}];
 const ocSp=[],ocBi=[],ocField=[];
 OC.forEach((o,k)=>{const b={name:o.name,deco:'reef',gLow:o.gLow,gHigh:o.gHigh,gAcc:o.gAcc,sp:[]};
  const list=o.src||TP.map((t,i)=>{const nm=o.pre[i%o.pre.length]+' '+t[0],c=o.pal[i%o.pal.length],a=o.pal[(i+2)%o.pal.length];const op=Object.assign({},t[2]);if(t[1]==='golem')op.acc=a;LOOKS_X[nm]=t[3].map(f=>f.replace(':C',':'+c).replace(':A',':'+a));return SP(nm,t[1],c,op)});
  list.forEach(sp=>{b.sp.push(ocSp.length);ocSp.push(sp)});ocBi.push(b);o.bosses.forEach(bs=>ocField.push({spec:bs,b:k}))});
 const ocean={name:'The Great Ocean',song:5,sky:6,fog:0x1a5a8a,fogNear:150,fogFar:1800,amp:44,gLow:'#5a8a8a',gHigh:'#8ab0a0',gAcc:'#3a5a6a',hemi:[0x6ad1ff,0x0a2a4a],sunI:.45,tower:1,
  wall:'#5a8a9a',wall2:'#4a7a8a',floor:'#3a5a6a',torch:0x6ad1ff,deco:'reef',noPortal:1,mult:5,ws:5000,biomes:ocBi,species:ocSp,field:ocField,
  lands:W6[0].lands,dspec:null,bosses:W6[0].bosses,
  final:SP('The Kraken Emperor','golem','#3a1a5a',{acc:'#ffd23f',r:3.6,hp:2}),
  whirls:[0,1,2,3,4,5].map(k=>({b:k>>1,o:(k%2?.22:-.22),to:0,k}))};
 WORLDS.splice(0,WORLDS.length,great,sky,ocean,atlasW,
  UW({name:'The River Styx',mult:12,fog:0x2a0e08,gLow:'#2a1612',gHigh:'#40221a',gAcc:'#1a0c08',hemi:[0xff9a60,0x1a0604],water:-10,waterCol:0x1f4a3a,
   lands:[{type:'crypt',name:'Ferry Dock',size:300},{type:'crypt',name:'Drowned Crypt',size:380},{type:'temple',name:'Gate of the Dead',size:540}],
   species:W4[4].species.slice(0,20),dspec:null,bosses:W4[4].bosses,final:W4[4].final}),
  UW({name:'The Fields of Asphodel',mult:18,fog:0x301208,gLow:'#3a2218',gHigh:'#5a3424',gAcc:'#24140e',hemi:[0xffb070,0x200a04],
   lands:[{type:'crypt',name:'Grey Barrow',size:300},{type:'crypt',name:'Hall of Echoes',size:380},{type:'temple',name:'Clock of Ages',size:540}],
   species:W6[3].species.slice(0,20),dspec:null,bosses:W6[3].bosses,final:SP('The Grey King','god','#5a5a6a',{god:'shadowtitan',r:3.4,hp:1.8})}),
  UW({name:'Tartarus',mult:26,sky:2,fog:0x2a0a06,gLow:'#2a1410',gHigh:'#40201a',gAcc:'#1a0a08',hemi:[0xff9a70,0x200806],deco:'lava',torch:0xff3b00,tower:2,
   lands:[{type:'volcano',name:'Chains of Tartarus',size:320},{type:'volcano',name:'Pit of Titans',size:400},{type:'volcano',name:'The Deepest Pit',size:560}],
   species:W5[3].species.slice(0,20),dspec:null,
   bosses:[SP('Cerberus','wolf','#1a1020',{tier:4,r:3.2,spell:'inferno'}),SP('Campe, Jailer of Tartarus','dragon','#2a3a2a',{hydra:1,tier:4,r:1.6,hp:.45,hit:.7,spell:'venom'}),SP('Tartarus, the Living Pit','golem','#120a16',{acc:'#ff3b00',r:3.2,spell:'souls'})],
   final:SP('Erebus, Lord of Darkness','god','#050508',{god:'shadowtitan',r:3.4,hp:1.8})}),
  UW({name:'The Palace of Hades',mult:36,fog:0x2a0808,gLow:'#301010',gHigh:'#4a1a16',gAcc:'#1a0606',hemi:[0xff7a50,0x180404],genN:20,
   lands:[{type:'temple',name:'Hall of Thanatos',size:320},{type:'temple',name:'Garden of Sleep',size:400},{type:'temple',name:'Throne of Hades',size:580}],
   species:[],dspec:null,
   bosses:[SP('Thanatos, Spirit of Death','god','#2a2a36',{god:'iapetus',r:2.6,spell:'ghosts'}),SP('Hypnos, God of Sleep','god','#3a3a6a',{god:'oracle',r:2.6,spell:'timestop'}),SP('Hades, King of the Underworld','god','#111114',{god:'hades',r:3.2,spell:'hades'})],
   final:SP('Chaos, the First Darkness','golem','#0a0a12',{acc:'#b14cff',r:3.6,hp:2.2})}));
})();
Object.assign(LOOKS_X,{'The Crystal Wyrm':['crystals:#b14cff','frill:#e0c8ff'],'The Mushroom King':['mushcap:#e0303a','crown:#ffd23f'],'The Coral Leviathan':['crystals:#ff9a3a','spikes:#4ad1c8'],'Typhon, King of Monsters':['spikes:#ff3b00','horns','crystals:#b14cff'],'The Grey King':['crown:#c0c0c0','chains:#888888'],
 'Cerberus':['spikes:#ff3b00','fangs','flame'],'Campe, Jailer of Tartarus':['chains:#777777','spikes:#3a5a3a'],'Tartarus, the Living Pit':['lava','oneeye:#ff3b00','tentacles:#2a0a10'],
 'Erebus, Lord of Darkness':['orbs:#b14cff','halo'],'Chaos, the First Darkness':['crystals:#b14cff','tentacles:#1a0a2a','oneeye:#b14cff']});

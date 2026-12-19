// ================= FIREBALL TOWER 8: THE WEIGHT OF THE SKY =================
// Builds on Fireball Tower 7: every FT7 world stays, plus 2 new Great World lands,
// 5 more field bosses (35 total), a 5th Skyland, and the Atlantis area in the Great Ocean.
// Story: Nicolo is trapped on the Peak of Atlas holding up the sky. Amber and Gruff must free him.
Object.assign(GAME,{key:'fbt8-save',title:'Fireball Tower 8',sub:'The Weight of the Sky',heroes:null,next:null,ws:10000,nicolo:1,
 story:['Nicolo is trapped!','He is stuck on the Peak of Atlas, holding up the whole sky. Cross the Great World and climb through the Skylands to the Peak, and beat Atlas to free him.'],
 desc:'Nicolo is trapped on the Peak of Atlas, holding up the sky! Play as any hero from the Fireball games to rescue him. Every world from Fireball Tower 7 is here, plus 2 brand-new lands in the Great World (the Golden Savanna and the Autumn Woods), 3 more sky lands (the Aurora Heights, the Sunrise Gardens and the Moonlit Spires) and 2 new Great Ocean lands (sunken Atlantis and the Kelp Forest). Hunt 35 bosses hiding in their own caves. Beat at least 10 of them to open the Summit Throne on the Peak of Atlas, then beat Atlas to free Nicolo halfway through. But Kronos drags Nicolo down to Tartarus! Win the Giant Middle Battle to open the Underworld, then beat Kronos in Tartarus to save him and win the game.'});
(function(){
 const great=WORLDS[0],sky=WORLDS[1],ocean=WORLDS[2],atlasW=WORLDS[3];
 const TP=[['Crawler','wolf',{},['legs8','eyesbig','short']],['Slime','witch',{hp:1.2},['b_blob:C']],['Wisp','witch',{sp:1.4,hp:.8},['b_orb:C','halo']],['Serpent','witch',{hp:1.3},['b_snake:C','spikes:A']],
  ['Beetle','golem',{r:.55,hp:1.2,sp:1.4},['shell:A','antennae','legs8','short']],['Bat','dragon',{r:.4,hp:.25,sp:1.5},['ears','fangs']],['Ogre','zombie',{hp:2,r:1.25},['tusks','club:A','wide']],
  ['Knight','skeleton',{atk:'melee',hp:1.4},['helmet:A','shield:A']],['Colossus','golem',{r:.95,hp:2.6},['horns','crystals:A']],['Hound','wolf',{hp:1.3},['mane:A','spikes:A']],
  ['Shaman','zombie',{hp:1.2},['hood:A','staff:A','orbs:A']],['Imp','witch',{r:.7,sp:1.6,hp:.7},['b_imp:C','horns','batwings:A']],
  ['Drake','dragon',{r:.8,hp:.35,hit:.6},['frill:A']],['Golem','golem',{r:.8,hp:2},['crystals:C']],['Ghoul','zombie',{sp:1.3},['claws','hood:A']],['Archer','skeleton',{},['hood:A']],
  ['Stalker','wolf',{sp:1.5,hp:.9},['eyesbig','spikes:C']],['Moth','witch',{sp:1.5,hp:.7},['b_fairy:C','antennae']],['Brute','zombie',{hp:2.2,r:1.3},['wide','horns']],['Wyvern','dragon',{r:.9,hp:.4,hit:.7},['spikes:A']]];
 const mk=(L,n)=>TP.slice(0,n).map((t,i)=>{const nm=L.pre[i%L.pre.length]+' '+t[0],c=L.pal[i%L.pal.length],a=L.pal[(i+2)%L.pal.length];const o=Object.assign({},t[2]);if(t[1]==='golem')o.acc=a;LOOKS_X[nm]=t[3].map(f=>f.replace(':C',':'+c).replace(':A',':'+a));return SP(nm,t[1],c,o)});
 // ---- 2 new lands in the Great World (same world size, more lands) ----
 const NEWL=[{name:'The Golden Savanna',deco:'tomb',gLow:'#b8962a',gHigh:'#e0c060',gAcc:'#8a6a20',pre:['Savanna','Mane','Sunscorch','Pride','Dune','Thorn'],pal:['#e0a030','#8a5a20','#ffd23f','#c86a2a']},
  {name:'The Autumn Woods',deco:'garden',gLow:'#8a4a1a',gHigh:'#c8782a',gAcc:'#5a3010',pre:['Maple','Acorn','Harvest','Ember Leaf','Bramble','Hollow'],pal:['#d2541a','#ffb000','#8a3a1a','#e0c060']}];
 NEWL.forEach(L=>{const b={name:L.name,deco:L.deco,gLow:L.gLow,gHigh:L.gHigh,gAcc:L.gAcc,sp:[]};mk(L,20).forEach(s=>{b.sp.push(great.species.length);great.species.push(s)});great.biomes.push(b)});
 const nb=great.biomes.length;// 20 lands
 const F=(spec,b)=>great.field.push({spec,b});
 F(SP('Ammut, the Savanna Lion','wolf','#c8962a',{tier:4,r:3,spell:'quake'}),nb-2);
 F(SP('The Elder Treant','golem','#6a4a2a',{acc:'#d2541a',r:2.8,spell:'bloom'}),nb-1);
 F(SP('Ladon, the Hundred-Headed Dragon','dragon','#2a6a3a',{hydra:1,tier:4,r:1.6,hp:.45,hit:.7,spell:'venom'}),8);
 F(SP('Talos, the Bronze Giant','golem','#b07a3a',{acc:'#ffd23f',r:3,spell:'inferno'}),13);
 F(SP('The Golden Ram','wolf','#ffd23f',{tier:4,r:2.6,spell:'thorns'}),16);
 great.whirls.push({b:nb-2,to:2,k:6},{b:nb-1,to:2,k:7});
 // ---- a 5th Skyland ----
 const AUR={name:'The Aurora Heights',deco:'sky',gLow:'#2a5a6a',gHigh:'#6ad1c8',gAcc:'#1a3a4a',pre:['Aurora','Glimmer','Halo','Rainbow','Shimmer','Polar'],pal:['#6affc8','#b14cff','#6ad1ff','#ff8ae0']};
 const ab={name:AUR.name,deco:AUR.deco,gLow:AUR.gLow,gHigh:AUR.gHigh,gAcc:AUR.gAcc,sp:[]};mk(AUR,20).forEach(s=>{ab.sp.push(sky.species.length);sky.species.push(s)});sky.biomes.push(ab);
 // ---- 2 more Skylands (7 in all) ----
 [{name:'The Sunrise Gardens',deco:'sky',gLow:'#e8a878',gHigh:'#ffe0b8',gAcc:'#c87848',pre:['Dawn','Sunbeam','Blossom','Golden','Daybreak','Petal'],pal:['#ffb000','#ff8ae0','#ffe14d','#ff6a3a']},
  {name:'The Moonlit Spires',deco:'sky',gLow:'#2a2a4a',gHigh:'#5a5a8a',gAcc:'#1a1a2a',pre:['Moon','Lunar','Night','Silver','Eclipse','Dusk'],pal:['#c8c8ff','#5a5a8a','#e8e8ff','#8a6aff']}].forEach(L=>{
  const b={name:L.name,deco:L.deco,gLow:L.gLow,gHigh:L.gHigh,gAcc:L.gAcc,sp:[]};mk(L,20).forEach(s=>{b.sp.push(sky.species.length);sky.species.push(s)});sky.biomes.push(b)});
 // ---- Atlantis: a 4th area in the Great Ocean ----
 const ATL={name:'Atlantis',gLow:'#3a7a8a',gHigh:'#8ac8c8',gAcc:'#2a5a6a',pre:['Atlantean','Trident','Pearl','Sunken','Tide Guard','Orichalcum'],pal:['#2fb8c8','#ffd23f','#d8e8e8','#1a5a8a']};
 const ob={name:ATL.name,deco:'reef',gLow:ATL.gLow,gHigh:ATL.gHigh,gAcc:ATL.gAcc,sp:[],atlantis:1};mk(ATL,20).forEach(s=>{ob.sp.push(ocean.species.length);ocean.species.push(s)});ocean.biomes.push(ob);
 const ok=ocean.biomes.length-1;
 [SP('The Atlantean King','god','#1a5a8a',{god:'poseidon',r:2.8,spell:'tidal'}),SP('The Orichalcum Guardian','golem','#c8963a',{acc:'#2fb8c8',r:2.8,spell:'quake'}),SP('Charybdis','golem','#0a3a5a',{acc:'#6ad1ff',r:3,spell:'tidal'})].forEach(s=>ocean.field.push({spec:s,b:ok}));
 ocean.whirls.push({b:ok,o:-.22,to:0,k:6},{b:ok,o:.22,to:0,k:7});
 // ---- 10 more monsters in every world ----
 // biome worlds get 10 roaming monsters that wander every land; the other worlds get 10 more of their own
 const ROAM=[[great,{pre:['Wandering','Nomad','Rover','Drifter','Roaming','Wild'],pal:['#c86a2a','#5a8a3a','#8a5aa8','#e0c060']}],
  [sky,{pre:['Windborne','Soaring','Gust','Skyroamer','Glider','Updraft'],pal:['#ffffff','#6ad1ff','#ffb8e0','#ffd23f']}],
  [ocean,{pre:['Drifting','Current','Wavering','Riptide','Ebb','Seafarer'],pal:['#2fb8c8','#1a5a8a','#ff6a8a','#e0c8ff']}]];
 ROAM.forEach(([W,L])=>{W.roam=[];TP.slice(10,20).forEach((t,i)=>{const nm=L.pre[i%L.pre.length]+' '+t[0],c=L.pal[i%L.pal.length],a=L.pal[(i+2)%L.pal.length];const o=Object.assign({},t[2]);if(t[1]==='golem')o.acc=a;LOOKS_X[nm]=t[3].map(f=>f.replace(':C',':'+c).replace(':A',':'+a));W.roam.push(W.species.length);W.species.push(SP(nm,t[1],c,o))})});
 WORLDS.forEach(W=>{if(!W.biomes)W.genN=(W.genN||10)+10});
 // ---- a 5th Great Ocean area ----
 const KF={name:'The Kelp Forest',gLow:'#2a5a3a',gHigh:'#4a8a5a',gAcc:'#1a3a2a',pre:['Kelp','Seaweed','Frond','Sea Grass','Tangle','Algae'],pal:['#3fae5a','#8ad16a','#1a5a3a','#ffd23f']};
 const kb={name:KF.name,deco:'reef',gLow:KF.gLow,gHigh:KF.gHigh,gAcc:KF.gAcc,sp:[]};mk(KF,20).forEach(s=>{kb.sp.push(ocean.species.length);ocean.species.push(s)});ocean.biomes.push(kb);
 const kk=ocean.biomes.length-1;
 [SP('The Kelp Colossus','golem','#2a5a3a',{acc:'#8ad16a',r:2.8,spell:'vines'}),SP('Scylla','dragon','#3a6a5a',{hydra:1,tier:4,r:1.6,hp:.45,hit:.7,spell:'venom'}),SP('The Great Sea Turtle','golem','#5a8a3a',{acc:'#c8963a',r:3,spell:'tidal'})].forEach(s=>ocean.field.push({spec:s,b:kk}));
 great.whirls.push({b:5,to:2,k:8},{b:14,to:2,k:9});ocean.whirls.push({b:kk,o:-.22,to:0,k:8},{b:kk,o:.22,to:0,k:9});
 // ---- the Peak of Atlas: Nicolo holds the sky ----
 atlasW.nicolo=1;
 const tart=WORLDS.find(W=>W.name==='Tartarus');tart.tartarus=1;tart.final=SP('Kronos, Titan of Tartarus','god','#1a1208',{god:'kronos',r:3.6,hp:2.2});
 GODS.atlas=Object.assign({},GODS.atlas,{robe:'#6a6a72',gear:'crown',acc:'#ffd23f',beard:'#8a8a94',wpn:'staff'});// our own giant stone Titan with a stormy grey beard
 GODS.nicolo={name:'Nicolo',robe:'#c0392b',gear:'hair',wpn:'staff',acc:'#ff8a1a',beard:null};
})();
Object.assign(LOOKS_X,{'Ammut, the Savanna Lion':['mane:#e0a030','fangs'],'The Elder Treant':['antlers:#5a3a1c','mushcap:#d2541a'],'Ladon, the Hundred-Headed Dragon':['spikes:#ffd23f'],
 'Talos, the Bronze Giant':['helmet:#b07a3a','crystals:#ffd23f'],'The Golden Ram':['horns','mane:#ffd23f'],'The Kelp Colossus':['tentacles:#3fae5a','mushcap:#8ad16a'],'The Great Sea Turtle':['shell:#5a8a3a'],'The Orichalcum Guardian':['crystals:#2fb8c8','helmet:#c8963a'],'Charybdis':['tentacles:#0a3a5a','oneeye:#6ad1ff']});

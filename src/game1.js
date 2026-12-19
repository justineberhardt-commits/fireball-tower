// ================= STATE =================
const SAVEKEY=GAME.key;
for(const W of WORLDS)for(const sp of W.species)if(sp.kind==='dragon'&&!sp._big&&(sp.r||1)<.7){sp.r=(sp.r||1)*1.5;sp._big=1}
// ===== 10 extra monsters in every world =====
const GEN_LOOKS={};(function(){
 const TH={tomb:['Dune','Tomb','Scorch','Sandstorm','Sun-baked','Oasis','Mirage','Sphinx','Scarab','Pharaoh'],ice:['Frost','Snow','Glacier','Rime','Blizzard','Icicle','Polar','Hail','Tundra','Avalanche'],
  lava:['Magma','Ember','Cinder','Blaze','Ash','Smolder','Molten','Pyre','Flare','Brimstone'],garden:['Moss','Thorn','Bloom','Fern','Bramble','Petal','Root','Clover','Willow','Ivy'],
  dead:['Grave','Bone','Gloom','Crypt','Phantom','Dread','Hollow','Wither','Shade','Doom'],greek:['Marble','Olive','Bronze','Laurel','Hero','Temple','Spartan','Oracle','Titanic','Agora'],
  storm:['Thunder','Gale','Static','Volt','Tempest','Squall','Cyclone','Spark','Rumble','Nimbus'],reef:['Coral','Tide','Pearl','Kelp','Abyss','Barnacle','Lagoon','Riptide','Brine','Shell'],
  sky:['Cloud','Golden','Halo','Radiant','Celestial','Sunlit','Heavenly','Starry','Divine','Aurora']};
 const PAL={tomb:['#c9a46a','#8a5a2a','#e0c08a','#d96a3a','#6b4423'],ice:['#9fd8ff','#e8f6ff','#4aa3ff','#bfe6ff','#7ec8e3'],lava:['#ff6a00','#3a1a12','#ffb000','#7a2a10','#ff3b00'],
  garden:['#3f8f3a','#9be04a','#ff9ad5','#6b5a3a','#4caf50'],dead:['#5a4a6a','#d8d4c8','#2a1a3a','#7dff9a','#3a3a4a'],greek:['#f2efe6','#c98a3a','#7aa84a','#3f6fd8','#9b1c1c'],
  storm:['#3a4a6a','#ffe14d','#8a8aa8','#5a6070','#c8d8ff'],reef:['#ff6a8a','#4ad1c8','#2a8f7a','#b14cff','#ffd23f'],sky:['#ffd23f','#ffffff','#fff6c9','#ffb8e0','#6ad1ff']};
 const TPL=[['Crawler','wolf',{},['legs8','eyesbig','short']],['Slime','witch',{hp:1.2},['b_blob:C']],['Wisp','witch',{sp:1.4,hp:.8},['b_orb:C','halo']],['Serpent','witch',{hp:1.3},['b_snake:C','spikes:A']],
  ['Beetle','golem',{r:.55,hp:1.2,sp:1.4},['shell:A','antennae','legs8','short']],['Bat','dragon',{r:.4,hp:.25,sp:1.5},['ears','fangs']],['Ogre','zombie',{hp:2,r:1.25},['tusks','club:A','wide']],
  ['Knight','skeleton',{atk:'melee',hp:1.4},['helmet:A','shield:A']],['Colossus','golem',{r:.95,hp:2.6},['horns','crystals:A']],['Hound','wolf',{hp:1.3},['mane:A','spikes:A']],
  ['Shaman','zombie',{hp:1.2},['hood:A','staff:A','orbs:A']],['Spirit','witch',{sp:1.3},['b_ghost:C','chains:A']],['Raptor','dragon',{r:.5,hp:.3},['beak','frill:A']],
  ['Mimic','golem',{r:.6,hp:1.8},['eyesbig','fangs','short','wide']],['Cloud','witch',{sp:1.3},['b_cloud:C']],['Imp','witch',{r:.7,sp:1.6,hp:.7},['b_imp:C','horns','batwings:A']],
  ['Toad','wolf',{hp:1.4},['eyesbig','short','wide']],['Totem','golem',{r:.8,hp:2.2},['oneeye:A','tall']],['Moth','dragon',{r:.4,hp:.25,sp:1.4},['antennae','eyesbig']],['Stalker','wolf',{tier:2},['skinny','fangs']]];
 const used=new Set();WORLDS.forEach(W=>W.species.concat(W.bosses,W.final?[W.final]:[]).forEach(s=>used.add(s.name)));
 WORLDS.forEach((W,wi)=>{if(W.biomes)return;const want=W.genN||10;const th=W.pre||TH[W.deco]||TH.dead,pal=W.pal||PAL[W.deco]||PAL.dead,tier=W.deco==='dead'||/Kronos/.test(W.name)?4:0,added=[];let k=0;
  for(let t=0;t<TPL.length*th.length&&added.length<want;t++){const tp=TPL[(t*7+wi*3)%TPL.length];const name=th[(k+Math.floor(t/TPL.length))%th.length]+' '+tp[0];if(used.has(name)){continue}k++;used.add(name);
   const c=pal[added.length%pal.length],a=pal[(added.length+2)%pal.length];const o=Object.assign({},tp[2]);if(tier)o.tier=4;if(tp[1]==='golem')o.acc=a;
   W.species.push(SP(name,tp[1],c,o));GEN_LOOKS[name]=tp[3].map(f=>f.replace(':C',':'+c).replace(':A',':'+a));added.push(W.species.length-1)}
  if(W.spawn){added.forEach((ix,j)=>{if(j<7)W.spawn.push(ix);else if(W.surf)W.surf.spawn.push(ix)})}});
})();

const MULT=[1,2.4,5,10,18,28,40,55];WORLDS.forEach((W,i)=>{if(W.mult)MULT[i]=W.mult});
const RARN=['Common','Uncommon','Rare','Epic','Legendary'],RARC=['#c8c8c8','#5fd35f','#4aa8ff','#c77dff','#ffb000'],RARW=[1,.55,.3,.15,.06],RARM=[1,1.15,1.35,1.6,2];
WORLDS.forEach(W=>{W.bosses.concat(W.final?[W.final]:[],(W.field||[]).map(f=>f.spec)).forEach(s=>{if(s)s._rar=4});
 W.species.forEach((s,i)=>{if(s._rar!=null)return;let r=[0,0,0,0,1,1,1,2,2,3][i%10];if(s.kind==='dragon'||s.kind==='god')r=Math.min(4,r+1);if(i%30===29)r=4;s._rar=r})});
function rar(s){return s&&s._rar!=null?s._rar:0}
function rarTag(s){const r=rar(s);return '<span style="color:'+RARC[r]+';font-weight:bold">'+RARN[r]+'</span>'}
function fresh(){return{hero:0,world:0,maxWorld:0,lvl:1,xp:0,coins:0,pots:2,up:{atk:0,hp:0,rate:0,fbs:0,spd:0,team:0},boss:{},chests:{},roster:[],party:[],quest:{},qc:{},spells:['fire'],fin:{},fld:{},roots:{},spawn:null,seen:{},scouted:{},pos:null,started:false}}
let P=fresh();
try{const o=JSON.parse(localStorage.getItem(SAVEKEY)||'null');if(o)P=Object.assign(fresh(),o,{up:Object.assign(fresh().up,o.up||{})})}catch(e){}
P.fin=P.fin||{};P.fld=P.fld||{};
function save(){try{const o=Object.assign({},P);if(RT.player){if(RT.dun){const L=RT.dun.land||LANDS[RT.dun.i];o.pos=L?[L.door[0],L.door[1]+40]:null}else o.pos=[RT.player.x,RT.player.z]}localStorage.setItem(SAVEKEY,JSON.stringify(o))}catch(e){}}
const S={running:false,paused:false,world:0};
const RT={t:0,dun:null,mons:[],allies:[],fproj:[],eproj:[],fx:[],chests:[],charge:{},keys:{},cy:0,cp:.5,camD:330,shake:0,banner:0,lastHud:0,lastMini:0,atkT:0,scoutT:0,menu:false,dlg:false};
const mulberry=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const pdmg=()=>14*Math.pow(1.12,P.lvl-1)*(1+.25*P.up.atk);
const pmax=()=>100+18*(P.lvl-1)+30*P.up.hp;
const need=()=>Math.round(40*Math.pow(1.35,P.lvl-1));
// ================= THREE SETUP =================
const T=THREE,canvas=$('c');
const ren=new T.WebGLRenderer({canvas,antialias:true});
ren.setPixelRatio(Math.min(2,window.devicePixelRatio||1));ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.25;ren.physicallyCorrectLights=false;
const scene=new T.Scene();
const cam=new T.PerspectiveCamera(55,1,2,9000);
function resize(){const w=innerWidth,h=innerHeight;ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
addEventListener('resize',resize);resize();
const hemi=new T.HemisphereLight(0xffffff,0x5a4a3a,.9);scene.add(hemi);
const sun=new T.DirectionalLight(0xfff1dc,1.0);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);Object.assign(sun.shadow.camera,{left:-700,right:700,top:700,bottom:-700,near:10,far:3000});sun.shadow.bias=-.0006;sun.shadow.camera.updateProjectionMatrix();scene.add(sun);scene.add(sun.target);
const plight=new T.PointLight(0xffb060,0,520,1.4);scene.add(plight);

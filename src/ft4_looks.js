// ================= MONSTER LOOKS (every monster looks different) =================
const ANCH={
 zombie:{H:[0,1.78,0,.45],F:[1.84,.46],C:[1.05,.58],B:[1.1,-.48],top:2.25,hand:[.66,.85,.25],base:.55,up:1},
 skeleton:{H:[0,1.8,0,.42],F:[1.8,.42],C:[1.05,.45],B:[1.15,-.36],top:2.25,hand:[.58,.9,.25],base:.5,up:1},
 witch:{H:[0,1.72,0,.36],F:[1.76,.34],C:[.95,.6],B:[1.2,-.42],top:2.1,hand:[.62,1.0,.3],base:.75,up:1},
 wolf:{H:[0,1.12,.85,.36],F:[1.16,1.06],C:[.95,.45],B:[1.32,-.15],top:1.38,hand:null,base:.6,up:0,tail:-.95},
 golem:{H:[0,2.2,.3,.6],F:[1.4,1.0],C:[1.0,.95],B:[1.3,-.82],top:2.6,hand:[1.15,.9,.3],base:1,up:1},
 dragon:{H:[0,2.05,1.35,.42],F:[2.12,1.56],C:[1.2,.75],B:[1.62,-.3],top:1.7,hand:null,base:.8,up:0,tail:-1.6},
 god:{H:[0,1.85,0,.4],F:[1.83,.32],C:[1.1,.5],B:[1.2,-.4],top:2.3,hand:[.6,.9,.3],base:.6,up:1}};
const LOOKS={
 // ---- Ashen Dunes ----
 'Desert Zombie':['turban:#f2ead3','scarf:#c0392b'],
 'Mummy':['bandage','oneeye:#7dff6a','skinny'],
 'Skeleton Archer':['bandana:#c0392b','quiver'],
 'Bone Warrior':['helmet:#c9a227','shield:#8a5a2b','wide'],
 'Jackal':['ears','collar:#ffd23f','skinny'],
 'Desert Wolf':['mane:#5a3a1a','spikes:#d9c9a3','wide'],
 'Sand Witch':['-hat','turban:#e0c08a','orbs:#ffb000'],
 'Snake Sorceress':['b_snake:#3f8f5a','cobrahood:#2f6a4a'],
 'Giant Scarab':['shell:#1f5a6a','antennae','legs8','short'],
 'Sand Golem':['crystals:#ffb000','spikes:#c9a46a'],
 'Desert Minotaur':['club:#6b4423','mane:#3a2010'],
 'Dust Devil':['b_cloud:#e0c08a','swirl:#c9a46a'],
 'Desert Drake':['frill:#c0392b'],
 'Sphinx Cat':['nemes:#1f5a9a','collar:#ffd23f'],
 'Mutant Dragon':['spikes:#ffd23f','crystals:#ff3b3b'],
 'Great Sand Golem':['crown:#ffd23f','crystals:#ffb000','tall'],
 'Giant Mummy':['bandage','nemes:#1f5a9a'],
 'Scorpion':['pincers','stinger','legs8','short','wide'],
 'Cobra Priest':['b_snake:#2f6a4a','cobrahood:#ffd23f','crown:#ffd23f'],
 'Cactus Golem':['cactus','flowers:#ff4a8a','skinny'],
 'Tomb Bat':['ears','fangs'],
 'Pharaoh Ghost':['b_ghost:#ffe88a','nemes:#1f5a9a'],
 // ---- Frosted Mansion ----
 'Frost Zombie':['icicles','scarf:#4aa3ff'],
 'Ice Skeleton':['icespikes','club:#9fd8ff'],
 'Frost Archer':['earmuffs:#ff6a9a','scarf:#4aa3ff','quiver'],
 'Ice Witch':['-hat','icespikes','staff:#bfe6ff','cape:#2a5a8a'],
 'Snow Wolf':['mane:#ffffff','scarf:#c0392b'],
 'Yeti':['horns','mane:#ffffff','tall'],
 'Ice Golem':['crystals:#9fd8ff','icespikes'],
 'Frost Minotaur':['icicles','shield:#4aa3ff'],
 'Snow Wraith':['b_ghost:#f2f8ff','chains:#9fd8ff','orbs:#bfe6ff'],
 'Frost Drake':['icespikes','icicles'],
 'Frost Hound':['crystals:#bfe6ff','collar:#4aa3ff','skinny'],
 'Snow Imp':['b_imp:#bfe6ff','bugwings','antennae'],
 'Ice Minion':['oneeye:#4aa3ff','antennae','short'],
 'Yeti King':['crown:#9fd8ff','mane:#ffffff','horns'],
 'Mutant Frost Monster':['icespikes','crystals:#4aa3ff','tentacles:#cfeaff'],
 'Penguin Knight':['beak','helmet:#9fd8ff','short','wide'],
 'Living Snowman':['tophat','carrot','scarf:#c0392b'],
 'Ice Spider':['legs8','crystals:#bfe6ff','short'],
 'Snow Owl':['beak','eyesbig','ears'],
 'Crystal Golem':['crystals:#b14cff','icespikes','tall'],
 // ---- Fire ----
 'Lava Zombie':['lava','flame'],
 'Fire Skeleton':['flame','shield:#3a1a12'],
 'Flame Archer':['hood:#7a1a0a','quiver','lava'],
 'Lava Witch':['-hat','flame','cape:#3a1a12','orbs:#ff6a00'],
 'Lava Hound':['lava','spikes:#ff6a00'],
 'Magma Golem':['lava','horns'],
 'Obsidian Golem':['crystals:#b14cff','oneeye:#b14cff'],
 'Fire Minotaur':['flame','club:#3a1a12'],
 'Ember Imp':['b_imp:#ff3b3b','horns','batwings:#3a1a12','tail:#ff3b3b'],
 'Ash Wraith':['b_cloud:#4a4a4a','lava'],
 'Inferno Drake':['flame','lava'],
 'Magma King':['crown:#ffb000','lava','cape:#8a1a0a'],
 'Fire Wolf':['flame','mane:#ff3b00'],
 'Cinder Zombie':['skullhead','lava'],
 'Mutant Lava Monster':['tentacles:#ff4a00','lava','horns'],
 'Salamander':['flame','stripes:#3a1a12','short','wide'],
 'Ember Bat':['ears','lava'],
 'Flame Spirit':['b_orb:#ff6a00','flame','orbs:#ffd23f'],
 'Volcano Ogre':['tusks','club:#3a1a12','wide'],
 'Lava Slug':['antennae','lava','short','wide'],
 // ---- Earth ----
 'Moss Zombie':['leaves','vines'],
 'Vine Skeleton':['vines','club:#4a3018'],
 'Thorn Archer':['hood:#3f7a3a','quiver','spikes:#9be04a'],
 'Swamp Witch':['-hat','mushcap:#7a4a9a','staff:#4a3018'],
 'Thorn Beast':['spikes:#9be04a','tusks'],
 'Mud Golem':['oneeye:#9be04a','leaves','short','wide'],
 'Treant':['antlers','leaves','tall'],
 'Boar Minotaur':['tusks','mane:#3a2010'],
 'Bee Witch':['b_bee','bugwings','antennae'],
 'Mushroom Imp':['b_mushroom:#e0303a'],
 'Garden Drake':['frill:#ff9ad5','leaves'],
 'Stone Golem':['crystals:#9be04a','shield:#6a6a6a'],
 'Vine Wolf':['vines','antlers'],
 'Pixie':['b_fairy:#ff9ad5','fairywings','halo'],
 'Giant Treant':['antlers','leaves','crown:#3fcf5b'],
 'Swamp Hag':['b_blob:#2f5a2a','tentacles:#2f5a2a','mushcap:#4a3a1a'],
 'Earth Dragon':['crystals:#9be04a','spikes:#6a4a2a','leaves'],
 'Giant Frog':['eyesbig','short','wide'],
 'Beetle Knight':['shell:#2a4a8a','antennae','shield:#6a4a2a'],
 'Flower Trap':['b_flower','petals:#ff4a8a'],
 'Owlbear':['beak','ears','eyesbig'],
 'Rock Turtle':['shell:#5a6a4a','short','wide'],
 'Pharaoh King':['nemes:#1f5a9a','staff:#ffd23f','cape:#1f5a9a'],
 'Frost Titan':['icespikes','crown:#9fd8ff','icicles'],
 'Inferno Titan':['flame','lava','horns'],
 'Gaia Beast':['antlers','leaves','vines'],
 'Shadow of Hades':['orbs:#b14cff','chains:#7dff9a'],
 // ---- Land of the Dead ----
 'Ghoul':['fangs','chains:#555555','skinny'],
 'Skeleton Knight':['helmet:#8a8a9a','shield:#3a3a4a'],
 'Bone Archer':['hood:#20202a','quiver','oneeye:#7dff9a'],
 'Necromancer':['-hat','hood:#3d2b5a','staff:#d8d4c8','orbs:#7dff9a'],
 'Hellhound':['horns','chains:#555555','lava'],
 'Bone Golem':['skullhead','spikes:#d8d4c8'],
 'Ghost':['b_ghost:#f4fbff'],
 'Grave Minotaur':['skullhead','club:#4a4458'],
 'Wraith':['b_cloud:#20202a','chains:#777777','orbs:#7dff9a'],
 'Banshee':['b_ghost:#b8a8ff','longhair:#e8e0ff'],
 'Bone Drake':['spikes:#d8d4c8','chains:#555555'],
 'Zombie Knight':['helmet:#5a5a5a','club:#444444','wide'],
 'Shadow Wolf':['orbs:#b14cff','spikes:#2a1a3a'],
 'Grim Reaper':['b_reaper:#111114','skullhead','hood:#111114','scythe'],
 'Bone Dragon':['spikes:#d8d4c8','crown:#7dff9a','chains:#555555'],
 'Pumpkin Head':['pumpkinhead','scythe'],
 'Vampire':['b_bird:#2a0a1a','batwings:#2a0a1a','ears'],
 'Skull Spider':['legs8','mask','short'],
 'Phantom Knight':['helmet:#4a6a9a','swirl:#8ab8ff'],
 'Giant Bat':['ears','fangs','chains:#555555']};
function decorate(G,e){
 const look=LOOKS[e.name];if(!look)return;const U=G.userData,A=ANCH[e.kind]||ANCH.zombie;
 const M=(c,o={})=>{const m=new T.MeshStandardMaterial({color:c,roughness:o.r??.6,metalness:o.m??0,emissive:o.e!=null?o.e:0x000000,emissiveIntensity:o.ei??1,transparent:!!o.op,opacity:o.op||1,side:o.ds?T.DoubleSide:T.FrontSide});m.userData.e0=m.emissive.clone();m.userData.ei0=m.emissiveIntensity;(U.mats||(U.mats=[])).push(m);return m};
 const add=(g,m,sx,sy,sz,x,y,z,p)=>{const o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);(p||G).add(o);return o};
 const GL=c=>M(c,{e:c,ei:1.4});
 let [hx,hy,hz,hr]=A.H;const [fy,fz]=A.F,[cy,cw]=A.C,[by,bz]=A.B;let top=A.top;
 if(e.kind==='golem'){const bx=new T.Box3().setFromObject(G);top=bx.max.y;hy=top-hr*.9}
 let sx=1,sy=1,sz=1;const col=e.col;
 for(const f of look){const [k,c]=f.split(':');
  if(k[0]==='-'){const p=k.slice(1);const L=p==='hat'?U.hat:p==='broom'?(U.broom?[U.broom]:null):p==='nose'?(U.nose?[U.nose]:null):null;if(L)L.forEach(o=>o.visible=false);continue}
  if(k.startsWith('b_')){G.children.forEach(o=>o.visible=false);const bc=c?+('0x'+c.slice(1)):0x888888,bm=M(bc),bt=k.slice(2);
   const EY=(x,y,z,s,col)=>{add(SPH(),M(0xffffff,{r:.3}),s,s,s*.7,x,y,z);add(SPH(),col?GL(col):M(0x111111),s*.55,s*.55,s*.4,x,y,z+s*.45)};
   if(bt==='cloud'){const cm=M(bc,{op:.85,r:.95});for(let i=0;i<10;i++){const a=i*2.4,rr=.3+(i%3)*.12;add(SPH(),cm,rr,rr*.85,rr,Math.cos(a)*.45,1.15+Math.sin(i*1.3)*.3,Math.sin(a)*.4)}for(let i=0;i<4;i++){const t=add(TOR(),M(bc,{op:.6}),.5-i*.1,.5-i*.1,.3,0,.55-i*.14,0);t.rotation.x=Math.PI/2}for(const sd of[-1,1])EY(sd*.22,1.3,.55,.17)}
   if(bt==='blob'){add(SPH(),M(bc,{r:.3,op:.9}),.8,.62,.8,0,.62,0);add(SPH(),M(bc,{r:.3,op:.9}),.5,.45,.5,0,1.15,0);for(const sd of[-1,1])EY(sd*.22,1.2,.42,.15)}
   if(bt==='orb'){add(SPH(),GL(bc),.45,.45,.45,0,1.3,0);const t=add(TOR(),GL(0xffffff),.65,.65,.5,0,1.3,0);t.rotation.x=1.2;for(const sd of[-1,1])EY(sd*.16,1.38,.38,.12)}
   if(bt==='snake'){for(let i=0;i<4;i++){const t=add(TOR(),bm,.55-i*.08,.55-i*.08,1.6,0,.15+i*.17,0);t.rotation.x=Math.PI/2}const nk=add(CAP(3),bm,.17,.17,.17,0,1.15,.1);nk.rotation.x=.15;add(SPH(),bm,.32,.27,.38,0,1.72,.15);add(SPH(),M(0xf2e6a0),.2,.5,.1,0,1.0,.22);for(const sd of[-1,1])EY(sd*.14,1.8,.42,.09,0xffd23f);add(BOX(),M(0xff3b3b),.04,.02,.2,0,1.62,.58)}
   if(bt==='imp'){add(SPH(),bm,.38,.42,.34,0,1.05,0);add(SPH(),bm,.32,.3,.3,0,1.55,.02);for(const sd of[-1,1]){add(CAP(2),bm,.1,.1,.1,sd*.18,.45,0);const ar=add(CAP(2),bm,.08,.08,.08,sd*.42,1.1,.1);ar.rotation.z=sd*.8;EY(sd*.12,1.6,.26,.09,0xffd23f)}add(BOX(),M(0x111111),.14,.03,.03,0,1.45,.3)}
   if(bt==='bee'){add(SPH(),M(0xffd23f),.42,.38,.55,0,1.2,-.1);for(let i=0;i<3;i++){const t=add(TOR(),M(0x111111),.4-i*.03,.36-i*.03,.5,0,1.2,-.25+i*.22);t.scale.z=.6}add(SPH(),M(0x222222),.28,.28,.28,0,1.32,.45);const st=add(CONE(),M(0x111111),.08,.3,.08,0,1.15,-.72);st.rotation.x=-Math.PI/2;for(const sd of[-1,1]){EY(sd*.12,1.38,.66,.08);const lg=add(CAP(3),M(0x111111),.03,.03,.03,sd*.2,.8,0);lg.rotation.z=sd*.5}}
   if(bt==='mushroom'){add(CYL(),M(0xf2ead3),.3,.8,.3,0,.45,0);add(SPH(),bm,.75,.45,.75,0,1.0,0);for(let i=0;i<7;i++){const a=i/7*6.283;add(SPH(),M(0xffffff),.12,.07,.12,Math.cos(a)*.5,1.28,Math.sin(a)*.5)}for(const sd of[-1,1])EY(sd*.13,.62,.28,.09)}
   if(bt==='fairy'){add(CAP(2),bm,.12,.12,.12,0,1.15,0);add(SPH(),M(0xffe0c8),.16,.16,.16,0,1.5,0);add(SPH(),M(bc),.19,.12,.19,0,1.6,-.02);for(const sd of[-1,1])EY(sd*.06,1.52,.13,.04);add(SPH(),GL(0xffe88a),.08,.08,.08,.35,1.3,.2)}
   if(bt==='flower'){add(CYL(),M(0x3f8f3a),.08,1.3,.08,0,.65,0);for(const sd of[-1,1]){const lf=add(SPH(),M(0x4fae5a),.35,.08,.15,sd*.3,.6,0);lf.rotation.z=sd*.4}add(SPH(),M(0x3f8f3a),.36,.36,.3,0,1.6,0);add(SPH(),M(0x8a1a2a),.22,.12,.1,0,1.52,.26);for(let i=-2;i<=2;i++)add(CONE(),M(0xffffff),.03,.08,.03,i*.07,1.6,.3).rotation.x=Math.PI;for(const sd of[-1,1])EY(sd*.13,1.75,.24,.08)}
   if(bt==='octo'){add(SPH(),bm,.6,.7,.6,0,1.25,0);for(let i=0;i<8;i++){const a=i/8*6.283;const tn=add(CAP(4),bm,.1,.1,.1,Math.cos(a)*.45,.45,Math.sin(a)*.45);tn.rotation.z=Math.cos(a)*.9;tn.rotation.x=-Math.sin(a)*.9}for(const sd of[-1,1])EY(sd*.22,1.15,.5,.16)}
   if(bt==='jelly'){const jm=M(bc,{op:.6,e:bc,ei:.5});add(SPH(),jm,.6,.45,.6,0,1.4,0);for(let i=0;i<8;i++){const a=i/8*6.283,tn=add(CONE(),jm,.05,1.0,.05,Math.cos(a)*.4,.75,Math.sin(a)*.4);tn.rotation.x=Math.PI}for(const sd of[-1,1])EY(sd*.18,1.45,.5,.1)}
   if(bt==='ghost'){const gm=M(bc,{op:.85,e:bc,ei:.2});add(SPH(),gm,.5,.5,.5,0,1.6,0);const rb=add(CONE(),gm,.62,1.4,.62,0,.85,0);rb.rotation.x=Math.PI;for(const sd of[-1,1])add(SPH(),M(0x111111),.1,.15,.05,sd*.17,1.65,.47);add(SPH(),M(0x111111),.09,.13,.05,0,1.42,.46)}
   if(bt==='bird'){add(SPH(),bm,.42,.45,.55,0,1.15,0);add(SPH(),bm,.28,.28,.28,0,1.6,.3);const bk=add(CONE(),M(0xffb000),.08,.25,.08,0,1.56,.62);bk.rotation.x=Math.PI/2;for(const sd of[-1,1]){EY(sd*.12,1.66,.5,.07,0xffd23f);const lg=add(CYL(),M(0xffb000),.03,.6,.03,sd*.15,.45,0)}for(let i=0;i<3;i++){const f=add(BOX(),bm,.08,.04,.5,(i-1)*.12,1.1,-.65);f.rotation.x=.4}}
   if(bt==='reaper'){const rm=M(bc,{r:.9});const rb=add(CONE(),rm,.65,1.6,.65,0,.85,0);rb.rotation.x=Math.PI;add(SPH(),rm,.45,.45,.45,0,1.68,-.05)}
   continue}
  if(k==='tall'){sy*=1.22;sx*=.92;sz*=.92;continue}if(k==='short'){sy*=.78;sx*=1.08;sz*=1.08;continue}
  if(k==='wide'){sx*=1.28;sz*=1.12;continue}if(k==='skinny'){sx*=.78;sz*=.85;continue}
  const m=c?M(c):null;
  switch(k){
  case 'turban':add(SPH(),m,hr*1.12,hr*.7,hr*1.12,hx,hy+hr*.55,hz);add(SPH(),GL(0xc0392b),hr*.15,hr*.15,hr*.1,hx,hy+hr*.6,hz+hr*1.05);break;
  case 'bandana':add(SPH(),m,hr*1.06,hr*.55,hr*1.06,hx,hy+hr*.5,hz);add(CONE(),m,hr*.25,hr*.6,hr*.15,hx,hy+hr*.3,hz-hr*1.1).rotation.x=-1.2;break;
  case 'scarf':{const t=add(TOR(),m,cw*.6,cw*.6,cw*1.4,0,e.kind==='wolf'?fy-.25:hy-hr*.95,e.kind==='wolf'?hz-.2:hz);t.rotation.x=Math.PI/2;add(BOX(),m,.14,.5,.06,.2,(e.kind==='wolf'?fy-.25:hy-hr*.95)-.3,(e.kind==='wolf'?hz-.2:hz)+cw*.55);break}
  case 'collar':{const t=add(TOR(),m,hr*1.05,hr*1.05,hr*2,hx,hy-hr*.75,hz-hr*.4);t.rotation.x=Math.PI/2+(A.up?0:.6);add(SPH(),GL(0xffd23f),.08,.08,.08,hx,hy-hr*.95,hz+hr*.6);break}
  case 'bandage':{const bm=M(0xf2ead3,{r:.95});for(let i=0;i<5;i++){const t=add(TOR(),bm,cw*(.95-i*.05),cw*(.95-i*.05),cw*2.5,0,.45+i*.32,0);t.rotation.set(Math.PI/2+(i%2?.18:-.18),0,0)}const t2=add(TOR(),bm,hr*1.02,hr*1.02,hr*2.5,hx,hy+hr*.2,hz);t2.rotation.x=Math.PI/2+.25;break}
  case 'oneeye':add(SPH(),M(0xffffff,{r:.3}),hr*.42,hr*.42,hr*.25,hx,fy+.05,fz+.06);add(SPH(),GL(c?+('0x'+c.slice(1)):0xff2a2a),hr*.22,hr*.22,hr*.12,hx,fy+.05,fz+.16);break;
  case 'eyesbig':for(const s of[-1,1]){add(SPH(),M(0xffffff,{r:.3}),hr*.38,hr*.38,hr*.3,hx+s*hr*.45,fy+hr*.35,fz);add(SPH(),M(0x111111),hr*.2,hr*.2,hr*.15,hx+s*hr*.45,fy+hr*.35,fz+hr*.22)}break;
  case 'helmet':add(SPH(),M(c,{m:.7,r:.3}),hr*1.13,hr*.8,hr*1.13,hx,hy+hr*.3,hz);add(BOX(),M(c,{m:.7,r:.3}),hr*.12,hr*.7,hr*.12,hx,hy+hr*.05,hz+hr*1.08);add(CONE(),M(0xc0392b),hr*.15,hr*.7,hr*.15,hx,hy+hr*1.2,hz-hr*.1);break;
  case 'hood':{const hm=M(c,{r:.9,ds:1});add(SPH(),hm,hr*1.22,hr*1.15,hr*1.22,hx,hy+hr*.12,hz-hr*.18);add(CONE(),hm,hr*.9,hr*1.1,hr*.9,hx,hy+hr*1.15,hz-hr*.5).rotation.x=-.6;break}
  case 'crown':{const gm=M(c,{m:.6,r:.3,e:+('0x'+c.slice(1)),ei:.4});const t=add(CYL(),gm,hr*.85,hr*.32,hr*.85,hx,hy+hr*.95,hz);for(let i=0;i<6;i++){const a=i/6*6.283;add(CONE(),gm,hr*.15,hr*.45,hr*.15,hx+Math.cos(a)*hr*.75,hy+hr*1.3,hz+Math.sin(a)*hr*.75)}break}
  case 'horns':{const hm=M(0xf5ecd8,{r:.4});for(const s of[-1,1]){const h=add(CONE(),hm,hr*.2,hr*1.1,hr*.2,hx+s*hr*.75,hy+hr*.95,hz);h.rotation.z=-s*.55}break}
  case 'antlers':{const am=M(0x6b4423,{r:.8});for(const s of[-1,1]){const b=add(CYL(),am,.05,hr*1.8,.05,hx+s*hr*.6,hy+hr*1.4,hz);b.rotation.z=-s*.5;for(let i=0;i<3;i++){const t=add(CYL(),am,.035,hr*.7,.035,hx+s*hr*(.75+i*.25),hy+hr*(1.3+i*.4),hz);t.rotation.z=s*.5}}break}
  case 'antennae':for(const s of[-1,1]){const a=add(CYL(),M(0x222222),.025,hr*1.3,.025,hx+s*hr*.35,hy+hr*1.4,hz+hr*.2);a.rotation.z=-s*.35;add(SPH(),GL(0xffd23f),hr*.14,hr*.14,hr*.14,hx+s*hr*.6,hy+hr*2.0,hz+hr*.2)}break;
  case 'ears':for(const s of[-1,1]){const er=add(CONE(),M(e.col),hr*.35,hr*1.1,hr*.15,hx+s*hr*.6,hy+hr*1.1,hz);er.rotation.z=-s*.35;add(CONE(),M(0xff9ab0),hr*.2,hr*.7,hr*.08,hx+s*hr*.6,hy+hr*1.05,hz+hr*.08).rotation.z=-s*.35}break;
  case 'mane':for(let i=0;i<12;i++){const a=i/12*6.283;const k2=add(CONE(),m,hr*.28,hr*.8,hr*.28,hx+Math.cos(a)*hr*1.05,hy+Math.sin(a)*hr*1.05,hz-hr*.25);k2.rotation.z=a-Math.PI/2}break;
  case 'mushcap':{add(SPH(),m,hr*2.1,hr*.9,hr*2.1,hx,hy+hr*.85,hz);for(let i=0;i<7;i++){const a=i/7*6.283;add(SPH(),M(0xffffff),hr*.28,hr*.15,hr*.28,hx+Math.cos(a)*hr*1.3,hy+hr*1.45,hz+Math.sin(a)*hr*1.3)}break}
  case 'flame':{for(let i=0;i<7;i++){const a=i/7*6.283,c2=[0xff3b00,0xff8a00,0xffd23f][i%3];const fl=add(CONE(),GL(c2),hr*.32,hr*(1.2+(i%3)*.4),hr*.32,hx+Math.cos(a)*hr*.45,hy+hr*1.3,hz+Math.sin(a)*hr*.45);fl.rotation.z=Math.cos(a)*.3}U.flames=1;break}
  case 'icespikes':{const im=M(0xbfe6ff,{e:0x6ad1ff,ei:.6,op:.85,r:.2});for(let i=0;i<7;i++){const a=i/7*6.283;const s2=add(CONE(),im,hr*.18,hr*(.9+(i%2)*.6),hr*.18,hx+Math.cos(a)*hr*.6,hy+hr*1.15,hz+Math.sin(a)*hr*.6);s2.rotation.z=Math.cos(a)*.4;s2.rotation.x=-Math.sin(a)*.4}break}
  case 'icicles':{const im=M(0xbfe6ff,{e:0x6ad1ff,ei:.5,op:.85});for(let i=0;i<8;i++){const a=i/8*6.283;const ic=add(CONE(),im,.06,.35,.06,Math.cos(a)*cw*.9,cy+.35,Math.sin(a)*cw*.9);ic.rotation.x=Math.PI}break}
  case 'crystals':{const cm=M(c,{e:+('0x'+c.slice(1)),ei:.7,r:.2});for(let i=0;i<6;i++){const a=i*1.9;const cr=add(CONE(),cm,.12,.55,.12,Math.cos(a)*cw*.75,cy+.2+(i%3)*.25,Math.sin(a)*cw*.75+(A.up?-.1:0));cr.rotation.z=Math.cos(a)*.7;cr.rotation.x=-Math.sin(a)*.7}break}
  case 'lava':{for(let i=0;i<9;i++){const a=i*2.4;add(SPH(),GL(i%2?0xff6a00:0xffd23f),.09,.09,.06,Math.cos(a)*cw*.95,cy-.3+(i%4)*.22,Math.sin(a)*cw*.95)}break}
  case 'spikes':for(let i=0;i<6;i++){if(A.up){const s2=add(CONE(),m,.1,.42,.1,0,by+.45-i*.18,bz-.05);s2.rotation.x=-1.3}else{const s2=add(CONE(),m,.12,.45,.12,0,top+.1,.5-i*.25);s2.rotation.x=-.25}}break;
  case 'shell':add(SPH(),M(c,{m:.3,r:.4}),cw*1.15,cw*.9,cw*1.1,0,A.up?by:top-.15,A.up?bz:-.1);break;
  case 'cape':{const cp=add(BOX(),M(c,{ds:1,r:.9}),cw*1.6,(A.up?by:1)*1.0,.04,0,(A.up?by:1)*.55,bz-.05);cp.rotation.x=.12;break}
  case 'quiver':{const q=add(CYL(),M(0x6b4423),.13,.7,.13,.18,by+.1,bz-.05);q.rotation.z=.35;for(let i=0;i<3;i++)add(CONE(),M(0xc0392b),.05,.15,.05,.18+.3*.35+(i-1)*.06,by+.5,bz-.05);break}
  case 'tail':{for(let i=0;i<7;i++)add(SPH(),m,.18-i*.018,.18-i*.018,.18-i*.018,Math.sin(i*.9)*.25,.25,-.5-i*.22);break}
  case 'stinger':{for(let i=0;i<6;i++){add(SPH(),M(e.col),.16-i*.01,.16-i*.01,.16-i*.01,0,top+i*.22,A.tail-i*(i<4?.05:-.18))}add(CONE(),GL(0x7dff6a),.08,.3,.08,0,top+1.45,A.tail+.35).rotation.x=2.2;break}
  case 'pincers':for(const s of[-1,1]){const pm=M(e.col);add(CAP(2),pm,.1,.1,.1,s*.4,fy-.35,fz+.2).rotation.x=1.2;add(SPH(),pm,.2,.12,.28,s*.45,fy-.35,fz+.55);const cl=add(CONE(),pm,.07,.3,.07,s*.55,fy-.35,fz+.8);cl.rotation.x=1.5}break;
  case 'legs8':{const lm=M(0x222222);for(let i=0;i<8;i++){const s=i<4?-1:1,j=i%4;const lg=add(CAP(4),lm,.05,.05,.05,s*(cw*.9),.45,(A.up?.35:.55)-j*.32);lg.rotation.z=s*1.1}break}
  case 'frill':for(let i=0;i<7;i++){const a=(i/6-.5)*2.4;const fr=add(CONE(),m,hr*.22,hr*1.3,hr*.08,hx+Math.sin(a)*hr*1.1,hy+Math.cos(a)*hr*1.1,hz-hr*.5);fr.rotation.z=-a}break;
  case 'nemes':{const nm=M(c),gm=M(0xffd23f,{m:.5});add(SPH(),nm,hr*1.15,hr*.9,hr*1.15,hx,hy+hr*.35,hz-hr*.05);for(const s of[-1,1])add(BOX(),s<0?nm:gm,hr*.35,hr*1.6,hr*.3,hx+s*hr*.95,hy-hr*.55,hz+hr*.1);add(SPH(),GL(0xffd23f),hr*.15,hr*.15,hr*.1,hx,hy+hr*.95,hz+hr*.95);break}
  case 'cobrahood':{const cm=M(c,{ds:1});add(SPH(),cm,hr*1.9,hr*2.1,hr*.25,hx,hy+hr*.4,hz-hr*.55);for(let i=0;i<3;i++)add(SPH(),M(0xffd23f),hr*.2,hr*.28,hr*.05,hx,hy+hr*(.9-i*.5),hz-hr*.3);break}
  case 'staff':{const st=add(CYL(),M(c||0x6b4423),.05,2.2,.05,A.hand?A.hand[0]+.1:.6,1.0,A.hand?A.hand[2]:.3);add(SPH(),GL(0x7dff6a),.18,.18,.18,st.position.x,2.15,st.position.z);break}
  case 'club':{const cl=add(CYL(),M(c,{r:.9}),.1,1.1,.1,A.hand[0],A.hand[1],A.hand[2]+.2);cl.rotation.x=.6;add(SPH(),M(c,{r:.9}),.25,.4,.25,A.hand[0],A.hand[1]+.45,A.hand[2]+.55);for(let i=0;i<4;i++){const s2=add(CONE(),M(0xdddddd,{m:.7}),.05,.15,.05,A.hand[0]+Math.cos(i*1.6)*.22,A.hand[1]+.5,A.hand[2]+.55+Math.sin(i*1.6)*.22);s2.rotation.z=Math.cos(i*1.6)*-1.3}break}
  case 'scythe':{const h=A.hand||[.6,1,.3];add(CYL(),M(0x3a2a1a),.05,2.6,.05,h[0]+.1,1.25,h[2]);const bl=add(TOR(),M(0xdfe6ee,{m:.9,r:.2}),.55,.55,.6,h[0]+.1,2.35,h[2]+.35);bl.rotation.y=Math.PI/2;bl.scale.z=.3;break}
  case 'shield':{const sh=add(CYL(),M(c,{m:.5,r:.4}),.42,.08,.42,-(A.hand?A.hand[0]:.6),A.C[0],(A.hand?A.hand[2]:.3)+.1);sh.rotation.x=Math.PI/2;add(SPH(),M(0xffd23f,{m:.6}),.12,.12,.08,sh.position.x,sh.position.y,sh.position.z+.06);break}
  case 'orbs':for(let i=0;i<3;i++){const a=i/3*6.283;add(SPH(),GL(+('0x'+c.slice(1))),.13,.13,.13,Math.cos(a)*(cw+.45),cy+.6+(i%2)*.3,Math.sin(a)*(cw+.45))}break;
  case 'swirl':for(let i=0;i<5;i++){const t=add(TOR(),M(c,{op:.75,e:+('0x'+c.slice(1)),ei:.3}),A.base*(.35+i*.18),A.base*(.35+i*.18),A.base*(.35+i*.18)*.6,0,.05+i*.16,0);t.rotation.x=Math.PI/2+(i%2?.15:-.15)}break;
  case 'tentacles':for(let i=0;i<6;i++){const a=i/6*6.283;const tn=add(CAP(4),m,.12,.12,.12,Math.cos(a)*A.base*1.1,.3,Math.sin(a)*A.base*1.1);tn.rotation.z=Math.cos(a)*1.1;tn.rotation.x=-Math.sin(a)*1.1}break;
  case 'chains':{const cm=M(c,{m:.8,r:.3});for(let i=0;i<10;i++){const a=i/10*6.283;const lk=add(TOR(),cm,.08,.08,.08,Math.cos(a)*cw*1.02,cy+.15+Math.sin(a*2)*.12,Math.sin(a)*cw*1.02);lk.rotation.y=a+(i%2)*Math.PI/2}break}
  case 'vines':{const vm=M(0x3f7a3a);for(let i=0;i<3;i++){const t=add(TOR(),vm,cw*(1-i*.08),cw*(1-i*.08),cw*2,0,cy-.3+i*.35,0);t.rotation.x=Math.PI/2+(i-1)*.3}for(let i=0;i<6;i++){const a=i*1.3;add(SPH(),M(0x5fbf4a),.1,.04,.16,Math.cos(a)*cw,cy-.2+i*.12,Math.sin(a)*cw)}break}
  case 'leaves':for(let i=0;i<7;i++){const a=i/7*6.283;const lf=add(SPH(),M(i%2?0x3fa34d:0x5fbf4a),hr*.4,hr*.15,hr*.6,hx+Math.cos(a)*hr*.55,hy+hr*1.0,hz+Math.sin(a)*hr*.55);lf.rotation.y=-a;lf.rotation.z=.5}break;
  case 'flowers':for(let i=0;i<4;i++){const a=i*1.7;add(SPH(),GL(+('0x'+c.slice(1))),.11,.11,.11,Math.cos(a)*cw*.9,cy+.2+i*.2,Math.sin(a)*cw*.9)}add(SPH(),GL(+('0x'+c.slice(1))),.18,.18,.18,hx,top+.1,hz);break;
  case 'cactus':{const sm=M(0xf5f0e0);for(let i=0;i<22;i++){const a=i*2.39,y=.4+(i/22)*(top-.6);const sp=add(CONE(),sm,.03,.18,.03,Math.cos(a)*cw*.95,y,Math.sin(a)*cw*.95);sp.rotation.z=-Math.cos(a)*1.4;sp.rotation.x=Math.sin(a)*1.4}break}
  case 'stripes':for(let i=0;i<3;i++){const t=add(TOR(),m,cw*(1-i*.12),cw*(1-i*.12),cw*1.6,0,A.up?cy-.35+i*.3:cy+.1,A.up?0:.3-i*.35);t.rotation.x=A.up?Math.PI/2:0;t.scale.z=A.up?cw*2.2:cw*1.6}break;
  case 'bugwings':case 'fairywings':case 'batwings':{const wm=k==='batwings'?M(c,{ds:1}):k==='bugwings'?M(0xbfe6ff,{ds:1,op:.55,e:0x6ad1ff,ei:.3}):M(0xff9ad5,{ds:1,op:.7,e:0xff9ad5,ei:.6});for(const s of[-1,1]){const w=new T.Mesh(WING(),wm);w.scale.set(s*.6,.6,.6);w.position.set(s*.15,by+.25,bz-.05);w.rotation.y=s*.4;G.add(w)}break}
  case 'halo':{const t=add(TOR(),GL(0xffe88a),hr*.7,hr*.7,hr*.7,hx,hy+hr*1.5,hz);t.rotation.x=Math.PI/2;break}
  case 'earmuffs':for(const s of[-1,1])add(SPH(),M(c),hr*.32,hr*.32,hr*.2,hx+s*hr*1.0,hy,hz);{const b=add(TOR(),M(0x333333),hr*1.0,hr*1.0,hr*.6,hx,hy+hr*.1,hz);}break;
  case 'beak':{const bk=add(CONE(),M(0xffb000),hr*.25,hr*.6,hr*.25,hx,fy-hr*.25,fz+hr*.25);bk.rotation.x=Math.PI/2;break}
  case 'carrot':{const ca=add(CONE(),M(0xff7a1a),hr*.15,hr*.8,hr*.15,hx,fy-.15,fz+.35);ca.rotation.x=Math.PI/2;break}
  case 'tophat':{const hm=M(0x111111);add(CYL(),hm,hr*.95,hr*.08,hr*.95,hx,hy+hr*.9,hz);add(CYL(),hm,hr*.6,hr*.9,hr*.6,hx,hy+hr*1.35,hz);add(CYL(),M(0xc0392b),hr*.61,hr*.15,hr*.61,hx,hy+hr*1.0,hz);break}
  case 'tusks':for(const s of[-1,1]){const t=add(CONE(),M(0xfff6e0),hr*.12,hr*.6,hr*.12,hx+s*hr*.3,fy-hr*.5,fz+hr*.1);t.rotation.z=s*.3}break;
  case 'fangs':for(const s of[-1,1]){const t=add(CONE(),M(0xffffff),hr*.07,hr*.3,hr*.07,hx+s*hr*.15,fy-hr*.55,fz+hr*.05);t.rotation.x=Math.PI}break;
  case 'skullhead':case 'pumpkinhead':case 'sheet':case 'mask':{
   if(U.nose)U.nose.visible=false;
   if(k==='sheet'){const sm=M(0xf4fbff,{op:.9,e:0xbfe6ff,ei:.25});add(SPH(),sm,hr*1.5,hr*1.4,hr*1.5,hx,hy+.05,hz);add(CONE(),sm,cw*1.25,hy,cw*1.25,0,hy*.5,0).rotation.x=Math.PI;for(const s of[-1,1])add(SPH(),M(0x111111),hr*.25,hr*.35,hr*.1,hx+s*hr*.45,hy+.05,hz+hr*1.42);add(SPH(),M(0x111111),hr*.2,hr*.28,hr*.1,hx,hy-hr*.5,hz+hr*1.35);break}
   if(k==='mask'){const mm=M(0xf2ead3,{r:.4});add(SPH(),mm,hr*.85,hr*.85,hr*.3,hx,fy,fz+.05);for(const s of[-1,1])add(SPH(),GL(0xff2a2a),hr*.17,hr*.17,hr*.1,hx+s*hr*.33,fy+hr*.12,fz+hr*.3);break}
   const pk=k==='pumpkinhead';const hm=M(pk?0xff7a1a:0xf2ead3,{r:.5});const R2=hr*1.25;add(SPH(),hm,R2,R2*(pk?.9:1.02),R2,hx,hy+.05,hz);
   const ey=pk?GL(0xffd23f):M(0x111111);for(const s of[-1,1])add(pk?CONE():SPH(),ey,R2*.22,R2*.25,R2*.1,hx+s*R2*.38,hy+R2*.18,hz+R2*.93);
   if(pk){add(CYL(),M(0x3f7a3a),R2*.1,R2*.35,R2*.1,hx,hy+R2*1.0,hz);const mo=add(BOX(),GL(0xffd23f),R2*.6,R2*.12,R2*.1,hx,hy-R2*.35,hz+R2*.88)}
   else{add(SPH(),M(0x111111),R2*.1,R2*.14,R2*.08,hx,hy-R2*.1,hz+R2*.98);for(let i=-2;i<=2;i++)add(BOX(),M(0xffffff),R2*.08,R2*.15,R2*.06,hx+i*R2*.12,hy-R2*.5,hz+R2*.86)}
   break}
  case 'longhair':{const lm=M(c,{op:.85,e:+('0x'+c.slice(1)),ei:.25});for(let i=0;i<9;i++){const a=(i/8-.5)*2.6;const h=add(CONE(),lm,hr*.3,hr*3,hr*.2,hx+Math.sin(a)*hr*.85,hy-hr*.6,hz-Math.cos(a)*hr*.6);h.rotation.x=Math.PI}add(SPH(),lm,hr*1.1,hr*.9,hr*1.1,hx,hy+hr*.3,hz-hr*.1);break}
  case 'petals':{const pm=M(c,{ds:1});for(let i=0;i<8;i++){const a=i/8*6.283;const pe=add(SPH(),pm,hr*.55,hr*.15,hr*1.0,hx+Math.cos(a)*hr*1.2,hy,hz+Math.sin(a)*hr*1.2);pe.rotation.y=-a+Math.PI/2;pe.rotation.x=.5}add(SPH(),GL(0xffd23f),hr*.4,hr*.4,hr*.4,hx,hy+hr*.4,hz);break}
  }}
 if(sx!==1||sy!==1||sz!==1){for(const o of G.children){o.position.x*=sx;o.position.y*=sy;o.position.z*=sz;o.scale.x*=sx;o.scale.y*=sy;o.scale.z*=sz}if(U.hover)U.hover*=sy}
}
if(typeof LOOKS_X!=='undefined')Object.assign(LOOKS,LOOKS_X);if(typeof GEN_LOOKS!=='undefined')Object.assign(LOOKS,GEN_LOOKS);

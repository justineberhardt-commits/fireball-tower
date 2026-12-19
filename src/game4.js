// ================= WORLD LOAD =================
let SKYP=null,WHIRL=null,BACKP=null,WG=null,LANDS=[],ELDER=null,PORTAL=null,RAIN=null,skyTex={},ROOTS=[];
function bossKey(w,i){return w+'-'+i}
function fk(k){return P.world?P.world+':'+k:k}
function greatFieldDone(){return WORLDS[0].field?WORLDS[0].field.filter((f,k)=>P.fld&&P.fld[k]).length:0}
function fieldDone(){const W=WORLDS[P.world];return W.field?W.field.filter((f,k)=>P.fld&&P.fld[fk(k)]).length:0}
function updField(){for(const f of RT.field||[]){const done=P.fld&&P.fld[fk(f.k)];f.fl.material.color.set(done?0xffd23f:0xc0392b);f.rg.visible=!done}}
function landOf(W,i){if(i<3)return W.lands[i];const nm=[['Monster Cave','Hidden Cave','Deep Cave'],['Crystal Cave','Echo Cave','Shadow Cave']][W.name.length%2][i-3];return{type:W.deco==='reef'?'seatemple':'cave',name:nm,size:230,cave:1}}
function unlocked(w,i){if(GAME.nicolo&&WORLDS[w].nicolo&&i===2&&greatFieldDone()<10)return false;return i>=3||i===0||(i===1&&P.boss[bossKey(w,0)])||(i===2&&P.boss[bossKey(w,0)]&&P.boss[bossKey(w,1)])}
function atlasFigs(g){(RT.atlasFig||[]).forEach(o=>g.remove(o));RT.atlasFig=[];const W=WORLDS[P.world],nico=W.nicolo&&!P.freed;
  const at=nico?build({kind:'god',name:'Nicolo',god:GODS.nicolo,tier:0,col:'#c0392b',acc:'#ff8a1a',r:1}):build({kind:'god',name:'Atlas',god:GODS.atlas,tier:0,col:'#5a4a3a',acc:'#c0c0c0',r:1});at.scale.setScalar(150);at.position.set(0,640,0);g.add(at);RT.atlasFig.push(at);
  if(at.userData.arm)at.userData.arm.rotation.x=-2.9;if(nico){const a2=build({kind:'god',name:'Atlas',god:GODS.atlas,tier:0,col:'#5a4a3a',acc:'#c0c0c0',r:1});a2.scale.setScalar(150);a2.position.set(330,600,60);a2.rotation.y=-.5;g.add(a2);RT.atlasFig.push(a2)}}
function loadWorld(w,surf){RT.atl=null;RT.waterMs=[];RT.swayG=[];RT.towns=[];
 P.world=w;RT.surf=!!surf&&!!WORLDS[w].surf;P.surf=RT.surf;const W=RT.W=RT.surf?Object.assign({},WORLDS[w],WORLDS[w].surf):WORLDS[w];setWS(W.ws||GAME.ws||3300);clearEnts();
 if(WG){scene.remove(WG);}
 FLATS=[[0,0,420]];PATHS=[];LANDS=[];RT.stairs=null;const SKY=!RT.surf&&(WORLDS[w+1]&&WORLDS[w+1].viaStairs||W.skyIdx!=null);if(SKY){RT.stairs={x:-520,z:-320,h:300,base:0};FLATS.push([-520,-320,260])}
 if(!RT.surf)LPOS.forEach((p,i)=>{const L=landOf(W,i);FLATS.push([p[0],p[1],L.size*.75+60]);PATHS.push([[0,0],[p[0]*.82,p[1]*.82]])});
 WG=new T.Group();scene.add(WG);
 if(W.atlas)FLATS.push([0,-1500,760]);
 if(W.biomes&&!RT.surf){const nb=W.biomes.length;W.biomes.forEach((b,k)=>{const a=(k+.5)/nb*2*Math.PI-Math.PI;FLATS.push([Math.cos(a)*WS*.4,Math.sin(a)*WS*.4,260])});(W.whirls||[]).forEach(wh=>{const a=(wh.b+.5+(wh.o||0))/nb*2*Math.PI-Math.PI;FLATS.push([Math.cos(a)*WS*.55,Math.sin(a)*WS*.55,170])})}
 {const S=RT.stairs;RT.stairs=null;WG.add(terrain(W));RT.stairs=S}
 const r=mulberry(w*7919+3);
 worldProps(WG,W,r);
 // camp
 const camp=new T.Group();WG.add(camp);
 const plaza=M3(CYL(),SM(W.deco==='dead'?0x4a4458:W.deco==='ice'?0xdfe9f2:W.deco==='lava'?0x3a2a24:W.deco==='garden'?0xa8916a:0xd9b07a,{r:.9}),camp,300,2,300,0,0,0);plaza.castShadow=false;
 for(let k=0;k<6;k++){const a=k/6*6.283+.5,g=new T.Group();g.position.set(Math.cos(a)*330,0,Math.sin(a)*330);g.rotation.y=-a-Math.PI/2;camp.add(g);(k%2?P_.lamp:P_.house)(g,r,W.deco==='dead'?0x3a3050:undefined)}
 ELDER=build({kind:'god',god:{name:'Elder',robe:'#6d2bb3',gear:'hair',wpn:'staff',acc:'#ffd23f',beard:'#ffffff'},tier:0,col:'#6d2bb3',acc:'#ffd23f',r:1});ELDER.scale.setScalar(22);ELDER.position.set(110,0,120);ELDER.traverse(o=>{if(o.isMesh)o.castShadow=true});camp.add(ELDER);
 tw.position.set(0,0,0);towers.forEach((t,i)=>t.visible=i===W.tower);
 // landmarks
 if(!RT.surf)LPOS.forEach((p,i)=>{const L=landOf(W,i),g=landmark(L.type,L.size,W);g.position.set(p[0],hgt(p[0],p[1]),p[1]);const a=Math.atan2(-p[0],-p[1]);g.rotation.y=a;WG.add(g);
  const dz=Math.max(g.userData.doorZ,g.userData.half+30),door=[p[0]+Math.sin(a)*dz,p[1]+Math.cos(a)*dz];LANDS.push({i,name:L.name,x:p[0],z:p[1],half:g.userData.half,door,g,seal:g.userData.seal})});
 // chests
 WG.userData.chests=[];for(let k=0;k<12;k++){let x,z,t=0;do{x=(r()*2-1)*(WS-400);z=(r()*2-1)*(WS-400)}while(!placeOk(x,z)&&t++<50);const cid=(RT.surf?'s':'o')+w+'-'+k;WG.userData.chests.push([x,z,cid]);addChest(x,z,cid,WG)}
 // roots of recreation
 ROOTS=[];P.roots=P.roots||{};for(let k=0;k<(RT.surf?0:5);k++){let x,z,t=0;do{const a=k/5*Math.PI*2+.6+r()*.5,d=900+r()*1400;x=Math.cos(a)*d;z=Math.sin(a)*d}while(!placeOk(x,z)&&t++<50);
  const id=w+'-'+k,g=new T.Group();g.position.set(x,hgt(x,z),z);WG.add(g);
  const dead=new T.Group(),live=new T.Group();g.add(dead,live);const brown=SM(0x5a3a22,{r:.95}),gray=SM(0x6b5a4a,{r:1});
  M3(new T.CylinderGeometry(9,14,40,7),gray,dead,1,1,1,0,20,0);
  for(let j=0;j<6;j++){const a=j/6*Math.PI*2,rt=M3(new T.CylinderGeometry(2,5,42,5),brown,dead,1,1,1,Math.cos(a)*18,3,Math.sin(a)*18);rt.rotation.z=Math.cos(a)*1.3;rt.rotation.x=-Math.sin(a)*1.3}
  M3(new T.CylinderGeometry(8,13,70,8),SM(0x7a4a24,{r:.9}),live,1,1,1,0,35,0);
  for(let j=0;j<6;j++){const a=j/6*Math.PI*2,rt=M3(new T.CylinderGeometry(2.5,6,46,5),SM(0x3fbf5a,{e:0x2aff6a,ei:.8}),live,1,1,1,Math.cos(a)*20,4,Math.sin(a)*20);rt.rotation.z=Math.cos(a)*1.3;rt.rotation.x=-Math.sin(a)*1.3}
  const lf=SM(0x3fa34d,{r:.8});[[0,95,0,34],[20,80,8,24],[-18,82,-6,24],[4,112,-4,22]].forEach(q=>M3(new T.SphereGeometry(1,10,8),lf,live,q[3],q[3]*.85,q[3],q[0],q[1],q[2]));
  const glow=M3(new T.SphereGeometry(5,8,6),SM(0x9dffb0,{e:0x6aff8a,ei:2}),live,1,1,1,0,60,22);
  const ring=M3(new T.TorusGeometry(34,2,6,30),SM(0x6aff8a,{e:0x6aff8a,ei:1.5}),live,1,1,1,0,2,0);ring.rotation.x=Math.PI/2;
  const R={id,x,z,g,dead,live,glow,on:!!P.roots[id]};dead.visible=!R.on;live.visible=R.on;ROOTS.push(R)}
 // field bosses (giant world)
 RT.field=[];P.fld=P.fld||{};if(W.field&&!RT.surf){const rr=mulberry(777+w);W.field.forEach((f,k)=>{const nb=W.biomes.length,a0=(f.b+.5)/nb*2*Math.PI-Math.PI;let x,z,t=0;do{const a=a0+(rr()-.5)*(2*Math.PI/nb)*.7,d=WS*(.25+rr()*.48);x=Math.cos(a)*d;z=Math.sin(a)*d}while((!placeOk(x,z)||hgt(x,z)<(W.water||-99)+5)&&t++<60);
  const g=landmark('cave',190,W);g.position.set(x,hgt(x,z),z);const a=Math.atan2(-x,-z);g.rotation.y=a;WG.add(g);
  M3(CYL(),SM(0x3a2a1a),g,4,140,4,60,150,0);const fl=M3(BOX(),SM(0xc0392b,{ds:1,e:0x5a0a0a,ei:.5}),g,50,30,2,86,205,0);const rg=M3(new T.TorusGeometry(140,4,8,40),SM(0xff3b3b,{e:0xff3b3b,ei:1.2}),g,1,1,1,0,3,0);rg.rotation.x=Math.PI/2;
  const dz=Math.max(g.userData.doorZ,g.userData.half+30),door=[x+Math.sin(a)*dz,z+Math.cos(a)*dz];if(g.userData.seal)g.userData.seal.visible=false;
  LANDS.push({i:100+k,name:"Lair of "+f.spec.name.split(',')[0],x,z,half:g.userData.half,door,g,seal:null,field:k});
  RT.field.push({k,x,z,spec:f.spec,g,fl,rg,e:null})});updField()}
 RT.btow=[];if(W.biomes&&!RT.surf){const TI={tomb:0,ice:1,lava:2,garden:3,dead:4};W.biomes.forEach((b,k)=>{const nb=W.biomes.length,a=(k+.5)/nb*2*Math.PI-Math.PI,d=WS*.4,x=Math.cos(a)*d,z=Math.sin(a)*d;FLATS.push([x,z,260]);
  const g=new T.Group();g.position.set(x,hgt(x,z),z);WG.add(g);const tm=towers[TI[b.deco]??5].clone();tm.visible=true;tm.position.set(0,0,0);tm.scale.multiplyScalar(.6);g.add(tm);
  const pl=M3(CYL(),SM(0xd9c9a3,{r:.9}),g,190,2,190,0,0,0);pl.castShadow=false;const el=ELDER.clone();el.position.set(90,0,90);g.add(el);
  RT.btow.push({x,z,name:b.name,ex:x+90,ez:z+90})})}
 RT.atlasG=null;if(W.atlas&&!RT.surf){const ax=0,az=-1500,g=new T.Group();g.position.set(ax,hgt(ax,az),az);WG.add(g);
  const mt=M3(CONE7(),SM(0x6a6a70,{flat:1}),g,700,700,700,0,330,0);M3(CONE7(),SM(0xffffff,{flat:1}),g,230,230,230,0,560,0);
  RT.atlasG=g;atlasFigs(g);const sky=M3(SPH(),SM(0x2a4aa8,{e:0x1a2a6a,ei:.6}),g,260,260,260,0,1240,0);
  for(let i=0;i<40;i++){const a=Math.random()*6.283,b=Math.random()*3.14;M3(SPH(),SM(0xffffff,{e:0xffffff,ei:2}),g,8,8,8,Math.cos(a)*Math.sin(b)*262,1240+Math.cos(b)*262,Math.sin(a)*Math.sin(b)*262)}}
 RT.whirls=[];if(W.whirls&&!RT.surf)W.whirls.forEach(wh=>{const nb=W.biomes.length,a=(wh.b+.5+(wh.o||0))/nb*2*Math.PI-Math.PI;let d=WS*.55,x=Math.cos(a)*d,z=Math.sin(a)*d;const g=new T.Group();g.position.set(x,hgt(x,z)+2,z);WG.add(g);
  for(let i=0;i<7;i++){const t=M3(new T.TorusGeometry(26+i*16,4,8,40),SM(i%2?0x6ad1ff:0x2a8fd8,{e:0x2a6aa0,ei:.6,op:.8}),g,1,1,1,0,2+i*2,0);t.rotation.x=Math.PI/2}M3(new T.CircleGeometry(24,24),SM(0x04121e),g,1,1,1,0,1,0).rotation.x=-Math.PI/2;
  FLATS.push([x,z,160]);RT.whirls.push({x,z,g,to:wh.to,k:wh.k})});
 // whirlpool between the sea and the surface
 WHIRL=null;if(WORLDS[w].surf){WHIRL=new T.Group();WHIRL.position.set(0,hgt(0,240)+2,240);WG.add(WHIRL);for(let i=0;i<6;i++){const t=M3(new T.TorusGeometry(22+i*14,4,8,40),SM(i%2?0x6ad1ff:0x2a8fd8,{e:0x2a6aa0,ei:.6,op:.8}),WHIRL,1,1,1,0,2+i*2,0);t.rotation.x=Math.PI/2}
  M3(new T.CircleGeometry(20,24),SM(0x04121e),WHIRL,1,1,1,0,1,0).rotation.x=-Math.PI/2}
 if(W.water){const wm=M3(new T.PlaneGeometry(WS*2.6,WS*2.6),SM(W.waterCol||0x2f8fd8,{op:.78,r:.15,m:.2,e:W.waterCol?W.waterCol:0,ei:.25}),WG,1,1,1,0,W.water,0);wm.rotation.x=-Math.PI/2;wm.castShadow=false;gfxWater(wm)}
 if(RT.stairs){const S=RT.stairs,sg=new T.Group();sg.position.set(S.x,0,S.z);WG.add(sg);const st=SM(0xe8e4f0,{r:.6}),gold=SM(0xffd23f,{m:.5,r:.3});
  M3(CYL(),st,sg,52,S.h,52,0,S.h/2,0);M3(CYL(),gold,sg,58,6,58,0,S.h+3,0);const N=34;
  for(let i=0;i<N;i++){const a=(i+.5)/N*Math.PI*2*.92,y=(i+1)/N*S.h;const b=M3(BOX(),st,sg,92,8,30,Math.cos(a)*100,y-4,Math.sin(a)*100);b.rotation.y=-a;if(i%4===0){const pst=M3(CYL(),gold,sg,3,40,3,Math.cos(a)*146,y+16,Math.sin(a)*146)}}
  M3(BOX(),st,sg,100,8,100,Math.cos(Math.PI*2*.96)*100,S.h-4,Math.sin(Math.PI*2*.96)*100);
  for(let i=0;i<14;i++){const c=M3(SPH(),SM(0xffffff,{op:.7}),sg,60+Math.random()*50,30,60+Math.random()*50,(Math.random()-.5)*300,S.h+40+Math.random()*80,(Math.random()-.5)*300);c.castShadow=false}}
 // portal
 PORTAL=new T.Group();PORTAL.position.set(-160,0,-60);const ring=M3(new T.TorusGeometry(40,6,12,40),SM(0xb14cff,{e:0xb14cff,ei:1.5}),PORTAL,1,1,1,0,50,0);const disk=M3(new T.CircleGeometry(36,32),SM(0x6ad1ff,{e:0x3f6fd8,ei:1,op:.75,ds:1}),PORTAL,1,1,1,0,50,0);disk.castShadow=false;PORTAL.userData.disk=disk;WG.add(PORTAL);SKYP=null;if(RT.stairs){const S=RT.stairs,a=Math.PI*2*.97,tx=S.x+Math.cos(a)*100,tz=S.z+Math.sin(a)*100;if(W.skyIdx!=null){SKYP=new T.Group();SKYP.position.set(tx,S.h,tz);M3(new T.TorusGeometry(40,6,12,40),SM(0x6ad1ff,{e:0x6ad1ff,ei:1.5}),SKYP,1,1,1,0,50,0);M3(new T.CircleGeometry(36,32),SM(0xffffff,{e:0xbfe6ff,ei:1,op:.75,ds:1}),SKYP,1,1,1,0,50,0);WG.add(SKYP)}else PORTAL.position.set(tx,S.h,tz)}
 BACKP=new T.Group();BACKP.position.set(160,hgt(160,-60),-60);M3(new T.TorusGeometry(40,6,12,40),SM(0xff9a1a,{e:0xff7a1a,ei:1.5}),BACKP,1,1,1,0,50,0);const bd=M3(new T.CircleGeometry(36,32),SM(0xffd23f,{e:0xff9a1a,ei:1,op:.75,ds:1}),BACKP,1,1,1,0,50,0);bd.castShadow=false;BACKP.visible=w>0;WG.add(BACKP);
 if(!skyTex[W.sky])skyTex[W.sky]=new T.CanvasTexture(skyCanvas(W.sky));
 setEnv();
 if(W.rain&&!RAIN){const n=600,pos=new Float32Array(n*6);for(let k=0;k<n;k++){const x=(Math.random()*2-1)*900,z=(Math.random()*2-1)*900,y=Math.random()*600;pos.set([x,y,z,x-3,y-24,z],k*6)}const gg=new T.BufferGeometry();gg.setAttribute('position',new T.BufferAttribute(pos,3));RAIN=new T.LineSegments(gg,new T.LineBasicMaterial({color:0xb8a8ff,transparent:true,opacity:.5}));RAIN.frustumCulled=false;scene.add(RAIN)}
 if(RAIN)RAIN.visible=!!W.rain;
 seeSpecies();updLocks();
}
function setEnv(){const W=RT.W||WORLDS[P.world];
 if(RT.dun){scene.background=new T.Color(0x050308);scene.fog=new T.Fog(0x050308,300,1300);hemi.intensity=.35;hemi.color.setHex(0xffffff);hemi.groundColor.setHex(0x221100);sun.intensity=.15;plight.intensity=1.4;plight.color.setHex(W.torch)}
 else{if(!skyTex[W.sky])skyTex[W.sky]=new T.CanvasTexture(skyCanvas(W.sky));scene.background=skyTex[W.sky];scene.fog=new T.Fog(W.fog,W.fogNear||1400,W.fogFar||4200);hemi.intensity=.9;hemi.color.setHex(W.hemi[0]);hemi.groundColor.setHex(W.hemi[1]);sun.intensity=W.sunI!=null?W.sunI:W.deco==='dead'?.5:1;plight.intensity=W.deco==='dead'?.8:0}}
function updLocks(){for(const L of LANDS)if(L.seal)L.seal.visible=!unlocked(P.world,L.i);PORTAL.visible=(WORLDS[P.world].field?true:!!P.boss[bossKey(P.world,2)])&&(!!P.fin[P.world]||(P.maxWorld>P.world&&WORLDS[P.world].nextIdx==null))&&(P.world<WORLDS.length-1||(!!GAME.next&&allScouted()))&&!WORLDS[P.world].noPortal}
function needList(){return WORLDS[WORLDS.length-1].species.slice(0,20)}
function allScouted(){return needList().every(s=>P.scouted[s.name])}
function scoutedCount(){return needList().filter(s=>P.scouted[s.name]).length}
function seeSpecies(){}
// ================= ENTITIES =================
function clearEnts(){RT.fb=null;clearWarn();for(const e of RT.mons)e.m.removeFromParent();RT.mons=[];for(const p of RT.fproj.concat(RT.eproj))p.m.removeFromParent();RT.fproj=[];RT.eproj=[];for(const c of RT.chests)c.g.removeFromParent();RT.chests=[];for(const f of RT.fx)if(f.m)f.m.removeFromParent();RT.fx=[]}
function addChest(x,z,id,parent){const g=new T.Group();g.position.set(x,hgt(x,z),z);g.rotation.y=Math.random()*6;
 M3(BOX(),SM(0x6b4423),g,40,24,28,0,12,0);const lid=new T.Group();lid.position.set(0,24,-14);g.add(lid);M3(BOX(),SM(0x7a5230),lid,42,8,30,0,4,14);M3(BOX(),SM(0xffd23f,{m:.7,r:.3}),g,6,10,2,0,18,14.5);
 for(const s of[-1,1])M3(BOX(),SM(0xffd23f,{m:.7,r:.3}),g,3,26,30,s*18,13,0);parent.add(g);const c={id,x,z,g,lid,open:!!P.chests[id]};if(c.open)lid.rotation.x=-1.9;RT.chests.push(c);return c}
function wMult(){return MULT[P.world]*(RT.dun?1.15+RT.dun.i*.3:1)}
function makeMon(spec,x,z,boss,mult){
 const B=BASE[spec.kind],god=spec.god?GODS[spec.god]:null;
 const r=B.r*(spec.r||1)*(boss?1:1);
 const e={spec,name:spec.name,kind:spec.kind,tier:spec.tier||0,col:spec.col,acc:spec.acc,horns:spec.horns,hydra:spec.hydra,cyclops:spec.cyclops,god,boss:!!boss,x,z,y:hgt(x,z),vy:0,r,
  hp:B.hp*(spec.hp||1)*mult*(boss?14*(spec.r||1)*1.4:1.8),hit:B.hit*(spec.hit||1)*Math.pow(mult,.85)*(boss?2.2*1.3:1.5),cd:B.cd,cdT:1,atk:spec.atk||(god?GODATK[god.wpn]||'melee':B.atk),sp:B.sp*(spec.sp||1)*(boss?.8:1),
  wob:Math.random()*6,fl:0,frozen:0,swing:0,home:[x,z],emerge:boss?1.5:.6,emT:boss?1.5:.6};
 e.max=e.hp;e.stop=e.atk==='melee'?0:250;
 e.m=monModel(e);scene.add(e.m);RT.mons.push(e);P.seen[spec.name]=1;return e;
}
function spawnOver(){
 const W=WORLDS[P.world],pl=RT.player;if(RT.mons.filter(e=>!e.boss).length>=(WS>4000?20:16))return;
 for(let t=0;t<8;t++){const a=Math.random()*6.283,d=WS>4000?650+Math.random()*1000:550+Math.random()*450,x=pl.x+Math.cos(a)*d,z=pl.z+Math.sin(a)*d;
  if(Math.hypot(x,z)<560||Math.hypot(x,z)>WS-150)continue;if(LANDS.some(L=>Math.hypot(x-L.x,z-L.z)<L.half+60))continue;
  const bb=biomeAt(x,z);const L2=bb?bb.sp.concat(W.roam||[]).map(i=>W.species[i]):RT.W&&RT.W.spawn?RT.W.spawn.map(i=>W.species[i]):W.species;let tw=0;for(const q of L2)tw+=RARW[rar(q)];let rv=Math.random()*tw,sp=L2[L2.length-1];for(const q of L2){rv-=RARW[rar(q)];if(rv<=0){sp=q;break}}makeMon(sp,x,z,false,MULT[P.world]*(1+Math.hypot(x,z)/5000)*RARM[rar(sp)]);return}
}
// ================= PLAYER =================
function setHero(id){P.hero=id;const old=RT.player;const m=heroModel(id);scene.add(m);
 if(old){old.m.removeFromParent();Object.assign(old,{m});}else RT.player={x:0,z:60,y:0,vy:0,face:0,hp:pmax(),m,walk:0};
 RT.player.kind=m.userData.kind}
function spawnAt(x,z){const p=RT.player;p.x=x;p.z=z;p.y=hgt(x,z);p.vy=0}
function enterDungeon(L){
 if(GAME.nicolo&&WORLDS[P.world].nicolo&&L.i===2&&greatFieldDone()<10){toastHint('Sealed! Beat at least 10 field bosses in the Great World first ('+greatFieldDone()+' / 10 so far).');return}
 if(!unlocked(P.world,L.i)){toastHint('Sealed! Beat the '+(L.i===2?'other two bosses':'boss of the '+WORLDS[P.world].lands[L.i-1].name)+' first.');sfx('hurt');return}
 const D=makeDungeon(P.world,L.i);if(L.i>=3&&L.i<100)D.bossRoom=[-9,-9,-9,-9];D.land=L;scene.add(D.g);RT.dun=D;WG.visible=false;tw.visible=false;if(RAIN)RAIN.visible=false;
 clearEnts();for(const [x,z,k] of D.mons)makeMon(WORLDS[P.world].species[k],x,z,false,wMult());for(const [x,z,id] of D.chests)addChest(x,z,id,scene);
 spawnAt(D.entry[0],D.entry[1]);RT.bossSpawned=false;setEnv();banner(L.name,L.i>=100?(P.fld[fk(L.i-100)]?'You already beat this boss. Explore for treasure!':'A field boss waits at the end of this cave!'):L.i>=3?'Explore the cave! Beat the monsters and find the treasure.':'Find the boss! Step on the blue circle to leave.');sfx('rumble');
}
function leaveDungeon(){const D=RT.dun;if(!D)return;scene.remove(D.g);RT.dun=null;clearEnts();WG.visible=true;tw.visible=true;if(RAIN)RAIN.visible=!!WORLDS[P.world].rain;
 loadChestsOver();const L=D.land;const a=Math.atan2(L.door[0]-L.x,L.door[1]-L.z);spawnAt(L.door[0]+Math.sin(a)*40,L.door[1]+Math.cos(a)*40);setEnv();updLocks();save()}
function loadChestsOver(){const r=mulberry(P.world*7919+3);for(const c of RT.chests)c.g.removeFromParent();RT.chests=[];
 // re-create overworld chests deterministically from WG children marks
 WG.userData.chests.forEach(([x,z,id])=>addChest(x,z,id,WG))}

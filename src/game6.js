// ================= QUESTS =================
function quests(w){const W=WORLDS[w],m=1+w;return[
 {t:'Defeat 5 monsters',ty:'kill',n:5,rw:30*m},{t:'Open 3 treasure chests',ty:'chest',n:3,rw:40*m},{t:'Scout a monster for your team (weaken it, then press R)',ty:'scout',n:1,rw:60*m},
 {t:'Beat the boss inside the '+W.lands[0].name,ty:'boss',i:0,rw:100*m},{t:'Defeat 20 monsters',ty:'kill',n:20,rw:100*m},{t:'Beat the boss inside the '+W.lands[1].name,ty:'boss',i:1,rw:150*m},
 {t:'Scout 3 monsters in '+W.name,ty:'scout',n:3,rw:150*m},{t:'Beat the final boss inside '+W.lands[2].name,ty:'boss',i:2,rw:300*m}]}
function curQ(){const q=quests(P.world),i=P.quest[P.world]||0;return i<q.length?q[i]:null}
function qProg(){const q=curQ();if(!q)return'';const c=P.qc[P.world]||{};return q.ty==='boss'?(P.boss[bossKey(P.world,q.i)]?'done':'not yet'):Math.min(q.n,c[q.ty]||0)+' / '+q.n}
function qEvent(ty,i){const c=P.qc[P.world]||(P.qc[P.world]={});if(ty!=='boss')c[ty]=(c[ty]||0)+1;checkQ()}
function checkQ(){const q=curQ();if(!q)return;const c=P.qc[P.world]||{};const done=q.ty==='boss'?!!P.boss[bossKey(P.world,q.i)]:(c[q.ty]||0)>=q.n;
 if(done){P.coins+=q.rw;P.quest[P.world]=(P.quest[P.world]||0)+1;if(q.ty!=='boss')c[q.ty]=0;setTimeout(()=>{banner('Quest complete!','+'+q.rw+' coins · '+q.t,3);sfx('wave')},RT.banner>0?1500:0);if(Math.random()<.5)P.pots++;save();checkQ()}}
// ================= ANIMATION =================
function animMon(e,dt,moving){const m=e.m,U=m.userData;e.wob+=dt*8;const w=e.wob,sw=e.swing>0?e.swing/.35:0;
 let s=e.r*(e.r<25?1.45:1.1),y=e.y+(U.hover?e.r*(.45+Math.sin(w*.6)*.12):0)+(moving&&!U.hover?Math.abs(Math.sin(w*.75))*e.r*.06:0);
 if(e.emerge>0){const q=e.emerge/e.emT;s*=1-q*.75;y-=q*e.r}
 m.scale.setScalar(s);m.position.set(e.x,y,e.z);m.rotation.y=e.face??0;
 if(moving&&!(e.frozen>0)&&U.legs)for(const [lg,sd] of U.legs)lg.rotation.x=Math.sin(w*.75)*.6*sd;
 if(U.arm){const sg=sw?Math.sin(sw*Math.PI):0;if(e.kind==='golem')U.arm.rotation.x=-sg*2.2;else if(U.draw)U.arm.rotation.x=U.armBase+sg*.6;else U.arm.rotation.x=U.armBase-1.1*sg}
 if(U.orb)U.orb.visible=sw>0;if(U.wings)for(const [wg,sd] of U.wings)wg.rotation.z=sd*(.25+Math.sin(w*1.2)*.45);if(U.seg)for(const [o2,k] of U.seg)o2.position.x=o2.userData.bx+Math.sin(w*.5-k*.7)*.06*k;
 const fl=e.fl>0,fz=e.frozen>0;if(U.mats)for(const mt of U.mats){if(fl){mt.emissive.setHex(0xffffff);mt.emissiveIntensity=.7}else if(fz){mt.emissive.setHex(e.fz==='vine'?0x2f8f3a:0x5fb3ff);mt.emissiveIntensity=.4}else{mt.emissive.copy(mt.userData.e0);mt.emissiveIntensity=mt.userData.ei0}}}
// ================= UPDATE =================
function ground(x,z){return hgt(x,z)}
function moveEnt(e,dx,dz,rad){const nx=e.x+dx,nz=e.z+dz;if(RT.dun){if(canStand(nx,e.z,rad))e.x=nx;if(canStand(e.x,nz,rad))e.z=nz}else{e.x=nx;e.z=nz;
 for(const L of LANDS){const d=Math.hypot(e.x-L.x,e.z-L.z);if(d<L.half+rad){const k=(L.half+rad)/(d||1);e.x=L.x+(e.x-L.x)*k;e.z=L.z+(e.z-L.z)*k}}
 const d=Math.hypot(e.x,e.z);if(d>WS-120){e.x*=(WS-120)/d;e.z*=(WS-120)/d}if(d<52+rad){const k=(52+rad)/(d||1);e.x*=k;e.z*=k;if(!d){e.z=52+rad}}}}
function update(dt){
 RT.t+=dt;const p=RT.player;S.world=RT.dun?4:WORLDS[P.world].song;
 RT.atkT-=dt;RT.scoutT-=dt;RT.godT=(RT.godT||0)-dt;
 if(RT.respawnT>0){RT.respawnT-=dt;if(RT.respawnT<=0){if(RT.dun)leaveDungeon();const sp=P.spawn;if(sp&&sp.w===P.world)spawnAt(sp.x,sp.z+50);else spawnAt(0,150);p.hp=pmax();RT.godT=2}return}
 // input
 let ix=0,iz=0;const K=RT.keys;if(K.w||K.arrowup)iz+=1;if(K.s||K.arrowdown)iz-=1;if(K.a||K.arrowleft)ix-=1;if(K.d||K.arrowright)ix+=1;
 if(RT.joy){ix+=RT.joy[0];iz+=-RT.joy[1]}
 if(K.q)RT.cy+=dt*2.2;if(K.e2)RT.cy-=dt*2.2;
 const il=Math.hypot(ix,iz);const W_=RT.W||WORLDS[P.world],swim=!RT.dun&&W_.water!=null&&W_.biomes&&p.y<W_.water-6;const spd=230*(1+.08*P.up.spd)*(swim?.65:1);if(swim&&Math.random()<.08)burst3(p.x,W_.water+2,p.z,'#bfe6ff',3,60);
 if(il>.1){const nx=ix/Math.max(1,il),nz=iz/Math.max(1,il);const fx=-Math.sin(RT.cy),fz=-Math.cos(RT.cy);const rx=-fz,rz=fx;
  const mx=(fx*nz+rx*nx),mz=(fz*nz+rz*nx);p.face=Math.atan2(mx,mz);moveEnt(p,mx*spd*dt,mz*spd*dt,20);p.walk+=dt*10}
 if((K[' ']||RT.jumpReq)&&p.y<=ground(p.x,p.z)+1){p.vy=430;RT.jumpReq=false;sfx('whoosh')}
 p.vy-=1150*dt;p.y+=p.vy*dt;const gy=ground(p.x,p.z);if(p.y<gy){p.y=gy;p.vy=0}
 if(RT.mouseHeld&&RT.mxy)shoot(aimAt(RT.mxy[0],RT.mxy[1]));else if(K.f||RT.fireHeld)shoot();
 // player model
 const pm=p.m,U=pm.userData;pm.position.set(p.x,p.y,p.z);let dr=p.face-pm.rotation.y;dr=Math.atan2(Math.sin(dr),Math.cos(dr));pm.rotation.y+=dr*Math.min(1,dt*12);
 p.swing=Math.max(0,(p.swing||0)-dt);
 if(p.kind==='hero'){U.ra.rotation.x=p.swing>0?-2.7+Math.sin(p.swing/.3*Math.PI)*1.6:-2.7+Math.sin(RT.t*2)*.05;pm.children.forEach(c=>{});pm.rotation.z=il>.1?Math.sin(p.walk)*.05:0;const f=1+Math.sin(RT.t*12)*.15;U.flame.scale.setScalar(.26*f)}
 else{if(U.legs)for(const [lg,sd] of U.legs)lg.rotation.x=il>.1?Math.sin(p.walk)*.6*sd:0;if(U.arm)U.arm.rotation.x=p.swing>0?U.armBase-1.1*Math.sin(p.swing/.3*Math.PI):U.armBase}
 // healing at tower
 RT.healing=false;if(!RT.dun&&(Math.hypot(p.x,p.z)<230||(RT.btow||[]).some(t=>Math.hypot(p.x-t.x,p.z-t.z)<230))){RT.healing=true;p.hp=Math.min(pmax(),p.hp+pmax()*.25*dt);let rv=false;for(const r of P.roster){if(r.hp!=null&&r.hp<=0){r.hp=1;rv=true}}if(rv){syncAllies();toastHint('Your monsters are healed and back on your team!')}for(const a of RT.allies){a.hp=Math.min(a.max,a.hp+a.max*.25*dt);a.rec.hp=a.hp}}
 // spawns
 enemySpells(dt);
 if(RT.fb&&RT.fb.mons.every(e=>e.dead))finishFinal();
 if(!RT.dun){if(!RT.fb){RT.spT=(RT.spT||0)-dt;if(RT.spT<=0){RT.spT=.7;spawnOver()}}}
 else if(!RT.bossSpawned){const D=RT.dun,[x0,z0,x1,z1]=D.bossRoom,[ax,az]=D.cell2w(x0,z0),[bx,bz]=D.cell2w(x1,z1);if(p.x>ax-CS/2&&p.x<bx+CS/2&&p.z>az-CS/2&&p.z<bz+CS/2+20){RT.bossSpawned=true;
   if(D.i>=100&&!P.fld[fk(D.i-100)]){const W=WORLDS[P.world],k=D.i-100;const b=makeMon(W.field[k].spec,D.boss[0],D.boss[1],true,MULT[P.world]*(1.6+k*.22));b.field=k;RT.bossE=b;banner(b.name+'!','Field boss '+(fieldDone()+1)+' of '+W.field.length,2.5);sfx('boss')}
   if(D.i<3&&!P.boss[bossKey(P.world,D.i)]){const b=makeMon(WORLDS[P.world].bosses[D.i],D.boss[0],D.boss[1],true,wMult());RT.bossE=b;banner(b.name+'!','The boss of the '+D.land.name,2.5);sfx('boss')}}}
 // monsters
 const aggro=RT.dun?560:420;
 for(const e of RT.mons){if(e.dead)continue;e.fl-=dt;e.swing=Math.max(0,e.swing-dt);
  if(e.emerge>0){e.emerge-=dt;animMon(e,dt,false);continue}
  if(!RT.dun&&!e.fb&&Math.hypot(e.x-p.x,e.z-p.z)>1900){e.dead=true;e.m.removeFromParent();continue}
  let moving=false;
  if(e.frozen>0){e.frozen-=dt}else{
   let tg=null,td=1e9;for(const t of [p,...RT.allies]){if(t===p&&RT.respawnT>0)continue;const d=Math.hypot(t.x-e.x,t.z-e.z);if(d<td){td=d;tg=t}}
   if(tg&&(td<aggro||e.boss||e.fb)){e.face=Math.atan2(tg.x-e.x,tg.z-e.z);const reach=e.atk==='melee'?e.r*1.2+28:e.stop;
    if(td>reach){moveEnt(e,Math.sin(e.face)*e.sp*dt,Math.cos(e.face)*e.sp*dt,e.r*.6);moving=true}
    else{e.cdT-=dt;if(e.cdT<=0){e.cdT=e.cd;e.swing=.35;if(e.atk==='melee'){hurtTarget(tg,e.hit)}else{const m=e.atk==='arrow'||e.atk==='spear'?new T.Mesh(CYL(),SM(0xd9c9a3)):new T.Mesh(SPH(),SM(0xff7a1a,{e:0xff5a1a,ei:1.5}));
      if(e.atk==='arrow'||e.atk==='spear'){m.scale.set(1.5,22,1.5);m.rotation.x=Math.PI/2}else m.scale.setScalar(e.boss?14:8);const h=e.y+e.r*1.3;m.position.set(e.x,h,e.z);scene.add(m);
      const d=Math.hypot(tg.x-e.x,tg.z-e.z)||1,v=e.atk==='fire'?380:520;RT.eproj.push({m,x:e.x,y:h,z:e.z,vx:(tg.x-e.x)/d*v,vz:(tg.z-e.z)/d*v,vy:((tg.y+40)-h)/(d/v),life:d/v+.3,dmg:e.hit,tg,rot:e.atk!=='fire'});sfx(e.atk==='fire'?'whoosh':'arrow')}}}}
   else{const hx=e.home[0]-e.x,hz=e.home[1]-e.z;if(!e.wt||e.wt<RT.t){e.wt=RT.t+2+Math.random()*3;e.wa=Math.random()*6.283}if(Math.hypot(hx,hz)>300)e.wa=Math.atan2(hx,hz);e.face=e.wa;moveEnt(e,Math.sin(e.wa)*e.sp*.35*dt,Math.cos(e.wa)*e.sp*.35*dt,e.r*.6);moving=true}}
  e.y=ground(e.x,e.z);animMon(e,dt,moving)}
 RT.mons=RT.mons.filter(e=>!e.dead);
 // allies
 RT.allies.forEach((a,k)=>{a.fl-=dt;a.swing=Math.max(0,a.swing-dt);let moving=false;let tg=null,td=1e9;
  for(const e of RT.mons){if(e.dead||e.emerge>0)continue;const d=Math.hypot(e.x-a.x,e.z-a.z),dp=Math.hypot(e.x-p.x,e.z-p.z);if(dp<520&&d<td){td=d;tg=e}}
  if(Math.hypot(a.x-p.x,a.z-p.z)>800){a.x=p.x-Math.sin(p.face)*60;a.z=p.z-Math.cos(p.face)*60}
  if(tg){a.face=Math.atan2(tg.x-a.x,tg.z-a.z);const reach=a.atk==='melee'?a.r+tg.r+18:240;if(td>reach){moveEnt(a,Math.sin(a.face)*a.sp*dt,Math.cos(a.face)*a.sp*dt,a.r*.6);moving=true}
   else{a.cdT-=dt;if(a.cdT<=0){a.cdT=a.cd;a.swing=.35;if(a.atk==='melee')dmgMon(tg,a.hit,'a');else{const m=new T.Mesh(SPH(),SM(0x6ad1ff,{e:0x3f9fe8,ei:1.4}));m.scale.setScalar(7);const h=a.y+a.r;m.position.set(a.x,h,a.z);scene.add(m);RT.fproj.push({m,x:a.x,y:h,z:a.z,tg,vx:0,vz:0,life:2,dmg:a.hit,own:'a'})}}}}
  else{const ang=p.face+Math.PI+(k-1)*.7,gx=p.x+Math.sin(ang)*90,gz=p.z+Math.cos(ang)*90,d=Math.hypot(gx-a.x,gz-a.z);if(d>30){a.face=Math.atan2(gx-a.x,gz-a.z);moveEnt(a,(gx-a.x)/d*Math.min(d*3,a.sp)*dt,(gz-a.z)/d*Math.min(d*3,a.sp)*dt,a.r*.6);moving=true}}
  a.y=ground(a.x,a.z);a.rec.hp=a.hp;animMon(a,dt,moving)});
 // projectiles
 for(const b of RT.fproj){b.life-=dt;if(b.tg&&!b.tg.dead){const dx=b.tg.x-b.x,dz=b.tg.z-b.z,dy=(b.tg.y+b.tg.r)-b.y,d=Math.hypot(dx,dz,dy)||1,v=b.own==='g'?420:b.own==='p'?760*(1+.2*(P.up.fbs||0)):760;b.vx+=(dx/d*v-b.vx)*Math.min(1,dt*(b.own==='p'?6:4));b.vz+=(dz/d*v-b.vz)*Math.min(1,dt*(b.own==='p'?6:4));b.y+=dy/d*v*dt*.9}
  b.x+=b.vx*dt;b.z+=b.vz*dt;b.m.position.set(b.x,b.y,b.z);if(b.own==='p'&&Math.random()<.6)burst3(b.x,b.y,b.z,Math.random()<.5?'#ffd23f':'#ff5a1a',1,30);
  for(const e of RT.mons){if(e.dead||e.emerge>0)continue;if(Math.hypot(e.x-b.x,e.z-b.z)<e.r*1.2+12&&Math.abs(b.y-(e.y+e.r))<e.r*2+30){dmgMon(e,b.dmg,b.own);burst3(b.x,b.y,b.z,b.own==='g'?'#7dff9a':'#ff9b3d',8,120);sfx('hit');
    if(b.own==='g'&&b.bounce>0){b.bounce--;b.tg=RT.mons.find(o=>!o.dead&&o!==e);if(b.tg)break}b.life=0;break}}
  if(RT.dun&&!walkable(b.x,b.z))b.life=0;if(b.life<=0)b.m.removeFromParent()}
 RT.fproj=RT.fproj.filter(b=>b.life>0);
 for(const b of RT.eproj){b.life-=dt;b.x+=b.vx*dt;b.z+=b.vz*dt;b.y+=b.vy*dt;b.m.position.set(b.x,b.y,b.z);if(b.rot)b.m.lookAt(b.x+b.vx,b.y+b.vy,b.z+b.vz),b.m.rotateX(Math.PI/2);
  const t=b.tg;if(t&&Math.hypot(t.x-b.x,t.z-b.z)<30&&(t===p?RT.respawnT<=0:RT.allies.includes(t))){hurtTarget(t,b.dmg);b.life=0;burst3(b.x,b.y,b.z,'#ffffff',6,100)}
  if(RT.dun&&!walkable(b.x,b.z))b.life=0;if(b.life<=0)b.m.removeFromParent()}
 RT.eproj=RT.eproj.filter(b=>b.life>0);
 // spell effects
 for(const f of RT.fx){f.t+=dt;
  if(f.k==='ring'){const s=f.rad*Math.min(1,f.t/(f.dur*.6));f.m.scale.set(s,s,s*40/f.rad+1);f.m.material.opacity=1-f.t/f.dur;if(f.t>=f.dur)f.m.removeFromParent()}
  if(f.k==='dot'||f.k==='pool'){const cx=f.k==='dot'?p.x:f.x,cz=f.k==='dot'?p.z:f.z;f.tick-=dt;if(f.tick<=0){f.tick=.25;for(const e of RT.mons)if(!e.dead&&Math.hypot(e.x-cx,e.z-cz)<f.rad)dmgMon(e,f.dps*.25,'s')}
   for(let i=0;i<4;i++){const a=Math.random()*6.283,d=Math.random()*f.rad;burst3(cx+Math.cos(a)*d,ground(cx,cz)+(f.k==='dot'?20+Math.random()*80:4),cz+Math.sin(a)*d,f.col,1,f.k==='dot'?60:20)}}
  if(f.k==='stairs'){const n=Math.min(f.steps.length,Math.floor(f.t/.03));for(let i=0;i<n;i++)f.steps[i].visible=true;const q=clamp((f.t-.6)/2.8,0,1),k=q*(f.path.length-1),i0=Math.floor(k),i1=Math.min(f.path.length-1,i0+1),u=k-i0,A=f.path[i0],B=f.path[i1];
   f.H.position.set(A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,A[2]+(B[2]-A[2])*u);f.H.rotation.y=-A[3]+Math.PI;f.H.visible=f.t>.5;const U=f.H.userData;if(U.legs)U.legs.forEach(([l,sd])=>l.rotation.x=Math.sin(f.t*12)*.5*sd);if(U.arm)U.arm.rotation.x=f.t>3.4?-2.6:U.armBase;
   if(f.t>=f.dur)f.g.removeFromParent()}
  if(f.k==='meteor'){while(f.n<14&&f.t>f.n*.2){f.n++;const cand=RT.mons.filter(e=>!e.dead&&Math.hypot(e.x-p.x,e.z-p.z)<f.rad);const e=cand[Math.floor(Math.random()*cand.length)];const tx=e?e.x:p.x+(Math.random()-.5)*f.rad,tz=e?e.z:p.z+(Math.random()-.5)*f.rad;
    const m=new T.Mesh(new T.IcosahedronGeometry(16,1),SM(0x5a2a12,{flat:1}));m.position.set(tx,ground(tx,tz)+600,tz);scene.add(m);RT.fx.push({k:'met',m,x:tx,z:tz,t:0,dur:9,dmg:f.dmg})}}
  if(f.k==='met'){f.m.position.y-=900*dt;f.m.rotation.x+=.2;burst3(f.x,f.m.position.y+10,f.z,'#ff7a1a',1,20);if(f.m.position.y<=ground(f.x,f.z)){f.t=f.dur;f.m.removeFromParent();RT.shake=Math.min(.5,RT.shake+.15);sfx('boom');burst3(f.x,ground(f.x,f.z)+10,f.z,'#ff7a1a',20,240);for(const e of RT.mons)if(!e.dead&&Math.hypot(e.x-f.x,e.z-f.z)<100)dmgMon(e,f.dmg,'s')}}}
 RT.fx=RT.fx.filter(f=>f.t<f.dur);
 for(const q of PARTS){q.life-=dt;q.vy-=300*dt;q.m.position.x+=q.vx*dt;q.m.position.y+=q.vy*dt;q.m.position.z+=q.vz*dt;q.m.scale.multiplyScalar(.985);if(q.life<=0)q.m.removeFromParent()}
 for(let i=PARTS.length-1;i>=0;i--)if(PARTS[i].life<=0)PARTS.splice(i,1);
 // interactions
 let hint='';const near=(x,z,d)=>Math.hypot(p.x-x,p.z-z)<d;
 for(const c of RT.chests)if(!c.open&&near(c.x,c.z,90)){hint='Press E to open the chest';RT.useT={k:'chest',c}}
 if(!RT.dun){if(ELDER&&near(110,120,130)){hint='Press E to talk to the Elder';RT.useT={k:'elder'}}for(const t of RT.btow||[])if(near(t.ex,t.ez,130)){hint='Press E to talk to the Elder of '+t.name;RT.useT={k:'elder'}}
  for(const L of LANDS)if(near(L.door[0],L.door[1],70)){const nm=/^The /.test(L.name)?L.name.slice(4):L.name;hint=unlocked(P.world,L.i)?'Press E to enter the '+nm:'The '+nm+' is sealed';RT.useT={k:'enter',L}}
  for(const o of ROOTS)if(near(o.x,o.z,90)){if(!o.on){hint='Press E to water the Root of Recreation';RT.useT={k:'root',o}}else if(!(P.spawn&&P.spawn.id===o.id)){hint='Press E to respawn at this root';RT.useT={k:'root',o}}else hint='You will respawn at this root'}
  for(const wp of RT.whirls||[])if(near(wp.x,wp.z,120)){hint=(wp.to<P.world?'Press E to ride the whirlpool up to ':'Press E to dive down the whirlpool into ')+WORLDS[wp.to].name;RT.useT={k:'dive',to:wp.to,wk:wp.k}}
  if(WHIRL&&near(0,240,110)){hint=RT.surf?'Press E to dive down the whirlpool':'Press E to ride the whirlpool up to the surface';RT.useT={k:'whirl'}}
  if(BACKP&&BACKP.visible&&near(160,-60,70)){hint='Press E to travel back to another world';RT.useT={k:'back'}}
  if(finReady()&&near(0,0,280)){hint='Press E to start the FINAL BATTLE!';RT.useT={k:'final'}}
  if(SKYP&&near(SKYP.position.x,SKYP.position.z,70)&&p.y>RT.stairs.h-60){hint='Press E to go up to '+WORLDS[WORLDS[P.world].skyIdx].name;RT.useT={k:'sky'}}
  if(PORTAL.visible&&near(PORTAL.position.x,PORTAL.position.z,70)&&(SKYP||!RT.stairs||p.y>RT.stairs.h-60)){hint='Press E to go to '+(P.world<WORLDS.length-1?WORLDS[WORLDS[P.world].nextIdx??P.world+1].name:GAME.next.name);RT.useT={k:'portal'}}
  if(RT.healing&&!hint)hint='The tower is healing you and your team';}
 else{if(near(RT.dun.exit[0],RT.dun.exit[1],60)){hint='Press E to leave';RT.useT={k:'leave'}}if(RT.dunPortal&&near(RT.dunPortal.x,RT.dunPortal.z,80)){hint='Press E to go to '+WORLDS[P.world+1].name;RT.useT={k:'portal'}}}
 if(!hint)RT.useT=null;
 if(hintT>0){hintT-=dt}else $('hint').textContent=hint;
 const sc=RT.mons.find(e=>!e.dead&&e.emerge<=0&&e.hp<e.max*(e.boss?.2:.45)&&Math.hypot(e.x-p.x,e.z-p.z)-(e.boss?e.r:0)<200);if(sc&&!hint&&hintT<=0)$('hint').textContent='Press R to scout the '+sc.name+'!';
 if(WHIRL)WHIRL.rotation.y+=dt*2.2;for(const wp of RT.whirls||[])wp.g.rotation.y+=dt*2.2;
 for(const o of ROOTS)if(o.on){o.glow.position.y=60+Math.sin(performance.now()/400+o.x)*8;o.live.rotation.y+=dt*.05}
 if(RT.banner>0){RT.banner-=dt;if(RT.banner<=0)$('banner').style.opacity=0}
 RT.shake=Math.max(0,RT.shake-dt);
 if(RAIN&&RAIN.visible){RAIN.position.set(p.x,0,p.z);const ps=RAIN.geometry.attributes.position.array;for(let i=0;i<ps.length;i+=6){let y=ps[i+1]-dt*650;if(y<0)y+=600;ps[i+1]=y;ps[i+4]=y-24}RAIN.geometry.attributes.position.needsUpdate=true}
 if(PORTAL)PORTAL.userData.disk.rotation.z+=dt*2;
 if(WG&&WG.visible)WG.traverse(o=>{if(o.userData.flame)o.userData.flame.scale.y=26*(1+Math.sin(RT.t*12+o.id)*.2);if(o.userData.gey){const v=Math.max(0,Math.sin(RT.t*1.3+o.id));o.userData.gey.scale.y=6+v*110;o.userData.gey.position.y=o.userData.gey.scale.y/2}if(o.userData.float)o.userData.float.position.y=30+Math.sin(RT.t*1.7+o.id)*12});
}

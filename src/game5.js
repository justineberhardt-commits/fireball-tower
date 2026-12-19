// ================= EFFECTS =================
const PARTS=[];
function burst3(x,y,z,col,n,sp){for(let i=0;i<n;i++){if(PARTS.length>350)break;const m=new T.Mesh(SPH(),BM(col));m.scale.setScalar(2+Math.random()*2.5);m.position.set(x,y,z);scene.add(m);const a=Math.random()*6.283,b=Math.random()*1.5;PARTS.push({m,vx:Math.cos(a)*Math.cos(b)*sp*Math.random(),vy:Math.sin(b)*sp*Math.random()+40,vz:Math.sin(a)*Math.cos(b)*sp*Math.random(),life:.5+Math.random()*.5})}}
function ring3(x,z,rad,col,dur){const m=new T.Mesh(new T.TorusGeometry(1,.06,8,48),new T.MeshBasicMaterial({color:col,transparent:true,opacity:.9}));m.rotation.x=-Math.PI/2;m.position.set(x,hgt(x,z)+6,z);scene.add(m);RT.fx.push({k:'ring',m,t:0,dur:dur||.7,rad})}
function banner(t,s,dur){$('banT').textContent=t;$('banS').textContent=s||'';$('banner').style.opacity=1;RT.banner=dur||3}
let hintT=0;function toastHint(t){$('hint').textContent=t;hintT=2.5}
// ================= COMBAT =================
const FBG=()=>{const g=new T.Group();g.add(new T.Mesh(SPH(),SM(0xff5a1a,{e:0xff5a1a,ei:1.5,op:.9})));const c=new T.Mesh(SPH(),SM(0xffd23f,{e:0xffd23f,ei:1.8}));c.scale.setScalar(.55);g.add(c);return g};
function shoot(aim){
 const p=RT.player,cd=.55/(1+.15*P.up.rate);if(RT.atkT>0)return;RT.atkT=cd;
 let best=null,bd=1e9;const fx=Math.sin(p.face),fz=Math.cos(p.face);
 if(aim){best=aim.tg;if(!best)p.face=Math.atan2(aim.x-p.x,aim.z-p.z)}else for(const e of RT.mons){if(e.emerge>0||e.dead)continue;const dx=e.x-p.x,dz=e.z-p.z,d=Math.hypot(dx,dz);if(d>700)continue;const dot=(dx*fx+dz*fz)/(d||1);const sc=d*(dot>.35?1:2.5);if(sc<bd&&(dot>.35||d<320)){bd=sc;best=e}}
 if(best)p.face=Math.atan2(best.x-p.x,best.z-p.z);
 const m=FBG();m.scale.setScalar(9);const h=p.y+55;m.position.set(p.x,h,p.z);scene.add(m);
 RT.fproj.push({m,x:p.x,y:h,z:p.z,tg:best,vx:Math.sin(p.face)*760*(1+.2*(P.up.fbs||0)),vz:Math.cos(p.face)*760*(1+.2*(P.up.fbs||0)),life:1.3,dmg:pdmg()*(Math.random()<.1?2:1),own:'p'});
 p.swing=.3;sfx('shoot');
}
function dmgMon(e,d,src){if(e.dead||e.emerge>0)return;e.hp-=d;e.fl=.12;if(e.hp<=0)killMon(e,src);else if(e.boss)sfx('hit')}
function killMon(e,src){
 e.dead=true;e.m.removeFromParent();burst3(e.x,e.y+e.r,e.z,e.col,e.boss?60:20,e.boss?320:180);sfx(e.boss?'bossdie':'die');
 const xp=Math.round((e.boss?250:8*(e.spec.hp||1))*MULT[P.world]);gainXP(xp);
 const coins=Math.round((e.boss?150:2+Math.random()*4)*MULT[P.world]);P.coins+=coins;
 for(const k of P.spells)RT.charge[k]=Math.min(SPELLS[k].need*(1),(RT.charge[k]||0)+(e.boss?6:1));
 if(!e.boss)qEvent('kill');
 if(e.field!=null){P.fld[fk(e.field)]=1;updField();RT.bossE=null;$('boss').hidden=true;const sp=e.spec.spell;let msg=fieldDone()+' of '+WORLDS[P.world].field.length+' field bosses beaten!';if(sp&&SPELLS[sp]&&!P.spells.includes(sp)){P.spells.push(sp);RT.charge[sp]=0;msg+=' New spell: '+SPELLS[sp].name+'!'}
  if(fieldDone()>=WORLDS[P.world].field.length)msg='All field bosses beaten! Go to the tower for the GIANT MIDDLE BATTLE!';setTimeout(()=>banner(e.name+' defeated!',msg,4),400);save()}
 else if(e.boss&&!e.fb)bossDown(e);
 if(e.fbBoss){RT.bossE=null;$('boss').hidden=true}
 if(GAME.nicolo&&!P.freed&&e.spec&&e.spec.name==='Atlas, Holder of the Sky')setTimeout(freeNicolo,1500);
 offerCap(e);
}
// ===== team limit 50, extras go to the Depot =====
const TEAMMAX=50;function teamCount(){return P.roster.filter(r=>!r.dep).length}
function monScore(r){try{const st=allyStats(r);return rar(st.spec)*1e7+st.max+st.hit*8}catch(e){return 0}}
function weakestTeam(){let w=-1,ws=1e18;P.roster.forEach((r,i)=>{if(r.dep||P.party.includes(i))return;const sc=monScore(r);if(sc<ws){ws=sc;w=i}});return w}
function depotCheck(){if(teamCount()<=TEAMMAX)return;const w=weakestTeam();if(w<0)return;const r=P.roster[w];r.dep=1;setTimeout(()=>banner('Your team is full!',r.name+' went to the Depot, so your strongest and rarest monsters stay on your team.',3.5),3300)}
function partyAdd(i){const r=P.roster[i];if(!r||r.dep)return;if(P.party.length<3){P.party.push(i);return}
 const ns=allyStats(r);let w=-1,ws=1e18;P.party.forEach((j,k)=>{const os=allyStats(P.roster[j]);if(!(ns.max>os.max&&ns.hit>os.hit))return;const sc=monScore(P.roster[j]);if(sc<ws){ws=sc;w=k}});if(w>=0){const old=P.roster[P.party[w]].name;P.party[w]=i;setTimeout(()=>banner(r.name+' joined your party!','It has more attack and HP than '+old+', so it switched in. '+old+' is still on your team.',3.5),3300)}}
function teamFix(){let g=0;while(teamCount()>TEAMMAX&&g++<5000){const w=weakestTeam();if(w<0)break;P.roster[w].dep=1}P.party=P.party.filter(i=>P.roster[i]&&!P.roster[i].dep)}
// ===== capture choice after every defeated monster =====
function capRec(e){const W=WORLDS[P.world];if(e.field!=null)return{w:P.world,fld:e.field,s:-1};const bi=W.bosses.indexOf(e.spec);if(bi>=0)return{w:P.world,b:bi,s:-1};if(e.spec===W.final)return{w:P.world,f:1,s:-1};
 for(let w=0;w<WORLDS.length;w++){const k=WORLDS[(P.world+w)%WORLDS.length].species.indexOf(e.spec);if(k>=0)return{w:(P.world+w)%WORLDS.length,s:k}}
 for(let w=0;w<WORLDS.length;w++){const k=WORLDS[w].bosses.indexOf(e.spec);if(k>=0)return{w,b:k,s:-1}}return null}
function freeNicolo(){P.freed=1;if(RT.atlasG)atlasFigs(RT.atlasG);banner('You beat Atlas! Nicolo is free!','Atlas takes the sky back... but Kronos grabs Nicolo and drags him down to Tartarus! Win the Giant Middle Battle in the Great World to open the Underworld.',9);sfx('level');updLocks();save()}
function haveMon(n){return P.roster.some(r=>r.name===n)}
function offerCap(e){if(haveMon(e.name))return;const rec=capRec(e);if(!rec)return;if(rec.s===-1){RT.cap={rec,name:e.name,spec:e.spec,boss:true};setTimeout(()=>doCap(true),1200);return}let o=$('capO');if(!o){o=document.createElement('div');o.id='capO';o.style.cssText='position:fixed;left:50%;bottom:110px;transform:translateX(-50%);background:rgba(20,24,40,.94);border:3px solid #ffd23f;border-radius:16px;padding:14px 22px;color:#fff;font:600 17px system-ui;z-index:50;flex-direction:column;align-items:center';for(const ev of['pointerdown','mousedown','mouseup','click','touchstart'])o.addEventListener(ev,q=>q.stopPropagation());document.body.appendChild(o)}
 const tok=(RT.capTok||0)+1;RT.capTok=tok;RT.cap={rec,name:e.name,spec:e.spec,boss:!!e.boss};
 o.innerHTML='<div style="text-align:center;font-size:20px">Capture <b>'+esc(e.name)+'</b>?<br>'+rarTag(e.spec)+'</div><div style="display:flex;gap:14px;justify-content:center;margin-top:8px"><button id="capY" style="font-size:22px;padding:10px 34px">Yes</button><button id="capN" class="ghost" style="font-size:22px;padding:10px 34px">No</button></div>';o.hidden=false;o.style.display='flex';o.style.flexDirection='column';
 $('capY').onclick=()=>doCap(true);$('capN').onclick=()=>doCap(false);setTimeout(()=>{if(RT.capTok===tok)doCap(false)},15000)}
function doCap(yes){const c=RT.cap,o=$('capO');RT.cap=null;RT.capTok=(RT.capTok||0)+1;if(o){o.hidden=true;o.style.display='none'}if(!c||!yes)return;if(haveMon(c.name))return;
 P.roster.push(Object.assign({name:c.name,hp:null},c.rec));depotCheck();P.scouted[c.name]=1;partyAdd(P.roster.length-1);syncAllies();
 banner(c.name+' joined your team!',RARN[rar(c.spec)]+' monster! '+(P.party.includes(P.roster.length-1)?'It will fight by your side.':'Open the menu to add it to your party.'),3);sfx('level');qEvent('scout');
 if(GAME.next&&P.fin[WORLDS.length-1]&&allScouted())updLocks();save()}
// ===== monster spells: drakes/bats/owls (dragon kind) and every boss =====
const EW=[];const _discG=new T.CircleGeometry(1,32),_ringG=new T.TorusGeometry(1,.05,6,40);
function enemyWarn(x,z,r,dmg,col,delay){const y=hgt(x,z)+3,c=new T.Color(col);const d=new T.Mesh(_discG,new T.MeshBasicMaterial({color:c,transparent:true,opacity:.25,depthWrite:false}));d.rotation.x=-Math.PI/2;d.scale.setScalar(r);d.position.set(x,y,z);
 const rg=new T.Mesh(_ringG,new T.MeshBasicMaterial({color:c}));rg.rotation.x=-Math.PI/2;rg.scale.set(r,r,r*3);rg.position.set(x,y+1,z);scene.add(d,rg);EW.push({x,z,r,dmg,col,t:delay,t0:delay,d,rg})}
function enemyCast(e){const p=RT.player,sp=SPELLS[e.spec.spell],col=sp?sp.col:(e.col||'#ff6a3a');const hitD=e.hit*(e.boss?1.1:.8);
 burst3(e.x,e.y+e.r*1.5,e.z,col,14,160);sfx('spell');
 if(e.boss){const nm=sp?sp.name:'a giant attack';toastHint(e.name+' used '+nm+'!');
  enemyWarn(p.x,p.z,120,hitD,col,1.1);for(let i=0;i<3;i++){const a=Math.random()*6.283,d=120+Math.random()*160;enemyWarn(p.x+Math.cos(a)*d,p.z+Math.sin(a)*d,100,hitD*.8,col,1.3+i*.25)}
  if(sp&&(sp.type==='nova'||sp.type==='knock'||sp.type==='freeze'))enemyWarn(e.x,e.z,Math.min(420,e.r*3+160),hitD,col,1.5)}
 else enemyWarn(p.x+(Math.random()-.5)*40,p.z+(Math.random()-.5)*40,95,hitD,col,1.2)}
function enemySpells(dt){const p=RT.player;
 for(const e of RT.mons){if(e.dead||e.emerge>0||!(e.boss||e.kind==='dragon'))continue;if(e.sT==null)e.sT=2.5+Math.random()*4;e.sT-=dt;
  if(e.sT<=0){e.sT=e.boss?5.5+Math.random()*3:7+Math.random()*5;if((e.frozen||0)<=0&&Math.hypot(e.x-p.x,e.z-p.z)<(e.boss?900:650)&&!(RT.respawnT>0))enemyCast(e)}}
 for(let i=EW.length-1;i>=0;i--){const w=EW[i];w.t-=dt;const k=1-w.t/w.t0;w.d.material.opacity=.18+.35*k;w.rg.scale.set(w.r*(.3+.7*k),w.r*(.3+.7*k),w.r*3);
  if(w.t<=0){scene.remove(w.d,w.rg);w.d.material.dispose();w.rg.material.dispose();EW.splice(i,1);burst3(w.x,hgt(w.x,w.z)+20,w.z,w.col,18,220);ring3(w.x,w.z,w.r,w.col,.5);
   if(Math.hypot(p.x-w.x,p.z-w.z)<w.r+18)hurtTarget(p,w.dmg);for(const a of RT.allies.slice())if(Math.hypot(a.x-w.x,a.z-w.z)<w.r+a.r)hurtTarget(a,w.dmg*.7)}}}
function clearWarn(){for(const w of EW){scene.remove(w.d,w.rg)}EW.length=0}
function finReady(){if(GAME.nicolo&&P.world===0&&!P.freed)return false;return !RT.dun&&!RT.fb&&(!WORLDS[P.world].surf||RT.surf)&&(WORLDS[P.world].field?fieldDone()>=WORLDS[P.world].field.length:!!P.boss[bossKey(P.world,2)])&&!P.fin[P.world]}
function startFinal(){const W=WORLDS[P.world],m=wMult();RT.fb={mons:[],n:0};
 const LS=W.field?Array.from({length:30},()=>W.species[Math.floor(Math.random()*W.species.length)]):W.species;
 LS.forEach((s,i)=>{const a=i/LS.length*Math.PI*2,d=850+Math.random()*250;const e=makeMon(s,Math.cos(a)*d,Math.sin(a)*d,false,m);e.fb=1;e.emerge=.6+Math.random()*.8;RT.fb.mons.push(e)});
 const B=makeMon(W.final,0,-1000,true,m);B.fb=1;B.fbBoss=1;RT.bossE=B;RT.fb.mons.push(B);RT.fb.n=RT.fb.mons.length;
 if(W.field){const p=RT.player;HEROLIST.filter(h=>h.id!==P.hero).slice(0,4).forEach((h,k)=>{const e={rec:{name:h.name,hp:null,npc:1},spec:{name:h.name,kind:'hero'},name:h.name,kind:'hero',r:17.2,x:p.x+(k-1.5)*70,z:p.z-80,y:p.y,wob:k,fl:0,swing:0,cdT:0,atk:'ranged',cd:.55,hit:pdmg()*.9,max:pmax()*3,sp:330};e.hp=e.max;
  e.m=heroModel(h.id);const ring=M3(new T.TorusGeometry(26,2,6,24),SM(0xffd23f,{e:0xffd23f,ei:1.2}),e.m,1,1,1,0,2,0);ring.rotation.x=Math.PI/2;scene.add(e.m);RT.allies.push(e)});
  banner('THE GIANT MIDDLE BATTLE!','The other heroes are fighting on YOUR side! Beat '+W.final.name+'!',5);sfx('boss');return}
 banner('FINAL BATTLE!','Every monster in '+W.name+' is charging the tower, and '+W.final.name+' is coming!',4);sfx('boss')}
function finishFinal(){const w=P.world;RT.fb=null;P.fin[w]=1;if(GAME.nicolo&&WORLDS[w].tartarus&&!P.rescued){P.rescued=1;setTimeout(()=>banner('You saved Nicolo!','You beat Kronos and rescued Nicolo from Tartarus. You beat Fireball Tower 8!',9),4500)}P.maxWorld=Math.max(P.maxWorld,Math.min(WORLDS.length-1,WORLDS[w].nextIdx??w+1));const bonus=Math.round(200*MULT[w]);P.coins+=bonus;
 const last=w===WORLDS.length-1||WORLDS[w].noPortal;banner('You won the Final Battle!',(WORLDS[w].noPortal?'You conquered '+WORLDS[w].name+'!':!last?'A portal to '+WORLDS[WORLDS[w].nextIdx??w+1].name+' opened at the tower!':GAME.next?(allScouted()?'A portal to '+GAME.next.name+' opened at the tower!':'Scout all 20 monsters in this world ('+scoutedCount()+' of '+needList().length+') to open the portal to '+GAME.next.name+'!'):'You beat the whole game!')+' +'+bonus+' coins',5);sfx('level');updLocks();save()}
function bossDown(e){const D=RT.dun;const key=bossKey(P.world,D.i);P.boss[key]=true;const sp=e.spec.spell;let msg='';
 if(sp&&!P.spells.includes(sp)){P.spells.push(sp);msg='New spell: '+SPELLS[sp].name+'! ';}
 const c=addChest(D.boss[0],D.boss[1]+80,'boss'+key,scene);
 if(D.i===2&&!P.fin[P.world])msg+='Now go back to the tower for the FINAL BATTLE!';
 banner(e.name+' defeated!',msg,4);qEvent('boss',D.i);save();$('boss').hidden=true}
function gainXP(x){P.xp+=x;while(P.xp>=need()){P.xp-=need();P.lvl++;RT.player.hp=pmax();banner('Level '+P.lvl+'!','You are stronger, and your health is full.',2);sfx('level')}}
function hurtTarget(t,d){if(t===RT.player){if(RT.godT>0)return;t.hp-=d;RT.shake=Math.min(.4,RT.shake+.12);sfx('hurt');if(t.hp<=0)playerDown()}else{t.hp-=d;t.fl=.12;if(t.hp<=0){t.rec.hp=0;t.m.removeFromParent();burst3(t.x,t.y+20,t.z,'#8fe3ff',14,150);RT.allies=RT.allies.filter(a=>a!==t);toastHint(t.rec.name+' fainted! Heal them at the tower.')}}}
function playerDown(){const p=RT.player;p.hp=0;sfx('lose');banner('You were defeated!','Back to the tower. You dropped some coins.',3);P.coins=Math.floor(P.coins*.9);
 RT.respawnT=2.2}
// ================= ALLIES =================
function allyStats(rec){const bo=rec.b!=null||!!rec.f||rec.fld!=null,spec=rec.fld!=null?WORLDS[rec.w].field[rec.fld].spec:rec.f?WORLDS[rec.w].final:bo?WORLDS[rec.w].bosses[rec.b]:WORLDS[rec.w].species[rec.s],B=BASE[spec.kind];return{max:B.hp*(spec.hp||1)*MULT[rec.w]*2.2*(bo?4:RARM[rar(spec)]),hit:B.hit*(spec.hit||1)*Math.pow(MULT[rec.w],.85)*(bo?2.5:RARM[rar(spec)])*(spec.kind==="dragon"&&!bo?1.4:1)*(1+.2*P.up.team)*(1+.06*(P.lvl-1)),spec,B}}
function syncAllies(){for(const a of RT.allies)a.m.removeFromParent();RT.allies=[];const p=RT.player;
 P.party.forEach((idx,k)=>{const rec=P.roster[idx];if(!rec||(rec.hp!=null&&rec.hp<=0))return;const st=allyStats(rec),spec=st.spec;
  const e={rec,spec,name:spec.name,kind:spec.kind,tier:spec.tier||0,col:spec.col,acc:spec.acc,horns:spec.horns,hydra:spec.hydra,cyclops:spec.cyclops,god:spec.god?GODS[spec.god]:null,r:st.B.r*(spec.r||1),x:p.x+(k-1)*60,z:p.z-60,y:p.y,wob:k,fl:0,swing:0,cdT:0};
  e.atk=spec.atk||(e.god?GODATK[e.god.wpn]||'melee':st.B.atk);e.cd=st.B.cd;e.hit=st.hit;e.max=st.max;if(rec.hp==null)rec.hp=e.max;e.hp=Math.min(rec.hp,e.max);e.sp=Math.max(st.B.sp*(spec.sp||1)*1.4,300);
  e.m=monModel(e);const ring=M3(new T.TorusGeometry(1,.08,6,24),SM(0x6ad1ff,{e:0x6ad1ff,ei:1.2}),e.m,1.1,1.1,1.1,0,.05,0);ring.rotation.x=Math.PI/2;scene.add(e.m);RT.allies.push(e)})}
function scout(){
 if(RT.scoutT>0)return;const p=RT.player;let best=null,bd=1e9;
 for(const e of RT.mons){if(e.dead||e.emerge>0)continue;const d=Math.hypot(e.x-p.x,e.z-p.z)-(e.boss?e.r:0);if(d<200&&d<bd){bd=d;best=e}}
 if(!best){toastHint('Get close to a monster first!');return}
 if(haveMon(best.name)){toastHint('You already captured a '+best.name+'. You can only have one of each monster!');return}
 const lim=best.boss?.2:.45;if(best.hp>best.max*lim){toastHint(best.boss?best.name+' is too strong. Get it below 20% health to capture it!':best.name+' is too strong. Weaken it below half health!');return}
 RT.scoutT=1;const ch=best.boss?.25+.5*(1-best.hp/(best.max*lim)):.3+.7*(1-best.hp/(best.max*lim));
 if(best.boss){if(Math.random()<ch){const bi=WORLDS[P.world].bosses.indexOf(best.spec);killMon(best);RT.bossE=null;P.roster.push(best.field!=null?{w:P.world,fld:best.field,s:-1,name:best.name,hp:null}:bi<0?{w:P.world,f:1,s:-1,name:best.name,hp:null}:{w:P.world,b:bi,s:-1,name:best.name,hp:null});depotCheck();P.scouted[best.name]=1;partyAdd(P.roster.length-1);syncAllies();setTimeout(()=>banner(best.name+' joined your team!','Legendary! A giant boss ally! It is super strong.',3.5),1600);sfx('level');save()}else{toastHint(best.name+' broke free! Keep trying.');sfx('hurt');best.fl=.3}return}
 if(Math.random()<ch){best.dead=true;best.m.removeFromParent();burst3(best.x,best.y+20,best.z,'#8fe3ff',30,200);
  const W=WORLDS[P.world],si=W.species.indexOf(best.spec);P.roster.push({w:P.world,s:si,name:best.name,hp:null});depotCheck();P.scouted[best.name]=1;if(GAME.next&&P.fin[WORLDS.length-1]&&allScouted()){updLocks();setTimeout(()=>banner('Portal open!','A portal to '+GAME.next.name+' opened at the tower!',4),3200)}
  partyAdd(P.roster.length-1);syncAllies();
  banner(best.name+' joined your team!',RARN[rar(best.spec)]+' monster! '+(P.party.includes(P.roster.length-1)?'It will fight by your side.':'Open the menu to add it to your party.'),3);sfx('level');qEvent('scout');save()}
 else{toastHint(best.name+' broke free! Try again.');sfx('hurt');best.fl=.3}
}
// ================= SPELLS =================
function hadesStairs(x,z){const g=new T.Group();g.position.set(x,hgt(x,z),z);scene.add(g);
 const hole=M3(new T.CircleGeometry(150,48),SM(0x07020c,{e:0x3a0a5a,ei:.6}),g,1,1,1,0,1.5,0);hole.rotation.x=-Math.PI/2;hole.castShadow=false;
 const rim=M3(new T.TorusGeometry(150,5,8,60),SM(0xb14cff,{e:0xb14cff,ei:1.5}),g,1,1,1,0,2,0);rim.rotation.x=Math.PI/2;
 const steps=[],path=[],N=22;for(let i=0;i<N;i++){const a=i/N*Math.PI*1.6,rr=150,y=-60+i*8,sx=Math.cos(a)*rr,sz=Math.sin(a)*rr;const st=M3(BOX(),SM(0x2a2338,{r:.9}),g,34,6,18,sx,y,sz);st.rotation.y=-a;st.visible=false;steps.push(st);path.push([sx,y+5,sz,a])}
 const H=monModel({kind:'god',god:GODS.hades,tier:0,col:'#111114',acc:'#b14cff',r:1});H.scale.setScalar(30);g.add(H);
 RT.fx.push({k:'stairs',g,steps,path,H,t:0,dur:4.6})}

function cast(k){const s=SPELLS[k];if(!s||!P.spells.includes(k)||(RT.charge[k]||0)<s.need||RT.menu)return;RT.charge[k]=0;const p=RT.player,D=pdmg();
 const near=rad=>RT.mons.filter(e=>!e.dead&&e.emerge<=0&&Math.hypot(e.x-p.x,e.z-p.z)<rad+e.r);
 if(s.type==='nova'){for(const e of near(s.rad))dmgMon(e,D*s.dmg,'s');ring3(p.x,p.z,s.rad,s.col);ring3(p.x,p.z,s.rad*.7,s.col,.5);sfx('spell')}
 if(s.type==='knock'){for(const e of near(s.rad)){dmgMon(e,D*s.dmg,'s');const d=Math.hypot(e.x-p.x,e.z-p.z)||1;e.x+=(e.x-p.x)/d*160;e.z+=(e.z-p.z)/d*160}RT.shake=1;ring3(p.x,p.z,s.rad,s.col,1);sfx('rumble')}
 if(s.type==='freeze'){for(const e of near(s.rad)){dmgMon(e,D*s.dmg,'s');e.frozen=s.dur;e.fz=s.vine?'vine':'ice'}ring3(p.x,p.z,s.rad,s.col);sfx('spell')}
 if(s.type==='dot'||s.type==='pool')RT.fx.push({k:s.type,t:0,dur:s.dur,rad:s.rad,dps:D*s.dmg*4,x:p.x,z:p.z,col:s.col,tick:0});
 if(s.type==='meteor')RT.fx.push({k:'meteor',t:0,dur:3,n:0,dmg:D*s.dmg,rad:s.rad});
 if(s.type==='heal'){p.hp=Math.min(pmax(),p.hp+pmax()*.6);for(const a of RT.allies)a.hp=Math.min(a.max,a.hp+a.max*.6);for(const r of P.roster)if(r.hp!=null&&r.hp<=0)r.hp=1;syncAllies();burst3(p.x,p.y+40,p.z,'#ff8fd0',40,160);sfx('level')}
 if(s.type==='ghosts'){for(let i=0;i<8;i++){const tg=near(700)[i%Math.max(1,near(700).length)];const m=new T.Mesh(SPH(),SM(0xc8ffd6,{e:0x7dff9a,ei:.9,op:.85}));m.scale.setScalar(10);m.position.set(p.x,p.y+60,p.z);scene.add(m);RT.fproj.push({m,x:p.x,y:p.y+60,z:p.z,tg,vx:Math.cos(i)*300,vz:Math.sin(i)*300,life:3,dmg:D*s.dmg,own:'g',bounce:2})}sfx('spell')}
 if(k==='hades')hadesStairs(p.x,p.z);
 if(s.type==='kill'){for(const e of near(s.rad)){if(e.boss)dmgMon(e,D*s.dmg,'s');else dmgMon(e,e.hp+1,'s')}ring3(p.x,p.z,s.rad,s.col,1.2);RT.shake=.8;sfx('rumble')}
 spKey='';
}

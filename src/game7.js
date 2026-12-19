// ================= CAMERA & RENDER =================
const tmpV=new T.Vector3();
function updCam(dt){const p=RT.player;const pitch=RT.dun?clamp(RT.cp+.55,.95,1.3):clamp(RT.cp,.15,1.2),dist=RT.dun?400:RT.camD;
 const tx=p.x,ty=p.y+50,tz=p.z,cx=tx+Math.sin(RT.cy)*Math.cos(pitch)*dist,cz=tz+Math.cos(RT.cy)*Math.cos(pitch)*dist;let cyy=ty+Math.sin(pitch)*dist;
 if(!RT.dun)cyy=Math.max(cyy,hgt(cx,cz)+30);
 cam.position.lerp(tmpV.set(cx,cyy,cz),Math.min(1,dt*10));if(RT.shake>0)cam.position.x+=(Math.random()-.5)*RT.shake*20;cam.lookAt(tx,ty,tz);
 sun.position.set(p.x-400,p.y+800,p.z+500);sun.target.position.set(p.x,p.y,p.z);plight.position.set(p.x,p.y+120,p.z);
 if(WG&&!RT.dun){const vis=d=>d<4200;}}
// ================= HUD =================
let spKey='';
function hud(){const p=RT.player;{const zb=$('zoomB'),t=RT.dun?'Leave (Z)':'Zoom (Z)';if(zb.textContent!==t)zb.textContent=t}
 {const bb=!RT.dun&&biomeAt(p.x,p.z);if(WORLDS[P.world].tartarus&&GAME.nicolo&&P.freed&&!P.rescued&&!RT.tHint&&!RT.dun){RT.tHint=1;setTimeout(()=>banner('Nicolo is trapped in Tartarus!','Kronos is holding him here. Beat the bosses and then Kronos in the Final Battle to save him!',7),2500)}$('zone').textContent=RT.dun?RT.dun.land.name:RT.atl&&P.world===2&&!RT.surf&&Math.hypot(p.x-RT.atl.x,p.z-RT.atl.z)<RT.atl.r?'The Lost City of Atlantis':(()=>{const tn=!RT.surf&&(RT.towns||[]).find(t=>Math.hypot(p.x-t.x,p.z-t.z)<t.r);return tn?tn.name:0})()||bb&&Math.hypot(p.x,p.z)>650?bb.name:(RT.W&&RT.surf?RT.W.name:WORLDS[P.world].name)}
 $('hpf').style.width=clamp(p.hp/pmax()*100,0,100)+'%';$('hpt').textContent=Math.ceil(Math.max(0,p.hp))+' / '+pmax();$('hpf').style.background=p.hp>pmax()*.5?'#7bd389':p.hp>pmax()*.25?'#ffd23f':'#ff4d6d';
 $('xpf').style.width=(P.xp/need()*100)+'%';$('xpt').textContent='Level '+P.lvl+' · '+P.xp+' / '+need()+' XP';
 $('coins').textContent=P.coins;$('pots').textContent=P.pots;
 if(RT.fb){const left=RT.fb.mons.filter(e=>!e.dead).length;$('quest').innerHTML='<div class="small" style="font-weight:800;color:#ff7a5a">FINAL BATTLE</div><b>Defeat every monster!</b><div class="small">'+left+' of '+RT.fb.n+' left</div>'}else if(!RT.dun&&!RT.fb&&WORLDS[P.world].field&&!P.fin[P.world]&&!finReady()){$('quest').innerHTML='<div class="small" style="font-weight:800;color:#ff7a5a">FIELD BOSSES</div><b>Find and beat the bosses under the red flags!</b><div class="small">'+fieldDone()+' of '+WORLDS[P.world].field.length+' beaten</div>'}else if(!RT.dun&&!RT.fb&&GAME.next&&P.world===WORLDS.length-1&&P.fin[P.world]&&!allScouted()){$('quest').innerHTML='<div class="small" style="font-weight:800;color:#b14cff">PORTAL TO '+esc(GAME.title).toUpperCase()+'</div>'.replace(esc(GAME.title).toUpperCase(),esc(GAME.next.name.split(':')[0]).toUpperCase())+'<b>Scout every monster in this world!</b><div class="small">'+scoutedCount()+' of '+needList().length+' on your team</div>'}else if(!RT.dun&&!RT.fb&&WORLDS[P.world].surf&&!RT.surf&&P.boss[bossKey(P.world,2)]&&!P.fin[P.world]){$('quest').innerHTML='<div class="small" style="font-weight:800;color:#ff7a5a">FINAL BATTLE</div><b>Ride the whirlpool up to the surface!</b>'}else if(finReady()){$('quest').innerHTML='<div class="small" style="font-weight:800;color:#ff7a5a">FINAL BATTLE</div><b>Go to the tower and press E!</b>'}else{
 const q=curQ();$('quest').innerHTML=q?'<div class="small" style="font-weight:800">Quest</div><b></b><div class="small"></div>':'<b>All quests done in this world!</b>';if(q){$('quest').querySelector('b').textContent=q.t;$('quest').querySelector('.small:last-child').textContent=qProg()+' · reward '+q.rw+' coins'}}
 $('team').innerHTML=RT.allies.length?RT.allies.map(a=>`<div class="m"><span></span><div class="bar"><i style="width:${clamp(a.hp/a.max*100,0,100)}%"></i></div></div>`).join(''):'<div class="small">No monsters yet. Weaken one, then press R to scout it!</div>';
 [...$('team').querySelectorAll('.m span')].forEach((s,i)=>s.textContent=RT.allies[i].rec.name);
 const b=RT.mons.find(e=>e.boss&&!e.dead);$('boss').hidden=!b;if(b){$('bossN').textContent=b.name;$('bossF').style.width=clamp(b.hp/b.max*100,0,100)+'%'}
 const key=P.spells.map(k=>k+':'+(RT.charge[k]||0)).join();if(key!==spKey){spKey=key;
  $('spells').innerHTML=P.spells.map((k,i)=>{const s=SPELLS[k],c=Math.min(s.need,RT.charge[k]||0),rd=c>=s.need,pc=c/s.need*100;return `<button class="sp ${rd?'rdy':''}" data-k="${k}" style="background:${rd?s.col:`linear-gradient(90deg,${s.col}66 ${pc}%,#0f1622 ${pc}%)`}">${i+1}. ${s.name}<span>${rd?'Ready!':c+' / '+s.need+' monsters'}</span></button>`}).join('')}}
$('spells').addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(b)cast(b.dataset.k)});
const mctx=$('mini').getContext('2d');
function mini(){const x=mctx,p=RT.player,W=360;x.clearRect(0,0,W,W);
 if(!RT.dun){const big=WS>4000,sc=big?W/5600:W/(WS*2.1),X=v=>W/2+v*sc;x.save();if(big)x.translate(-p.x*sc,-p.z*sc);x.fillStyle=WORLDS[P.world].gLow;x.beginPath();x.arc(W/2,W/2,WS*sc,0,7);x.fill();
  x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=5;for(const s of PATHS){x.beginPath();x.moveTo(X(s[0][0]),X(s[0][1]));x.lineTo(X(s[1][0]),X(s[1][1]));x.stroke()}
  for(const L of LANDS){x.fillStyle=unlocked(P.world,L.i)?(P.boss[bossKey(P.world,L.i)]?'#7bd389':'#ffd23f'):'#777';x.beginPath();x.moveTo(X(L.x),X(L.z)-14);x.lineTo(X(L.x)-13,X(L.z)+10);x.lineTo(X(L.x)+13,X(L.z)+10);x.fill()}
  x.fillStyle='#ff7a1a';x.beginPath();x.arc(X(0),X(0),9,0,7);x.fill();
  for(const f of RT.field||[]){x.fillStyle=P.fld[fk(f.k)]?'#ffd23f':'#ff3b3b';x.fillRect(X(f.x)-4,X(f.z)-4,8,8)}
  for(const o of ROOTS){x.fillStyle=o.on?'#6aff8a':'#8a5a2a';x.beginPath();x.arc(X(o.x),X(o.z),6,0,7);x.fill();if(P.spawn&&P.spawn.id===o.id){x.strokeStyle='#fff';x.lineWidth=2;x.stroke()}}
  if(BACKP&&BACKP.visible){x.strokeStyle='#ff9a1a';x.lineWidth=4;x.beginPath();x.arc(X(160),X(-60),8,0,7);x.stroke()}
  if(PORTAL.visible){x.strokeStyle='#b14cff';x.lineWidth=4;x.beginPath();x.arc(X(PORTAL.position.x),X(PORTAL.position.z),8,0,7);x.stroke()}
  x.fillStyle='#ffd23f';for(const c of RT.chests)if(!c.open)x.fillRect(X(c.x)-4,X(c.z)-4,8,8);
  x.fillStyle='#ff4d6d';for(const e of RT.mons)if(!e.dead){x.beginPath();x.arc(X(e.x),X(e.z),e.boss?7:4,0,7);x.fill()}
  x.fillStyle='#6ad1ff';for(const a of RT.allies){x.beginPath();x.arc(X(a.x),X(a.z),4,0,7);x.fill()}
  for(const t of RT.btow||[]){x.fillStyle='#ff7a1a';x.beginPath();x.arc(X(t.x),X(t.z),7,0,7);x.fill()}
  for(const wp of RT.whirls||[]){x.strokeStyle='#6ad1ff';x.lineWidth=4;x.beginPath();x.arc(X(wp.x),X(wp.z),10,0,7);x.stroke()}
  drawArrow(X(p.x),X(p.z));x.restore()}
 else{const D=RT.dun,c=W/DN;x.fillStyle='#000';x.fillRect(0,0,W,W);for(let z=0;z<DN;z++)for(let i=0;i<DN;i++)if(D.grid[z][i]){x.fillStyle='#3a3050';x.fillRect(i*c,z*c,c-1,c-1)}
  const X=v=>(v-D.DX)/CS*c+W/2,Z=v=>(v-D.DZ)/CS*c+W/2;x.fillStyle='#6ad1ff';x.beginPath();x.arc(X(D.exit[0]),Z(D.exit[1]),6,0,7);x.fill();
  if(!P.boss[bossKey(P.world,D.i)]){x.fillStyle='#ff4d6d';x.font='bold 22px sans-serif';x.fillText('☠',X(D.boss[0])-10,Z(D.boss[1])+8)}
  x.fillStyle='#ffd23f';for(const ch of RT.chests)if(!ch.open)x.fillRect(X(ch.x)-4,Z(ch.z)-4,8,8);x.fillStyle='#ff4d6d';for(const e of RT.mons)if(!e.dead){x.beginPath();x.arc(X(e.x),Z(e.z),4,0,7);x.fill()}
  drawArrow(X(p.x),Z(p.z))}
 function drawArrow(px,pz){x.save();x.translate(px,pz);x.rotate(-p.face+Math.PI);x.fillStyle='#fff';x.strokeStyle='#000';x.lineWidth=2;x.beginPath();x.moveTo(0,-11);x.lineTo(8,9);x.lineTo(-8,9);x.closePath();x.fill();x.stroke();x.restore()}}
// ================= USE / INTERACT =================
function use(){const u=RT.useT;if(!u)return;
 if(u.k==='chest'){const c=u.c;c.open=true;P.chests[c.id]=1;c.lid.rotation.x=-1.9;const m=MULT[P.world]*(RT.dun?2.5:1),coins=Math.round((20+Math.random()*30)*m);P.coins+=coins;let t='+'+coins+' coins';if(Math.random()<.45){P.pots++;t+=' and a potion'}
  if(c.id.startsWith('boss')){P.coins+=Math.round(200*MULT[P.world]);t='+'+(coins+Math.round(200*MULT[P.world]))+' coins from the boss chest!'}
  burst3(c.x,hgt(c.x,c.z)+30,c.z,'#ffd23f',24,160);sfx('buy');toastHint(t);qEvent('chest');save()}
 if(u.k==='elder'){const q=curQ();showDlg('<b>The Elder</b><p>'+(q?'Welcome, hero! Here is your quest: <b></b><br><span class="small"></span>':'You have done every quest in '+WORLDS[P.world].name+'! '+(P.world<WORLDS.length-1?'Beat the final boss to open the portal.':''))+'</p><p class="small">Stand next to the tower to heal yourself and your monster team. Weaken monsters below half health and press R to scout them!</p><button id="dlgX">Thanks!</button>');if(q){$('dlg').querySelector('p b').textContent=q.t;$('dlg').querySelector('p .small').textContent='Progress: '+qProg()+' · Reward: '+q.rw+' coins'}}
 if(u.k==='enter')enterDungeon(u.L);
 if(u.k==='root'){const o=u.o,y=hgt(o.x,o.z);if(!o.on){o.on=true;P.roots[o.id]=1;o.dead.visible=false;o.live.visible=true;burst3(o.x,y+40,o.z,'#6ad1ff',30,180);burst3(o.x,y+60,o.z,'#6aff8a',30,160);sfx('buy');banner('Root restored!','You will respawn here now.',3)}
  else toastHint('You will respawn at this root');P.spawn={w:P.world,x:o.x,z:o.z,id:o.id};save()}
 if(u.k==='leave')leaveDungeon();
 if(u.k==='back'){const ws=WORLDS.map((W,i)=>i).filter(i=>i<P.world||(i>P.world&&i<=P.maxWorld));showDlg('<b>World Portal</b><p class="small">Which world do you want to go to?</p>'+ws.map(i=>'<button class="wb" data-w="'+i+'" style="display:block;width:100%;margin:6px 0">'+WORLDS[i].name+'</button>').join('')+'<button id="dlgX" class="ghost">Cancel</button>');$('dlg').querySelectorAll('.wb').forEach(b=>b.onclick=()=>{$('dlg').hidden=true;RT.dlg=false;goWorld(+b.dataset.w)})}
 if(u.k==='final'){startFinal();return}
 if(u.k==='dive'){P.maxWorld=Math.max(P.maxWorld,u.to);goWorld(u.to);const wp=(RT.whirls||[]).find(q=>q.k===u.wk);if(wp){spawnAt(wp.x+160,wp.z);syncAllies()}burst3(RT.player.x,RT.player.y+30,RT.player.z,'#6ad1ff',40,260);sfx('wave');return}
 if(u.k==='sky'){const si=WORLDS[P.world].skyIdx;P.maxWorld=Math.max(P.maxWorld,si);goWorld(si);return}
 if(u.k==='whirl'){const up=!RT.surf;loadWorld(P.world,up);spawnAt(0,330);syncAllies();burst3(0,30,240,'#6ad1ff',40,260);sfx('wave');banner(up?WORLDS[P.world].surf.name:WORLDS[P.world].name,up?'You rode the whirlpool up to the surface!':'You dove back down into the sea!',3);save();return}
 if(u.k==='portal'&&P.world===WORLDS.length-1&&GAME.next){save();const nu=location.protocol==='file:'||!GAME.next.url?encodeURI(GAME.next.file):GAME.next.url;try{window.top.location.href=nu}catch(er){location.href=nu}return}
 if(u.k==='portal'){const nw=WORLDS[P.world].nextIdx??P.world+1;if(RT.dun){scene.remove(RT.dun.g);RT.dun=null;RT.dunPortal=null;WG.visible=true;tw.visible=true}goWorld(nw)}
}
function zoomMenu(){if(RT.respawnT>0)return;const inD=!!RT.dun;
 const spots=inD?[['Leave and go outside',null,null]]:[];spots.push(['The Tower',0,150]);ROOTS.forEach((o,k)=>{if(o.on)spots.push(['Root of Recreation '+(k+1),o.x,o.z+50])});
 showDlg('<b>Zoom</b><p class="small">Where do you want to go?</p>'+spots.map((s,i)=>'<button class="zm" data-i="'+i+'" style="display:block;width:100%;margin:6px 0">'+s[0]+'</button>').join('')+(spots.length<(inD?3:2)?'<p class="small">Water Roots of Recreation to Zoom to them too.</p>':'')+'<button id="dlgX" class="ghost">Cancel</button>');
 $('dlg').querySelectorAll('.zm').forEach(b=>b.onclick=()=>{const s=spots[+b.dataset.i];$('dlg').hidden=true;RT.dlg=false;if(RT.dun)leaveDungeon();if(s[1]===null){syncAllies();toastHint('You left!');return}spawnAt(s[1],s[2]);syncAllies();burst3(s[1],hgt(s[1],s[2])+30,s[2],'#6ad1ff',30,200);sfx('buy');toastHint('Zoom!')})}

function showDlg(h){$('dlg').innerHTML=h;$('dlg').hidden=false;RT.dlg=true;const b=$('dlgX');if(b)b.onclick=()=>{$('dlg').hidden=true;RT.dlg=false}}
function goWorld(w){if(RT.dun)leaveDungeon();loadWorld(w);spawnAt(0,150);syncAllies();banner(WORLDS[w].name,'A new world! Talk to the Elder for your first quest.',3.5);sfx('wave');save()}
function drink(){if(P.pots<=0){toastHint('No potions! Find them in treasure chests.');return}const p=RT.player;if(p.hp>=pmax()){toastHint('You are already at full health.');return}P.pots--;p.hp=Math.min(pmax(),p.hp+pmax()*.6);for(const a of RT.allies)a.hp=Math.min(a.max,a.hp+a.max*.4);burst3(p.x,p.y+40,p.z,'#ff4d6d',20,120);sfx('level')}

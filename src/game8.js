const PIC={};let picR=null,picS=null,picC=null;
function monPic(spec){if(PIC[spec.name])return PIC[spec.name];try{
 if(!picR){picR=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});picR.setSize(160,160);picR.setPixelRatio(1);picS=new T.Scene();picS.add(new T.HemisphereLight(0xffffff,0x554433,1.1));const d=new T.DirectionalLight(0xffffff,1);d.position.set(1,2,2);picS.add(d);picC=new T.PerspectiveCamera(30,1,1,5000)}
 const B=BASE[spec.kind],god=spec.god?GODS[spec.god]:null;
 const e={spec,name:spec.name,kind:spec.kind,tier:spec.tier||0,col:spec.col,acc:spec.acc,horns:spec.horns,hydra:spec.hydra,cyclops:spec.cyclops,god,r:B.r*(spec.r||1),wob:0,fl:0,swing:0};
 const m=monModel(e);picS.add(m);m.rotation.y=1.2;m.updateMatrixWorld(true);const bx=new T.Box3().setFromObject(m),c=bx.getCenter(new T.Vector3()),sz=bx.getSize(new T.Vector3()),R=Math.max(sz.x,sz.y,sz.z)*.5;
 const dist=R/Math.tan(15*Math.PI/180);picC.position.set(c.x+dist*.3,c.y+dist*.35,c.z+dist*.9);picC.lookAt(c);picR.render(picS,picC);PIC[spec.name]=picR.domElement.toDataURL();picS.remove(m)}catch(err){PIC[spec.name]=''}return PIC[spec.name]}
const BOOKL=[];let vwR=null,vwS,vwC,vwM=null,vwOn=false;
function openViewer(spec){if(!spec)return;let o=$('vwO');if(!o){o=document.createElement('div');o.id='vwO';o.style.cssText='position:fixed;inset:0;background:rgba(5,8,16,.85);z-index:200;display:flex;align-items:center;justify-content:center';
  o.innerHTML='<div style="background:#141a2a;border:2px solid #ffd23f;border-radius:16px;padding:14px;text-align:center;color:#fff;font:600 16px system-ui"><div id="vwT" style="font-size:22px;margin-bottom:4px"></div><div id="vwI" class="small" style="margin-bottom:6px"></div><div id="vwH" style="width:380px;height:380px;border-radius:12px;background:radial-gradient(#2a3a52,#0b111a);cursor:grab;touch-action:none"></div><div class="small" style="margin:6px 0">Drag to spin it around</div><button id="vwX">Close</button></div>';document.body.appendChild(o);
  vwR=new T.WebGLRenderer({antialias:true,alpha:true});vwR.setSize(380,380);vwR.setPixelRatio(Math.min(2,devicePixelRatio||1));$('vwH').appendChild(vwR.domElement);vwS=new T.Scene();vwS.add(new T.HemisphereLight(0xffffff,0x554433,1.1));const d=new T.DirectionalLight(0xffffff,1);d.position.set(1,2,2);vwS.add(d);vwC=new T.PerspectiveCamera(30,1,1,5000);
  let dr=null;const H=$('vwH');H.onpointerdown=ev=>{dr={x:ev.clientX,y:ev.clientY,ry:vwM?vwM.rotation.y:0,rx:vwM?vwM.rotation.x:0};H.setPointerCapture(ev.pointerId)};H.onpointermove=ev=>{if(!dr||!vwM)return;vwM.rotation.y=dr.ry+(ev.clientX-dr.x)*.012;vwM.rotation.x=Math.max(-.8,Math.min(.8,dr.rx+(ev.clientY-dr.y)*.008))};H.onpointerup=()=>{dr=null;RT.vwIdle=performance.now()};
  $('vwX').onclick=()=>{o.style.display='none';vwOn=false;if(vwM){vwS.remove(vwM);vwM=null}}}
 o.style.display='flex';$('vwT').textContent=spec.name;$('vwI').innerHTML=rarTag(spec)+' · '+(P.scouted[spec.name]?'<span style="color:#5fd35f">✓ Captured</span>':'Not captured');
 if(vwM)vwS.remove(vwM);const B=BASE[spec.kind],god=spec.god?GODS[spec.god]:null;const e={spec,name:spec.name,kind:spec.kind,tier:spec.tier||0,col:spec.col,acc:spec.acc,horns:spec.horns,hydra:spec.hydra,cyclops:spec.cyclops,god,r:B.r*(spec.r||1),wob:0,fl:0,swing:0};
 const piv=new T.Group();const m=monModel(e);piv.add(m);m.updateMatrixWorld(true);const bx=new T.Box3().setFromObject(m),c=bx.getCenter(new T.Vector3()),sz=bx.getSize(new T.Vector3());m.position.sub(c);vwS.add(piv);vwM=piv;piv.rotation.y=1.2;
 const R=Math.max(sz.x,sz.y,sz.z)*.55,dist=R/Math.tan(15*Math.PI/180);vwC.position.set(0,dist*.25,dist);vwC.lookAt(0,0,0);RT.vwIdle=0;
 if(!vwOn){vwOn=true;const loop=()=>{if(!vwOn)return;if(vwM&&performance.now()-(RT.vwIdle||0)>2500)vwM.rotation.y+=.01;vwR.render(vwS,vwC);requestAnimationFrame(loop)};loop()}}
function picTag(spec,show){if(!show)return '<div class="mp">?</div>';const u=monPic(spec);return u?'<img class="mp" src="'+u+'" alt="">':'<div class="mp">?</div>'}
// ================= MENU =================
let mtab='team';
function openMenu(){RT.menu=true;S.paused=true;$('menu').hidden=false;renderMenu()}
function closeMenu(){RT.menu=false;S.paused=false;$('menu').hidden=true;save()}
function togglePause(){if(!$('title').hidden||RT.menu)return;RT.paused=!RT.paused;$('pauseO').hidden=!RT.paused;$('pauseB').textContent=RT.paused?'Play (P)':'Pause (P)';RT.mouseHeld=false;RT.fireHeld=false;for(const k in RT.keys)RT.keys[k]=false}
$('saveB').onclick=()=>{if(!$('title').hidden)return;save();toastHint('Game saved! You will start right here next time.');sfx('buy')};$('pauseB').onclick=togglePause;$('pauseO').onclick=togglePause;$('menuB').onclick=openMenu;$('zoomB').onclick=zoomMenu;$('resume').onclick=closeMenu;
$('mtabs').addEventListener('click',e=>{const b=e.target.closest('button[data-t]');if(!b)return;mtab=b.dataset.t;for(const x of $('mtabs').children)x.classList.toggle('on',x===b);renderMenu()});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function renderMenu(){const B=$('mbody');let h='';
 if(mtab==='team'||mtab==='dep'){const dep=mtab==='dep',tc=teamCount();h=(dep?'<p class="small">The Depot keeps every monster that does not fit on your team. Your team can hold '+TEAMMAX+' monsters, and the strongest and rarest ones stay on it. Team: <b>'+tc+' / '+TEAMMAX+'</b> · Depot: <b>'+(P.roster.length-tc)+'</b></p>':(tc?'<p><button data-eb="1" style="font-size:17px">⭐ Equip best</button> <span class="small">Puts your 3 strongest monsters in your party.</span></p>':'')+'<p class="small">Team: <b>'+tc+' / '+TEAMMAX+'</b> monsters. Your party is up to 3 monsters that follow you and fight. Tap a monster to add it to your party or take it out. Extra monsters go to the Depot. Heal fainted monsters at the tower.</p>')+'<div class="grid">'+
  (P.roster.some(r=>!!r.dep===dep)?P.roster.map((r,i)=>{if(!!r.dep!==dep)return '';const st=allyStats(r),inP=P.party.includes(i),hp=r.hp==null?st.max:r.hp;return `<div class="it mon">${picTag(st.spec,1)}<b>${esc(r.name)}</b><span class="small">${rarTag(st.spec)} · From ${esc(WORLDS[r.w].name)} · ${hp<=0?'Fainted':'Health '+Math.ceil(hp)+' / '+Math.ceil(st.max)} · Attack ${Math.round(st.hit)}</span>${dep?`<button data-mt="${i}" ${tc>=TEAMMAX?'title="Swaps out your weakest team monster"':''}>${tc>=TEAMMAX?'Swap onto team':'Move to team'}</button>`:`<button data-p="${i}" class="${inP?'ghost':''}">${inP?'Take out of party':'Add to party'}</button><button data-dp="${i}" class="ghost">Send to Depot</button>`}</div>`}).join(''):dep?'<p>The Depot is empty. When your team has '+TEAMMAX+' monsters, new ones come here.</p>':'<p>No monsters yet! Beat a monster and choose Yes to capture it.</p>')+'</div>'}
 if(mtab==='mon'){BOOKL.length=0;h='<p class="small">Tap a monster you have found to spin it around and see every side.</p>'+WORLDS.map((W,w)=>`<h3 style="font-size:22px;color:var(--gold);margin:10px 0 6px">${esc(W.name)} · ${W.species.filter(s=>P.scouted[s.name]).length} / ${W.species.length} scouted</h3><div class="grid">`+W.species.concat(W.bosses,W.final?[W.final]:[]).map((s,i)=>{const bo=i>=W.species.length,sv=P.seen[s.name]||P.scouted[s.name];if(sv){BOOKL.push(s)}return `<div class="it mon" ${sv?'data-sv="'+(BOOKL.length-1)+'" style="cursor:pointer"':''}>${picTag(s,sv)}<b>${sv?esc(s.name):'???'}</b><span class="small">${rarTag(s)}${bo?' · Boss':''}</span><span class="small" style="font-weight:800;color:${P.scouted[s.name]?'#5fd35f':'#8a93a6'}">${P.scouted[s.name]?'✓ Captured':'Not captured'}</span></div>`}).join('')+'</div>').join('')}
 if(mtab==='up'){h='<p class="small">Spend coins to make your hero stronger. You have <b style="color:var(--gold)">'+P.coins+'</b> coins.</p><div class="grid">'+UPS.map(u=>{const c=Math.round(u.cost*Math.pow(1.5,P.up[u.k]));return `<div class="it"><b>${u.name}</b><span class="small">${u.desc} · level ${P.up[u.k]}</span><button data-u="${u.k}" ${P.coins<c?'disabled':''}>${c} coins</button></div>`}).join('')+`<div class="it"><b>Potion</b><span class="small">Heals you and your team. Press H.</span><button data-u="pot" ${P.coins<30*(1+P.world)?'disabled':''}>${30*(1+P.world)} coins</button></div></div>`}
 if(mtab==='spl'){h='<p class="small">Beat bosses to learn spells. Beat monsters to charge them, then press the number key or tap the spell.</p><div class="grid">'+Object.entries(SPELLS).map(([k,s])=>`<div class="it"><b style="color:${s.col}">${P.spells.includes(k)?esc(s.name):'???'}</b><span class="small">${P.spells.includes(k)?'Charges after '+s.need+' monsters':'Beat a boss to learn this'}</span></div>`).join('')+'</div>'}
 if(mtab==='qst'){h=WORLDS.map((W,w)=>w>P.maxWorld?'':`<h3 style="font-size:22px;color:var(--gold);margin:10px 0 6px">${esc(W.name)}</h3>`+quests(w).map((q,i)=>`<div class="small" style="padding:3px 0">${i<(P.quest[w]||0)?'✓ ':i===(P.quest[w]||0)?'→ ':'· '}${esc(q.t)} (${q.rw} coins)</div>`).join('')).join('')+
  '<h3 style="font-size:22px;color:var(--gold);margin:14px 0 6px">Travel</h3><div class="row">'+WORLDS.map((W,w)=>w<=P.maxWorld?`<button data-w="${w}" class="${w===P.world?'':'ghost'}">${esc(W.name)}</button>`:'').join('')+'</div>'}
 if(mtab==='hero'){h='<div class="heroes">'+HL.map(x=>`<button data-h="${x.id}" class="${x.id===P.hero?'on':''}">${esc(x.name)}<span>${esc(x.from)}</span></button>`).join('')+'</div>'}
 B.innerHTML=h;
 B.onclick=e=>{const cv=e.target.closest('[data-sv]');if(cv){openViewer(BOOKL[+cv.dataset.sv]);return}const b=e.target.closest('button');if(!b||b.disabled)return;
  if(b.dataset.eb!=null){const ids=P.roster.map((r,i)=>i).filter(i=>!P.roster[i].dep).sort((x,y)=>monScore(P.roster[y])-monScore(P.roster[x])).slice(0,3);P.party=ids;syncAllies();save();toastHint('Your 3 strongest monsters are now in your party!')}
  if(b.dataset.dp!=null){const i=+b.dataset.dp;P.roster[i].dep=1;P.party=P.party.filter(x=>x!==i);syncAllies();save()}
  if(b.dataset.mt!=null){const i=+b.dataset.mt;P.roster[i].dep=0;if(teamCount()>TEAMMAX){const w=weakestTeam();if(w>=0&&w!==i)P.roster[w].dep=1;else P.roster[i].dep=1}save()}
  if(b.dataset.p!=null){const i=+b.dataset.p,k=P.party.indexOf(i);if(k>=0)P.party.splice(k,1);else{if(P.party.length>=3)P.party.shift();P.party.push(i)}syncAllies()}
  if(b.dataset.u){const u=b.dataset.u;if(u==='pot'){const c=30*(1+P.world);if(P.coins>=c){P.coins-=c;P.pots++}}else{const U=UPS.find(x=>x.k===u),c=Math.round(U.cost*Math.pow(1.5,P.up[u]));if(P.coins>=c){P.coins-=c;P.up[u]++;if(u==='hp')RT.player.hp+=30;if(u==='team')syncAllies()}}sfx('buy')}
  if(b.dataset.w!=null){const w=+b.dataset.w;if(RT.dun){scene.remove(RT.dun.g);RT.dun=null;WG.visible=true;tw.visible=true}if(w!==P.world)goWorld(w);else{spawnAt(0,150);setEnv()}closeMenu();return}
  if(b.dataset.h!=null){setHero(+b.dataset.h)}
  save();renderMenu()}}
// ================= INPUT =================
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(e.target.tagName==='INPUT')return;
 if(k==='m'||k==='escape'){if(!$('title').hidden)return;RT.menu?closeMenu():openMenu();return}
 if(RT.menu||!$('title').hidden)return;
 if(k===' '||k.startsWith('arrow'))e.preventDefault();
 if(k==='p'){togglePause();return}if(RT.paused)return;
 if(k==='e'){if(RT.dlg){$('dlg').hidden=true;RT.dlg=false}else use()}
 if(k==='e')RT.keys.e2=false;
 if(k==='k'){const c=$('keysc');c.hidden=!c.hidden} if(k==='z')zoomMenu();if(k==='f')shoot();if(k==='r')scout();if(k==='y'&&RT.cap)doCap(true);if(k==='n'&&RT.cap)doCap(false);if(k==='h')drink();
 if(/^[1-9]$/.test(k)){const s=P.spells[+k-1];if(s)cast(s)}
 RT.keys[k==='e'?'_e':k]=true});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();RT.keys[k==='e'?'_e':k]=false});
// camera rotate keys: Q and E conflict -> use Q/Z? keep Q left, and "x" right
addEventListener('keydown',e=>{if(e.key.toLowerCase()==='x')RT.keys.e2=true});addEventListener('keyup',e=>{if(e.key.toLowerCase()==='x')RT.keys.e2=false});
let drag=null;
addEventListener('pointerup',e=>{if(e.button===0)RT.mouseHeld=false});addEventListener('blur',()=>{RT.mouseHeld=false});
addEventListener('pointermove',e=>{if(e.pointerType==='mouse')RT.mxy=[e.clientX,e.clientY]});
const _ray=new T.Raycaster(),_v=new T.Vector3();
function aimAt(sx,sy){const rc=canvas.getBoundingClientRect(),mx=sx-rc.left,my=sy-rc.top,p=RT.player;let tg=null,bd=1e9;
 for(const e of RT.mons){if(e.dead||e.emerge>0)continue;if(Math.hypot(e.x-p.x,e.z-p.z)>900)continue;_v.set(e.x,e.y+e.r,e.z).project(cam);if(_v.z>1)continue;const px=(_v.x+1)/2*rc.width,py=(1-_v.y)/2*rc.height,d=Math.hypot(px-mx,py-my);const lim=45+e.r*.8;if(d<lim&&d<bd){bd=d;tg=e}}
 _ray.setFromCamera({x:mx/rc.width*2-1,y:-(my/rc.height)*2+1},cam);const o=_ray.ray.origin,dv=_ray.ray.direction,py=p.y+30;let t=dv.y<-.02?(py-o.y)/dv.y:3000;if(t<0||t>6000)t=3000;
 let x=o.x+dv.x*t,z=o.z+dv.z*t;if(Math.hypot(x-p.x,z-p.z)<5){x=p.x+Math.sin(p.face);z=p.z+Math.cos(p.face)}return{tg,x,z}}
canvas.addEventListener('contextmenu',e=>e.preventDefault());
canvas.addEventListener('pointerdown',e=>{if(RT.menu)return;if(e.pointerType==='mouse'){if(e.button===0){if($('title').hidden){RT.mxy=[e.clientX,e.clientY];shoot(aimAt(e.clientX,e.clientY));RT.mouseHeld=true}return}if(e.button!==2)return}drag={x:e.clientX,y:e.clientY,moved:0,id:e.pointerId,mouse:e.pointerType==='mouse'};canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.moved+=Math.abs(dx)+Math.abs(dy);drag.x=e.clientX;drag.y=e.clientY;RT.cy-=dx*.006;RT.cp=clamp(RT.cp+dy*.004,.12,1.2)});
canvas.addEventListener('pointerup',e=>{if(drag&&!drag.mouse&&drag.moved<8&&!RT.menu&&$('title').hidden)shoot();drag=null});
canvas.addEventListener('wheel',e=>{RT.camD=clamp(RT.camD+e.deltaY*.4,180,620)},{passive:true});
// touch
const isTouch=matchMedia('(pointer:coarse)').matches||'ontouchstart' in window;
if(isTouch){$('touch').hidden=false}
{const J=$('joy'),K=J.querySelector('i');let jid=null;
 const mv=e=>{const r=J.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=(e.clientX-cx)/(r.width/2),dy=(e.clientY-cy)/(r.height/2);const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}RT.joy=[dx,dy];K.style.transform=`translate(${dx*40}px,${dy*40}px)`};
 J.addEventListener('pointerdown',e=>{jid=e.pointerId;J.setPointerCapture(jid);mv(e)});J.addEventListener('pointermove',e=>{if(e.pointerId===jid)mv(e)});
 const up=()=>{jid=null;RT.joy=null;K.style.transform=''};J.addEventListener('pointerup',up);J.addEventListener('pointercancel',up);
 $('tAtk').addEventListener('pointerdown',()=>{RT.fireHeld=true});$('tAtk').addEventListener('pointerup',()=>{RT.fireHeld=false});$('tAtk').addEventListener('pointerleave',()=>{RT.fireHeld=false});
 $('tJmp').onclick=()=>{RT.jumpReq=true};$('tScout').onclick=scout;$('tUse').onclick=()=>{if(RT.dlg){$('dlg').hidden=true;RT.dlg=false}else use()}}
// ================= TITLE =================
const HL=GAME.heroes?HEROLIST.filter(x=>GAME.heroes.includes(x.id)):HEROLIST;if(!HL.some(x=>x.id===P.hero))P.hero=HL[0].id;
let pick=P.hero;
document.title=GAME.title+': '+GAME.sub;$('gTitle').textContent=GAME.title;$('gSub').textContent=GAME.sub;if(GAME.desc)$('gDesc').textContent=GAME.desc;
function renderHeroes(){$('heroList').innerHTML=HL.map(x=>`<button data-h="${x.id}" class="${x.id===pick?'on':''}">${esc(x.name)}<span>${esc(x.from)}</span></button>`).join('')}
$('heroList').onclick=e=>{const b=e.target.closest('button[data-h]');if(!b)return;pick=+b.dataset.h;renderHeroes();setHero(pick)};
renderHeroes();
$('startB').textContent=P.started?'Continue':'Play';
if(GAME.key==='fbt7-save'||GAME.key==='fbt8-save'){if(GAME.key==='fbt8-save')$('impB').textContent='Bring my progress from 4, 5, 6 and 7';$('impB').hidden=false;$('impB').onclick=()=>{
 const all=[];for(const W of WORLDS.map((W,i)=>[W,i]))all.push(W);let got=0,mons=0,lv=P.lvl;
 const find=nm=>{for(let w=0;w<WORLDS.length;w++){const W=WORLDS[w];let s=W.species.findIndex(x=>x.name===nm);if(s>=0)return{w,s};let b=W.bosses.findIndex(x=>x.name===nm);if(b>=0)return{w,b,s:-1};if(W.field){let f=W.field.findIndex(x=>x.spec.name===nm);if(f>=0)return{w,fld:f,s:-1}}if(W.final&&W.final.name===nm)return{w,f:1,s:-1}}return null};
 for(const k of['fbt4-save','fbt5-save','fbt6-save','fbt7-save'].filter(k=>k!==GAME.key)){let o=null;try{o=JSON.parse(localStorage.getItem(k)||'null')}catch(e){}if(!o)continue;got++;
  P.lvl=Math.max(P.lvl,o.lvl||1);if((o.lvl||1)>=P.lvl)P.xp=Math.max(P.xp,o.xp||0);P.coins+=o.coins||0;P.pots+=o.pots||0;
  for(const u in o.up||{})P.up[u]=Math.max(P.up[u]||0,o.up[u]);for(const sp of o.spells||[])if(SPELLS[sp]&&!P.spells.includes(sp))P.spells.push(sp);
  Object.assign(P.seen,o.seen||{});Object.assign(P.scouted,o.scouted||{});
  for(const r of o.roster||[]){const m=find(r.name);if(!m)continue;if(P.roster.some(q=>q.name===r.name))continue;P.roster.push(Object.assign({name:r.name,hp:null},m));mons++}}
 if(!got){toastHint('No saved games from the earlier Fireball Towers were found in this browser.');return}
 while(P.party.length<3&&P.party.length<P.roster.length)P.party.push(P.party.length);teamFix();save();$('impB').disabled=true;$('impB').textContent='Progress brought over!';
 toastHint('Brought over level '+P.lvl+', '+mons+' monsters, your spells, upgrades and coins!')}}
$('startB').onclick=()=>{au();teamFix();$('title').hidden=true;P.started=true;S.running=true;setHero(pick);hud();save();if(GAME.story&&!P.storySeen){P.storySeen=1;RT.seenIntro=1;banner(GAME.story[0],GAME.story[1],8)}else if(!RT.seenIntro){RT.seenIntro=1;banner(WORLDS[P.world].name,'You got a watering can! Water the Roots of Recreation.',4)}};
// ================= LOOP =================
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;
 if(S.running&&!RT.menu&&!RT.paused&&$('title').hidden)update(dt);else if(!$('title').hidden){RT.t+=dt;RT.cy+=dt*.15;const pm=RT.player.m;pm.position.set(RT.player.x,RT.player.y,RT.player.z)}
 updCam(dt);ren.render(scene,cam);
 if(now-RT.lastHud>120){RT.lastHud=now;hud()}if(now-RT.lastMini>200){RT.lastMini=now;mini()}
 requestAnimationFrame(loop)}
setInterval(()=>{if(S.running)save()},6000);
// ================= START =================
loadWorld(Math.min(P.world,WORLDS.length-1),!!P.surf);
setHero(P.hero);
if(P.pos&&Math.hypot(P.pos[0],P.pos[1])<WS)spawnAt(P.pos[0],P.pos[1]);else spawnAt(0,150);
RT.player.hp=pmax();RT.cp=.42;
syncAllies();
requestAnimationFrame(loop);

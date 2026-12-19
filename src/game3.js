// ================= LANDMARKS =================
function landmark(type,size,W){
 const g=new T.Group(),h=size/2;let half=h,doorZ=h+10;
 const dark=SM(0x0a0604);
 if(type==='pyramid'){const sd=SM(0xd9b07a,{flat:1});const rad=h/.707;M3(CONE4(),sd,g,rad,size*.78,rad,0,size*.39,0).rotation.y=Math.PI/4;
  for(let i=0;i<3;i++)M3(BOX(),SM(0xc9a070,{flat:1}),g,size+10-i*40,6,6,0,20+i*55,h-i*30*.72);
  const fz=h-2;M3(BOX(),dark,g,40,56,10,0,28,fz-6).rotation.x=-.5;M3(BOX(),SM(0xffd23f,{m:.6,r:.3}),g,56,8,12,0,58,fz-20).rotation.x=-.5;
  for(const s of[-1,1])M3(BOX(),SM(0xc9a070),g,10,60,10,s*28,30,fz+8);doorZ=h+30;half=h*.95}
 else if(type==='cave'){M3(SPH(),SM(0x8aa8c8,{flat:1}),g,h,size*.38,h*.9,0,0,0);M3(SPH(),SM(0xffffff),g,h*.8,size*.12,h*.7,0,size*.3,0);M3(SPH(),dark,g,40,50,14,0,34,h*.86);for(let i=0;i<7;i++){const t=M3(CONE(),SM(0xe8f6ff,{r:.2}),g,4,16+(i%3)*6,4,-30+i*10,80,h*.84);t.rotation.x=Math.PI}doorZ=h*.9+30;half=h*.85}
 else if(type==='crypt'){const st=SM(W.deco==='dead'?0x4a4458:0x7a8aa0,{r:.9});M3(BOX(),st,g,size*.7,size*.4,size*.55,0,size*.2,0);M3(CONE4(),SM(W.deco==='dead'?0x2a2338:0x46566e,{flat:1}),g,size*.5,size*.25,size*.4,0,size*.52,0).rotation.y=Math.PI/4;
  for(const s of[-2,-1,1,2])M3(CYL(),st,g,8,size*.36,8,s*size*.12,size*.18,size*.29);M3(BOX(),dark,g,54,80,6,0,40,size*.28);M3(SPH(),SM(W.deco==='dead'?0x7dff9a:0x9fe3ff,{e:W.deco==='dead'?0x7dff9a:0x6ad1ff,ei:1.4}),g,8,8,4,0,95,size*.29);doorZ=size*.3+30;half=size*.36}
 else if(type==='mansion'){const st=SM(0x5a6b85),rf=SM(0x2a3550,{flat:1}),sn=SM(0xffffff),win=SM(0x221100,{e:0xffc861,ei:1.2});
  M3(BOX(),st,g,size*.8,size*.35,size*.45,0,size*.175,0);const r1=M3(CONE4(),rf,g,size*.5,size*.2,size*.3,0,size*.45,0);r1.rotation.y=Math.PI/4;r1.scale.set(size*.58,size*.2,size*.33);
  for(const s of[-1,1]){M3(BOX(),st,g,size*.18,size*.55,size*.18,s*size*.36,size*.275,size*.05);const tr=M3(CONE4(),rf,g,size*.14,size*.2,size*.14,s*size*.36,size*.65,size*.05);tr.rotation.y=Math.PI/4;M3(CONE4(),sn,g,size*.07,size*.09,size*.07,s*size*.36,size*.71,size*.05).rotation.y=Math.PI/4}
  for(let i=-3;i<=3;i++)for(const y of[.12,.25])if(i)M3(BOX(),win,g,18,24,2,i*size*.1,size*y,size*.226);
  M3(BOX(),dark,g,60,90,4,0,45,size*.228);M3(BOX(),sn,g,size*.82,6,size*.47,0,size*.35,0);doorZ=size*.23+30;half=size*.42}
 else if(type==='volcano'){M3(CONE7(),SM(0x2a1410,{flat:1}),g,h,size*.62,h*.95,0,size*.31,0);M3(CONE7(),SM(0xff6a00,{e:0xff4a00,ei:1.5,flat:1}),g,h*.22,size*.14,h*.2,0,size*.56,0);
  M3(SPH(),dark,g,44,54,14,0,30,h*.82);M3(SPH(),SM(0xff5a00,{e:0xff4a00,ei:1.2,op:.6}),g,30,36,6,0,28,h*.86);doorZ=h*.85+30;half=h*.8}
 else if(type==='tree'){const bk=SM(0x5a3a1c);M3(CYL(),bk,g,size*.17,size*.9,size*.17,0,size*.45,0);for(let i=0;i<6;i++){const a=i/6*6.283,rt=M3(CAP(2),bk,g,size*.05,size*.05,size*.05,Math.cos(a)*size*.18,8,Math.sin(a)*size*.18);rt.rotation.z=Math.cos(a)*1.2;rt.rotation.x=-Math.sin(a)*1.2}
  const L=[0x3f8f3a,0x56a84a,0x2f7a35];for(let i=0;i<9;i++){const a=i*.7;M3(SPH(),SM(L[i%3]),g,size*(.18+(i%3)*.04),size*.15,size*(.18+(i%3)*.04),Math.cos(a)*size*.22,size*(.92+(i%2)*.1),Math.sin(a)*size*.22)}
  M3(SPH(),dark,g,30,46,12,0,30,size*.16);doorZ=size*.17+30;half=size*.17}
 else if(type==='temple'||type==='seatemple'){const sea=type==='seatemple',m=SM(sea?0xb8d8e0:0xf2efe6,{r:.7}),gold=SM(0xffd23f,{m:.5,r:.3});
  M3(BOX(),m,g,size*1.1,16,size*.8,0,8,0);M3(BOX(),m,g,size,12,size*.7,0,22,0);const n=6;for(let i=0;i<n;i++)for(const s of[-1,1])M3(CYL(),m,g,size*.035,size*.55,size*.035,-size*.42+i*size*.84/(n-1),28+size*.275,s*size*.3);
  for(let i=1;i<n-1;i++)M3(CYL(),m,g,size*.035,size*.55,size*.035,-size*.42+i*size*.84/(n-1),28+size*.275,-size*.0);
  M3(BOX(),m,g,size*.95,20,size*.72,0,28+size*.55+10,0);const rf=M3(CONE4(),sea?SM(0x2f8f9a,{flat:1}):gold,g,size*.62,size*.22,size*.45,0,28+size*.55+20+size*.11,0);rf.rotation.y=Math.PI/4;
  M3(BOX(),dark,g,60,90,8,0,73,size*.36);if(sea)for(let i=0;i<10;i++)P_.coral((()=>{const q=new T.Group();q.position.set((i-5)*size*.1,0,size*.45+(i%2)*20);g.add(q);return q})(),Math.random);
  doorZ=size*.4+20;half=size*.5}
 const seal=new T.Group();seal.position.set(0,0,doorZ-30);g.add(seal);M3(BOX(),SM(0x6a6a72,{flat:1}),seal,60,80,8,0,40,4);M3(TOR(),SM(0xb14cff,{e:0xb14cff,ei:1.4}),seal,16,16,16,0,46,9);
 g.userData={half,doorZ,seal};return g;
}
// ================= DUNGEONS =================
const CS=150,DN=13;
function makeDungeon(w,i){
 const W=WORLDS[w],r=mulberry(w*101+i*17+5),grid=[];for(let z=0;z<DN;z++){grid.push(new Array(DN).fill(0))}
 const rooms=[];const carve=(x0,z0,x1,z1)=>{for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++)if(x>0&&z>0&&x<DN-1&&z<DN-1)grid[z][x]=1};
 rooms.push([5,10,7,11]);
 const n=i>=100?4:3+i;for(let k=0;k<n;k++){const wdt=2+Math.floor(r()*2),ht=2+Math.floor(r()*2),x=1+Math.floor(r()*(DN-wdt-2)),z=4+Math.floor(r()*(DN-ht-8));rooms.push([x,z,x+wdt-1,z+ht-1])}
 rooms.push([4,1,8,3]);
 for(const rm of rooms)carve(...rm);
 const ctr=rm=>[Math.round((rm[0]+rm[2])/2),Math.round((rm[1]+rm[3])/2)];
 for(let k=1;k<rooms.length;k++){const [ax,az]=ctr(rooms[k-1]),[bx,bz]=ctr(rooms[k]);carve(Math.min(ax,bx),az,Math.max(ax,bx),az);carve(bx,Math.min(az,bz),bx,Math.max(az,bz))}
 const DX=30000+w*6000+i*2200,DZ=0;
 const g=new T.Group();g.position.set(DX,0,DZ);
 const cell2w=(cx,cz)=>[DX+(cx-DN/2+.5)*CS,DZ+(cz-DN/2+.5)*CS];
 const fl=SM(W.floor,{r:.95}),wl=SM(W.wall,{r:.9}),wl2=SM(W.wall2,{r:.9});
 for(let z=0;z<DN;z++)for(let x=0;x<DN;x++){const [wx,wz]=cell2w(x,z);
  if(grid[z][x]){const t=M3(BOX(),(x+z)%2?fl:SM(new T.Color(W.floor).multiplyScalar(1.15).getHex(),{r:.95}),g,CS,2,CS,wx-DX,-1,wz-DZ);t.castShadow=false}
  else{let adj=false;for(const [dx,dz] of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){const xx=x+dx,zz=z+dz;if(xx>=0&&zz>=0&&xx<DN&&zz<DN&&grid[zz][xx])adj=true}
   if(adj){M3(BOX(),(x*3+z)%4?wl:wl2,g,CS,120,CS,wx-DX,60,wz-DZ);if((x+z)%3===0)M3(BOX(),SM(W.torch,{e:W.torch,ei:.35}),g,CS*.6,8,CS+2,wx-DX,95,wz-DZ)}}}
 // torches & decor
 const lights=[];let lc=0;
 for(const rm of rooms){const [cx,cz]=ctr(rm),[wx,wz]=cell2w(cx,cz);
  if(lc<6){const L=new T.PointLight(W.torch,1.3,520,1.5);L.position.set(wx-DX,90,wz-DZ);g.add(L);lc++;M3(SPH(),SM(W.torch,{e:W.torch,ei:2}),g,8,12,8,wx-DX,90,wz-DZ).castShadow=false}
  for(let k=0;k<3;k++){const x=rm[0]+Math.floor(r()*(rm[2]-rm[0]+1)),z=rm[1]+Math.floor(r()*(rm[3]-rm[1]+1)),[px,pz]=cell2w(x,z),d=new T.Group();d.position.set(px-DX+(r()-.5)*60,0,pz-DZ+(r()-.5)*60);g.add(d);
   if(W.deco==='tomb'){r()<.5?M3(SPH(),SM(0xb07a3a),d,12,16,12,0,14,0):M3(SPH(),SM(0xffd23f,{m:.7,r:.3}),d,18,7,18,0,3,0)}
   else if(W.deco==='ice')P_.crystal(d,r,0x6ad1ff);else if(W.deco==='lava')P_.lavapool(d,r);else if(W.deco==='garden')P_.mushroom(d,r);else{P_.bones(d,r)}}}
 const [ex,ez]=cell2w(6,11),[bx,bz]=cell2w(6,2);
 const pad=M3(CYL(),SM(0x6ad1ff,{e:0x6ad1ff,ei:1,op:.7}),g,40,3,40,ex-DX,2,ez-DZ+40);pad.castShadow=false;
 if(W.deco==='tomb'){for(const s of[-1,1])M3(BOX(),SM(0xd9b07a),g,30,16,70,bx-DX+s*140,8,bz-DZ-80)}
 if(W.deco==='dead'||W.deco==='ice'){for(const s of[-1,1])M3(BOX(),SM(0x2a1a10),g,26,14,64,bx-DX+s*140,7,bz-DZ-80)}
 // spawns
 const mons=[];rooms.slice(1,-1).forEach((rm,k)=>{const c=2+Math.floor(r()*2);for(let j=0;j<c;j++){const x=rm[0]+Math.floor(r()*(rm[2]-rm[0]+1)),z=rm[1]+Math.floor(r()*(rm[3]-rm[1]+1));mons.push([...cell2w(x,z),W.dspec&&W.dspec[i]?W.dspec[i][Math.floor(r()*4)]:W.biomes&&i>=100?(()=>{const sp=W.biomes[W.field[i-100].b].sp;return sp[Math.floor(r()*sp.length)]})():(W.spawn?W.spawn[Math.floor(r()*W.spawn.length)]:Math.floor(r()*W.species.length))])}});
 const chests=[];rooms.slice(1,-1).forEach((rm,k)=>{if(k<3){const [cx,cz]=cell2w(rm[2],rm[1]);chests.push([cx-30,cz+30,'d'+w+'-'+i+'-'+k])}});
 return{g,grid,DX,DZ,entry:[ex,ez-30],exit:[ex,ez+40],boss:[bx,bz],bossRoom:rooms[rooms.length-1],mons,chests,cell2w,w,i};
}
function walkable(x,z){const D=RT.dun;if(!D)return true;const cx=Math.floor((x-D.DX)/CS+DN/2),cz=Math.floor((z-D.DZ)/CS+DN/2);return cx>=0&&cz>=0&&cx<DN&&cz<DN&&D.grid[cz][cx]===1}
function canStand(x,z,rad){return walkable(x-rad,z-rad)&&walkable(x+rad,z-rad)&&walkable(x-rad,z+rad)&&walkable(x+rad,z+rad)}

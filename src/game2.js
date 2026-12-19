// ================= MODELS =================
const CONE7=()=>geo('k7',()=>new T.ConeGeometry(1,1,7));
const CONE4=()=>geo('k4',()=>new T.ConeGeometry(1,1,4));
const matC={};
const SM=(c,o={})=>{const k=c+JSON.stringify(o);if(matC[k])return matC[k];return matC[k]=new T.MeshStandardMaterial({color:c,roughness:o.r??.85,metalness:o.m??0,emissive:o.e||0,emissiveIntensity:o.ei??1,flatShading:!!o.flat,transparent:o.op!==undefined,opacity:o.op??1,side:o.ds?T.DoubleSide:T.FrontSide})};
const BM=c=>matC['b'+c]||(matC['b'+c]=new T.MeshBasicMaterial({color:c}));
function M3(g,m,p,sx,sy,sz,x,y,z){const o=new T.Mesh(g,m);o.scale.set(sx,sy??sx,sz??sx);o.position.set(x||0,y||0,z||0);o.castShadow=true;o.receiveShadow=true;p.add(o);return o}
function heroModel(id){
 let m,kind='hero';
 if(id<=6){m=hero(id===6?5:id);tw.remove(m);m.visible=true;m.position.set(0,0,0);m.scale.setScalar(25);
  if(id===6){m.userData.cape.material=SM(0x2b4fa8,{ds:1});m.traverse(o=>{if(o.isMesh&&o.material.color&&o.material.color.getHex()===0xc8913a)o.material=SM(0x6a7a9a,{m:.6,r:.3})})}}
 else if(id===7){m=build({kind:'god',god:{name:'Amber',robe:'#ff8a2a',gear:'hair',wpn:'bow',acc:'#ffd23f'},tier:0,col:'#ff8a2a',acc:'#ffd23f',r:1});m.scale.setScalar(21);kind='god'}
 else{m=build({kind:'wolf',tier:0,col:'#c98a3a',r:1});m.scale.setScalar(15);kind='wolf'}
 m.traverse(o=>{if(o.isMesh)o.castShadow=true});m.userData.kind=kind;return m;
}
function monModel(e){const m=build(e);m.traverse(o=>{if(o.isMesh)o.castShadow=true});return m}
// ================= TERRAIN =================
const LPOS0=[[1700,-900],[-1800,-1000],[150,-2300],[2300,1500],[-2400,1300],[-300,2600]];let WS=GAME.ws||3300,LPOS=LPOS0.map(p=>[p[0]*WS/3300,p[1]*WS/3300]);
function setWS(v){WS=v;LPOS=LPOS0.map(p=>[p[0]*WS/3300,p[1]*WS/3300])}
function biomeIx(x,z){const W=RT.W||WORLDS[P.world];if(!W.biomes)return -1;const n=W.biomes.length,a=(Math.atan2(z,x)+Math.PI)/(2*Math.PI)*n;return Math.floor(a)%n}
function biomeAt(x,z){const k=biomeIx(x,z);return k<0?null:(RT.W||WORLDS[P.world]).biomes[k]}
let FLATS=[],PATHS=[];
function segD(px,pz,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],t=clamp(((px-a[0])*dx+(pz-a[1])*dz)/(dx*dx+dz*dz),0,1);return Math.hypot(px-a[0]-t*dx,pz-a[1]-t*dz)}
function flatF(x,z){let f=1;for(const [fx,fz,r] of FLATS){const d=Math.hypot(x-fx,z-fz);f=Math.min(f,clamp((d-r)/200,0,1))}for(const s of PATHS){f=Math.min(f,.25+.75*clamp((segD(x,z,s[0],s[1])-40)/120,0,1))}return f*f*(3-2*f)}
function hgt(x,z){if(RT.dun)return 0;if(RT.stairs){const S=RT.stairs,dx=x-S.x,dz=z-S.z,rr=Math.hypot(dx,dz);if(rr<150){if(rr<56)return S.h+6;let a=Math.atan2(dz,dx);if(a<0)a+=Math.PI*2;return Math.min(1,a/(Math.PI*2*.92))*S.h}}const A=(RT.W||WORLDS[P.world]).amp;const e=Math.hypot(x,z);let h=A*(Math.sin(x*.0031)*Math.cos(z*.0027)+.6*Math.sin((x+z)*.0061+1)+.35*Math.sin(x*.013-z*.009))*flatF(x,z);const WW=RT.W||WORLDS[P.world];if(WW.ocean&&e>WS*.78){const k=clamp((e-WS*.78)/(WS*.1),0,1);h-=k*k*(3-2*k)*130}if(e>WS-250)h+=(e-WS+250)*.9;return h}
function terrain(W){
 const g=new T.PlaneGeometry(WS*2.4,WS*2.4,WS>4000?320:240,WS>4000?320:240);g.rotateX(-Math.PI/2);
 if(W.biomes)for(const b of W.biomes){b._L=new T.Color(b.gLow);b._H=new T.Color(b.gHigh);b._A=new T.Color(b.gAcc)}
 const pos=g.attributes.position,col=new Float32Array(pos.count*3),cL=new T.Color(W.gLow),cH=new T.Color(W.gHigh),cA=new T.Color(W.gAcc),cP=new T.Color('#a8845a'),c=new T.Color();
 for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i),h=hgt(x,z);pos.setY(i,h);
  let L0=cL,H0=cH,A0=cA;if(W.biomes){const nb=W.biomes.length,af=((Math.atan2(z,x)+Math.PI)/(2*Math.PI)*nb+nb-.5)%nb,k0=Math.floor(af),fr=af-k0,b0=W.biomes[k0%nb],b1=W.biomes[(k0+1)%nb],t=clamp((fr-.35)/.3,0,1);
   L0=b0._L.clone().lerp(b1._L,t);H0=b0._H.clone().lerp(b1._H,t);A0=b0._A.clone().lerp(b1._A,t);if(Math.hypot(x,z)<650){const q=clamp((650-Math.hypot(x,z))/250,0,1);L0.lerp(cL,q);H0.lerp(cH,q)}}
  c.copy(L0).lerp(H0,clamp(h/(W.amp*1.6)+.5,0,1));const n=Math.sin(x*.02)*Math.sin(z*.017)+Math.sin(x*.007+z*.011);if(n>1.1)c.lerp(A0,.5);if(W.water!=null&&W.biomes&&h<W.water+6)c.lerp(new T.Color('#c9b48a'),.6);
  let pd=1e9;for(const s of PATHS)pd=Math.min(pd,segD(x,z,s[0],s[1]));if(pd<45)c.lerp(W.deco==='dead'?new T.Color('#4a4458'):cP,.65);
  col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b}
 g.setAttribute('color',new T.BufferAttribute(col,3));g.computeVertexNormals();
 const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:1}));m.receiveShadow=true;gfxTerr(m);return m;
}
// ================= PROPS =================
function placeOk(x,z){if(Math.hypot(x,z)<480||Math.hypot(x,z)>WS-260)return false;for(const [fx,fz,r] of FLATS)if(Math.hypot(x-fx,z-fz)<r+60)return false;for(const s of PATHS)if(segD(x,z,s[0],s[1])<80)return false;return true}
let SCAT_F=null;
function scatter(G,r,n,fn){let k=0,tries=0;while(k<n&&tries++<n*40){const x=(r()*2-1)*(WS-300),z=(r()*2-1)*(WS-300);if(!placeOk(x,z))continue;if(SCAT_F&&!SCAT_F(x,z))continue;const WW=RT.W||WORLDS[P.world];if(WW.biomes&&WW.water!=null&&hgt(x,z)<WW.water+4)continue;const g=new T.Group();g.position.set(x,hgt(x,z),z);g.rotation.y=r()*6.28;G.add(g);fn(g,r,x,z);k++}}
const P_={
 column:(g,r,c)=>{const m=SM(c||0xf2efe6,{r:.7});const h=60+r()*60,broken=r()<.4;M3(BOX(),m,g,24,6,24,0,3,0);M3(CYL(),m,g,9,broken?h*.6:h,9,0,(broken?h*.6:h)/2+6,0);if(!broken)M3(BOX(),m,g,24,6,24,0,h+9,0)},
 temple:(g,r)=>{const m=SM(0xf2efe6,{r:.7});M3(BOX(),m,g,110,8,70,0,4,0);for(let i=0;i<4;i++)for(const s of[-1,1])M3(CYL(),m,g,6,60,6,-42+i*28,38,s*26);M3(BOX(),m,g,110,8,70,0,72,0);const rf=M3(CONE4(),SM(0xc9a227,{flat:1}),g,62,24,40,0,88,0);rf.rotation.y=Math.PI/4},
 olive:(g,r)=>{gfxSway(g);M3(CYL(),SM(0x6b5a3a),g,4,34,4,0,17,0);for(let i=0;i<4;i++)M3(SPH(),SM(i%2?0x8a9a5a:0x6a7a4a,{flat:1}),g,18,12,18,(r()-.5)*20,40+r()*10,(r()-.5)*20)},
 kelp:(g,r)=>{gfxSway(g);const m=SM(r()<.5?0x2f8f5a:0x4fae5a,{flat:1});const n=3+Math.floor(r()*3);for(let i=0;i<n;i++){const h=50+r()*90;const k=M3(CAP(6),m,g,4,h/14,4,(r()-.5)*30,h/2,(r()-.5)*30);k.rotation.z=(r()-.5)*.3}},
 coral:(g,r)=>{const cols=[0xff6a8a,0xff9a3a,0xb14cff,0xffd23f,0x4ad1c8];const m=SM(cols[Math.floor(r()*cols.length)],{e:0x220a10,ei:.3});for(let i=0;i<6;i++){const a=r()*6.283,h=14+r()*30;const b=M3(CYL(),m,g,3,h,3,Math.cos(a)*8,h/2,Math.sin(a)*8);b.rotation.z=Math.cos(a)*.5;b.rotation.x=Math.sin(a)*.5;M3(SPH(),m,g,5,5,5,Math.cos(a)*(8+h*.25),h,Math.sin(a)*(8+h*.25))}},
 shell:(g,r)=>{const m=SM(r()<.5?0xffd8c8:0xfff0e0);M3(SPH(),m,g,9,5,9,0,3,0);for(let i=0;i<5;i++){const b=M3(BOX(),SM(0xe8b8a8),g,1.5,5.5,10,(i-2)*3.4,3,0);b.rotation.z=(i-2)*.35}},
 bubbles:(g,r)=>{const m=SM(0xdff8ff,{op:.5,e:0x6ad1ff,ei:.4});for(let i=0;i<5;i++){const s=2+r()*4;M3(SPH(),m,g,s,s,s,(r()-.5)*20,20+i*22+r()*10,(r()-.5)*20)}},
 boat:(g,r)=>{const m=SM(0x7a5230);const h=M3(SPH(),m,g,50,14,18,0,8,0);M3(CYL(),SM(0x5a3a1c),g,2.5,70,2.5,0,45,0);const sl=M3(BOX(),SM(0xf2efe6,{ds:1}),g,2,40,34,0,52,0)},
 rock:(g,r,c)=>{const s=14+r()*30;M3(SPH(),SM(c,{flat:1}),g,s,s*.6,s*.8,0,s*.2,0)},
 cactus:(g,r)=>{const c=SM(0x4f9a3f);M3(CAP(3),c,g,9,9,9,0,32,0);const a=M3(CAP(1.6),c,g,6,6,6,-13,34,0);a.rotation.z=.9;const b=M3(CAP(1.6),c,g,6,6,6,13,42,0);b.rotation.z=-.9;M3(SPH(),SM(0xff6fb5),g,5,4,5,0,60,0)},
 palm:(g,r)=>{gfxSway(g);for(let i=0;i<4;i++){const t=M3(CYL(),SM(0x8a6a44),g,4-i*.5,18,4-i*.5,i*3,9+i*16,0);t.rotation.z=-.18}for(let i=0;i<7;i++){const a=i/7*6.283,l=M3(CAP(4),SM(0x3fa04a),g,4,4,4,12+Math.cos(a)*16,72,Math.sin(a)*16);l.rotation.z=Math.PI/2;l.rotation.y=-a;l.rotation.x=.4}},
 ruin:(g,r,c)=>{const m=SM(c||0xc9a070,{flat:1});for(let i=0;i<4;i++){const h=20+r()*50;M3(BOX(),m,g,22,h,16,i*24-36,h/2,0)}M3(CYL(),m,g,8,70,8,62,35,0)},
 statue:(g,r)=>{const mb=SM(0xf4f1ea,{r:.6}),gd=SM(0xffd23f,{m:.6,r:.3}),k=Math.floor(r()*5);M3(BOX(),SM(0xd8d4c8,{r:.8}),g,44,22,44,0,11,0);M3(BOX(),mb,g,36,8,36,0,26,0);const y=30;
  M3(CYL(),mb,g,7,34,7,-6,y+17,0);M3(CYL(),mb,g,7,34,7,6,y+17,0);M3(BOX(),mb,g,26,36,16,0,y+52,0);M3(SPH(),mb,g,11,12,11,0,y+80,0);
  const arm=(s,ry,rz)=>{const a=M3(CYL(),mb,g,4.5,28,4.5,s*17,y+58,0);a.rotation.z=rz;a.rotation.x=ry;return a};
  if(k===0){/* Perseus: sword up, round shield, winged helmet */arm(1,0,-2.6);M3(BOX(),gd,g,3,40,6,26,y+92,0);arm(-1,0,.3);const sh=M3(CYL(),gd,g,14,3,14,-24,y+50,6);sh.rotation.x=Math.PI/2;M3(BOX(),gd,g,16,4,4,0,y+88,0);M3(CONE4(),gd,g,4,12,2,-9,y+90,0).rotation.z=.9;M3(CONE4(),gd,g,4,12,2,9,y+90,0).rotation.z=-.9}
  else if(k===1){/* Zeus: lightning bolt raised, crown */arm(1,0,-2.7);for(let i=0;i<3;i++){const b=M3(BOX(),gd,g,4,14,4,26+(i%2?5:0),y+86+i*12,0);b.rotation.z=i%2?.6:-.6}arm(-1,0,.4);M3(CYL(),gd,g,12,6,12,0,y+88,0);M3(CONE4(),mb,g,14,20,10,0,y+70,0)}
  else if(k===2){/* Poseidon: trident */arm(1,0,-.2);M3(CYL(),gd,g,2.5,110,2.5,22,y+55,0);for(const dx of[-7,0,7])M3(CONE4(),gd,g,3,14,3,22+dx,y+116,0);M3(BOX(),gd,g,18,3,3,22,y+108,0);arm(-1,0,.4);M3(CONE4(),mb,g,14,22,10,0,y+70,0)}
  else if(k===3){/* Athena: spear, shield, crested helmet */arm(1,0,-.2);M3(CYL(),SM(0x8a6a44),g,2.5,120,2.5,22,y+60,0);M3(CONE4(),gd,g,4,14,4,22,y+124,0);arm(-1,0,.3);const sh=M3(CYL(),gd,g,16,3,16,-24,y+46,6);sh.rotation.x=Math.PI/2;M3(BOX(),gd,g,4,12,22,0,y+92,0)}
  else {/* Heracles: club over shoulder, lion cloak */arm(1,0,-2.3);const c=M3(CYL(),SM(0x8a6a44),g,5,46,5,20,y+90,-6);c.rotation.z=-.5;arm(-1,0,.3);M3(SPH(),SM(0xc9a227,{r:.8}),g,14,10,12,0,y+84,-4)}
  const s=1.6+r()*.8;g.scale.set(s,s,s)},
 fallencol:(g,r)=>{const m=SM(0xf2efe6,{r:.7});M3(BOX(),m,g,30,6,30,0,3,0);M3(CYL(),m,g,10,30,10,0,21,0);for(let i=0;i<2+Math.floor(r()*2);i++){const c=M3(CYL(),m,g,10,26+r()*20,10,30+i*34,10,(r()-.5)*30);c.rotation.z=Math.PI/2;c.rotation.y=(r()-.5)*.6}M3(BOX(),m,g,28,8,28,-26,4,18).rotation.y=.4},
 ruintemple:(g,r)=>{const m=SM(0xf2efe6,{r:.7});M3(BOX(),m,g,150,10,96,0,5,0);M3(BOX(),m,g,136,8,84,0,14,0);for(let i=0;i<5;i++)for(const s of[-1,1]){const h=r()<.4?20+r()*40:80;M3(CYL(),m,g,7,h,7,-60+i*30,18+h/2,s*36);if(h<80){const c=M3(CYL(),m,g,7,30,7,-60+i*30+(r()-.5)*20,24,s*(56+r()*20));c.rotation.x=Math.PI/2}}M3(BOX(),m,g,70,8,84,-34,102,0);M3(BOX(),SM(0xffd23f,{m:.5,r:.3}),g,20,30,20,0,33,0)},
 obelisk:(g,r)=>{M3(BOX(),SM(0x8a6a44),g,16,90,16,0,45,0);M3(CONE4(),SM(0xffd23f,{m:.6,r:.3}),g,12,16,12,0,98,0).rotation.y=Math.PI/4},
 bones:(g,r)=>{for(let i=0;i<4;i++){const b=M3(CAP(4),SM(0xe8e0d0),g,2.5,2.5,2.5,(r()-.5)*30,2,(r()-.5)*30);b.rotation.z=Math.PI/2;b.rotation.y=r()*3}M3(SPH(),SM(0xe8e0d0),g,7,6,7,8,5,0)},
 deadtree:(g,r,c)=>{const m=SM(c||0x3a2a1c);M3(CYL(),m,g,5,70,5,0,35,0);for(let i=0;i<4;i++){const b=M3(CYL(),m,g,2.5,34,2.5,(i%2?9:-9),45+i*7,0);b.rotation.z=(i%2?1:-1)*(.7+r()*.3);b.rotation.y=i*1.5}},
 campfire:(g,r)=>{for(let i=0;i<4;i++){const l=M3(CYL(),SM(0x5a3a1c),g,3,30,3,0,3,0);l.rotation.z=Math.PI/2;l.rotation.y=i*.8}const f=M3(CONE(),SM(0xff7a1a,{e:0xff5a00,ei:1.6}),g,9,26,9,0,13,0);g.userData.flame=f},
 flag:(g,r)=>{M3(CYL(),SM(0x5a3a1c),g,2.5,80,2.5,0,40,0);M3(BOX(),SM([0xd6283a,0x2b6fd8,0xffb000][Math.floor(r()*3)],{ds:1}),g,26,18,1,14,68,0)},
 tent:(g,r)=>{M3(CONE4(),SM([0xd6283a,0xe8dcc0,0x2b6fd8][Math.floor(r()*3)],{flat:1}),g,50,60,50,0,30,0).rotation.y=Math.PI/4},
 pine:(g,r)=>{gfxSway(g);g.scale.setScalar(.8+r()*.7);M3(CYL(),SM(0x5a3a1c),g,4,16,4,0,8,0);for(let i=0;i<3;i++){M3(CONE7(),SM(0x1f5a3a,{flat:1}),g,26-i*6,32,26-i*6,0,26+i*17,0);M3(CONE7(),SM(0xffffff),g,12-i*3,10,12-i*3,0,37+i*17,0)}},
 crystal:(g,r,c)=>{for(let i=0;i<4;i++){const h=25+r()*50,m=M3(CONE(),SM(c,{e:c,ei:.45,op:.85,r:.1}),g,7+r()*6,h,7+r()*6,(r()-.5)*34,h/2,(r()-.5)*22);m.rotation.set((r()-.5)*.6,0,(r()-.5)*.6)}},
 snowman:(g,r)=>{const s=SM(0xffffff);M3(SPH(),s,g,16,16,16,0,14,0);M3(SPH(),s,g,11,11,11,0,36,0);M3(SPH(),s,g,8,8,8,0,52,0);const n=M3(CONE(),SM(0xff7a1a),g,2,10,2,0,52,9);n.rotation.x=Math.PI/2;M3(BOX(),SM(0xd6283a),g,20,4,18,0,44,0)},
 lamp:(g,r,c)=>{M3(CYL(),SM(0x2a2a30,{m:.6}),g,2,70,2,0,35,0);M3(SPH(),SM(0xfff0c0,{e:c||0xffc861,ei:1.5}),g,6,8,6,0,74,0)},
 house:(g,r,c)=>{M3(BOX(),SM(c||0x8a6a5a),g,70,50,60,0,25,0);M3(CONE4(),SM(0x5a3a2a,{flat:1}),g,58,36,50,0,68,0).rotation.y=Math.PI/4;M3(BOX(),SM(0x221100,{e:0xffc861,ei:1.1}),g,12,14,2,18,30,31);M3(BOX(),SM(0x4a2e18),g,14,26,2,-14,13,31)},
 spike:(g,r)=>{for(let i=0;i<4;i++){const h=30+r()*55,m=M3(CONE4(),SM(0x2a1438,{m:.5,r:.15,flat:1}),g,9+r()*6,h,9+r()*6,(r()-.5)*36,h/2,(r()-.5)*24);m.rotation.set((r()-.5)*.5,r()*3,(r()-.5)*.5)}},
 lavapool:(g,r)=>{const m=M3(CYL(),SM(0xff6a00,{e:0xff5000,ei:1.3,r:.3}),g,30+r()*25,2,20+r()*15,0,1,0);m.castShadow=false;M3(SPH(),SM(0x241010,{flat:1}),g,12,8,10,30,4,-10)},
 geyser:(g,r)=>{M3(CYL(),SM(0x3a1a12,{flat:1}),g,18,8,18,0,4,0);g.userData.gey=M3(CYL(),SM(0xff9a2a,{e:0xff6a00,ei:1.6,op:.85}),g,6,1,6,0,0,0)},
 tree:(g,r)=>{gfxSway(g);g.scale.setScalar(.8+r()*.6);M3(CYL(),SM(0x6b4423),g,6,50,6,0,25,0);const L=[0x3f8f3a,0x56a84a,0x2f7a35];for(let i=0;i<4;i++)M3(SPH(),SM(L[i%3]),g,26-i*3,24-i*3,26-i*3,(r()-.5)*24,58+i*10,(r()-.5)*24)},
 mushroom:(g,r)=>{g.scale.setScalar(.8+r()*1.2);M3(CYL(),SM(0xf5ecd8),g,5,18,5,0,9,0);M3(SPH(),SM([0xe0303a,0xb14cff,0xff8a1a][Math.floor(r()*3)]),g,16,9,16,0,19,0);for(let i=0;i<5;i++)M3(SPH(),SM(0xffffff),g,2.5,2,2.5,Math.cos(i*1.3)*9,25,Math.sin(i*1.3)*9)},
 flowers:(g,r)=>{const C=[0xff3b3b,0xff8a1a,0xffd23f,0x3f8fff,0xb14cff,0xff6fb5,0xffffff];for(let i=0;i<9;i++){const x=(r()-.5)*60,z=(r()-.5)*36;M3(CYL(),SM(0x2f6e2c),g,1,14,1,x,7,z);M3(SPH(),SM(C[Math.floor(r()*7)],{r:.5}),g,5,4,5,x,15,z)}},
 hedge:(g,r)=>{const h=M3(CAP(2),SM(0x2f6e2c),g,16,16,16,0,16,0);h.rotation.z=Math.PI/2},
 pond:(g,r)=>{const m=M3(CYL(),SM(0x3f9fe8,{m:.3,r:.1}),g,60,1,36,0,1,0);m.castShadow=false;for(let i=0;i<4;i++)M3(CYL(),SM(0x3fae3a),g,8,1.5,6,(r()-.5)*70,2,(r()-.5)*36)},
 grave:(g,r)=>{const s=SM(0x8a8a96,{r:.95});M3(BOX(),s,g,22,30,6,0,15,0);const t=M3(CYL(),s,g,11,6,11,0,30,0);t.rotation.x=Math.PI/2;M3(BOX(),SM(0x1a1420),g,2,12,1,0,20,3.2);M3(BOX(),SM(0x1a1420),g,10,2,1,0,22,3.2)},
 pumpkin:(g,r)=>{M3(SPH(),SM(0xff7a1a,{e:0xff5a00,ei:.35}),g,14,10,14,0,10,0);M3(CYL(),SM(0x3f7a3a),g,2,8,2,0,22,0);M3(BOX(),SM(0x221100,{e:0xffd23f,ei:1.4}),g,10,3,1,0,11,13.5)},
 fence:(g,r)=>{const f=SM(0x2a2a30,{m:.5});for(let i=0;i<7;i++){M3(CYL(),f,g,1.6,38,1.6,i*10-30,19,0);M3(CONE(),f,g,3,6,3,i*10-30,40,0)}M3(BOX(),f,g,68,2,2,0,30,0)},
 ghostlight:(g,r)=>{const m=M3(SPH(),SM(0x7dff9a,{e:0x7dff9a,ei:1.6,op:.8}),g,5,5,5,0,30,0);m.castShadow=false;g.userData.float=m}
};
const TOWNN={g:['Emberford','Pinecrest','Sandhollow','Frostvale','Mossbrook','Stonebridge','Sunhaven','Willowmere','Ashgrove','Copperfield','Ravenhold','Brightwater','Oakenshield'],s:['Cloudspire','Haloheim','Skyreach','Starfall','Zephyria','Moonhaven','Galewind','Sunpeak','Nimbus Hollow'],o:['Coralhaven','Pearlport','Kelpwood','Shellbrook']};
function towns(G,W,r){RT.towns=[];const sky=W.deco==='sky',sea=W.name==='The Great Ocean',nb=W.biomes.length,names=sky?TOWNN.s:sea?TOWNN.o:TOWNN.g;let ni=0;
 const NT=sky?9:sea?4:13;for(let k=0;k<NT;k++){let cx,cz,ok=false;for(let t=0;t<300&&!ok;t++){const a=r()*6.283,d=WS*(.15+r()*.55);cx=Math.cos(a)*d;cz=Math.sin(a)*d;ok=placeOk(cx,cz)&&!(W.water!=null&&hgt(cx,cz)<W.water+10)&&RT.towns.every(q=>Math.hypot(q.x-cx,q.z-cz)>WS*(sea?.3:.24))&&Math.hypot(cx,cz)>900&&!(RT.atl&&Math.hypot(RT.atl.x-cx,RT.atl.z-cz)<1300);for(let q=0;q<8&&ok;q++){const x=cx+Math.cos(q*.785)*220,z=cz+Math.sin(q*.785)*220;ok=placeOk(x,z)&&!(W.water!=null&&hgt(x,z)<W.water+8)}if(ok)for(let q=0;q<8&&ok;q++){const x=cx+Math.cos(q*.785)*380,z=cz+Math.sin(q*.785)*380;ok=placeOk(x,z)}}
  if(!ok)continue;const b=W.biomes[Math.max(0,biomeIx(cx,cz))];const nm=names[ni++%names.length];RT.towns.push({x:cx,z:cz,r:420,name:nm});
  const d=b.deco,wallC=sea?0xd8e8e8:sky?0xf4f1ea:d==='ice'?0x8aa0c0:d==='tomb'?0xd8b07a:d==='lava'?0x4a2a24:d==='dead'?0x4a4458:d==='reef'||d==='beach'?0xe8dcc0:0x9a7a5a,roofC=sea?0x2fb8c8:sky?0xffd23f:d==='ice'?0xe8f2ff:d==='lava'?0x2a1410:d==='dead'?0x2a2030:d==='beach'?0x2fb8c8:0xa0402a;
  const at=(x,z,f)=>{const g=new T.Group();g.position.set(cx+x,hgt(cx+x,cz+z),cz+z);G.add(g);f(g);return g};
  const wm=SM(wallC,{r:.8}),rm=SM(roofC,(sky||sea)?{m:.5,r:.3}:{flat:1}),win=SM(0x221100,{e:0xffc861,ei:1.1}),dm=SM(0x4a2e18);
  // square, fountain
  at(0,0,g=>{const pl=M3(CYL(),SM(sky?0xe8e4da:0xb8a888,{r:.9}),g,120,3,120,0,1,0);pl.castShadow=false;M3(CYL(),wm,g,26,12,26,0,6,0);M3(CYL(),SM(0x6ad1ff,{e:0x2f8fd8,ei:.4}),g,22,2,22,0,12,0);M3(CYL(),wm,g,4,26,4,0,22,0);M3(SPH(),SM(0x9af0ff,{e:0x6ad1ff,ei:1.2}),g,6,6,6,0,37,0)});
  const nH=12+Math.floor(r()*4);for(let i=0;i<nH;i++){const a=i/nH*6.283+r()*.2,dd=(i%2?300:210)+r()*50;at(Math.cos(a)*dd,Math.sin(a)*dd,g=>{g.rotation.y=-a-Math.PI/2;const big=r()<.35,w=110+r()*50,h=(big?170:100)+r()*60,dp=90+r()*30;if(big){M3(BOX(),wm,g,w*.4,h*.5,w*.4,w*.42,h+h*.25,0);M3(CONE4(),rm,g,w*.34,70,w*.34,w*.42,h*1.5+35,0).rotation.y=Math.PI/4}for(let fl=1;fl<h/60;fl++)for(const wx of[-.3,0,.3])M3(BOX(),win,g,14,18,2,w*wx,fl*60+10,dp/2+1);
   M3(BOX(),wm,g,w,h,dp,0,h/2,0);if(sky||sea){M3(SPH(),rm,g,w*.38,w*.32,w*.38,0,h,0);for(const sx of[-1,1])M3(CYL(),wm,g,4,h,4,sx*w*.42,h/2,dp/2+6)}else M3(CONE4(),rm,g,w*.85,50+r()*24,dp*.85,0,h+30,0).rotation.y=Math.PI/4;
   M3(BOX(),dm,g,26,48,2,0,24,dp/2+1)})}
  for(let i=0;i<6;i++){const a=i/6*6.283+.26;at(Math.cos(a)*95,Math.sin(a)*95,g=>P_.lamp(g,r))}
  for(let i=0;i<3;i++){const a=r()*6.283;at(Math.cos(a)*60,Math.sin(a)*60,g=>{g.rotation.y=r()*6;M3(BOX(),SM(0x8a6a44),g,30,16,18,0,8,0);M3(BOX(),SM([0xd6283a,0x2b6fd8,0xffb000,0x3fa04a][Math.floor(r()*4)],{ds:1}),g,36,2,24,0,32,0);for(const sx of[-1,1])M3(CYL(),SM(0x5a3a1c),g,1.5,32,1.5,sx*16,16,0);for(let q=0;q<4;q++)M3(SPH(),SM([0xff5a3a,0xffd23f,0x7dff9a][q%3]),g,3,3,3,-9+q*6,18,4)})}
  at(0,-400,g=>P_.flag(g,r));at(0,400,g=>P_.flag(g,r));if(sky||sea)at(70,0,g=>P_.statue(g,r))}}
function atlantis(G,r){let cx=0,cz=0;const AB=WORLDS[P.world].biomes.findIndex(b=>b.atlantis);for(let t=0;t<300;t++){const a=AB>=0?(AB+.3+r()*.4)/WORLDS[P.world].biomes.length*6.283-Math.PI:r()*6.283,d=WS*(.3+r()*.35);cx=Math.cos(a)*d;cz=Math.sin(a)*d;let ok=placeOk(cx,cz);for(let k=0;k<8&&ok;k++)ok=placeOk(cx+Math.cos(k*.785)*380,cz+Math.sin(k*.785)*380);if(ok)break}
 RT.atl={x:cx,z:cz,r:520};const mb=SM(0xd8e8e8,{r:.6}),gd=SM(0xffd23f,{m:.6,r:.3,e:0x6a5a10,ei:.3}),tq=SM(0x2fb8c8,{r:.4,e:0x0a5a6a,ei:.4}),glow=SM(0x9af0ff,{e:0x6ad1ff,ei:1.6});
 const at=(x,z,f)=>{const g=new T.Group();g.position.set(cx+x,hgt(cx+x,cz+z),cz+z);G.add(g);f(g);return g};
 // central palace with golden dome
 at(0,0,g=>{M3(CYL(),mb,g,170,20,170,0,10,0);M3(CYL(),mb,g,130,20,130,0,30,0);for(let i=0;i<16;i++){const a=i/16*6.283;M3(CYL(),mb,g,8,110,8,Math.cos(a)*110,95,Math.sin(a)*110)}M3(CYL(),mb,g,120,14,120,0,156,0);M3(SPH(),gd,g,100,80,100,0,166,0);M3(CYL(),gd,g,6,60,6,0,270,0);M3(SPH(),glow,g,14,14,14,0,306,0);
  // giant Poseidon statue on top steps
  const s=new T.Group();s.position.set(0,40,140);g.add(s);P_.statue(s,()=>.45);s.scale.set(3.2,3.2,3.2)});
 // ring wall with towers and gates
 for(let i=0;i<28;i++){const a=i/28*6.283;if(i%7===0)continue;at(Math.cos(a)*480,Math.sin(a)*480,g=>{g.rotation.y=-a;const br=r()<.3;M3(BOX(),mb,g,20,br?30+r()*30:70,112,0,(br?25:35),0)})}
 for(let i=0;i<4;i++){const a=i/4*6.283+.45;at(Math.cos(a)*480,Math.sin(a)*480,g=>{M3(CYL(),mb,g,34,150,34,0,75,0);M3(CONE7(),tq,g,40,60,40,0,180,0);M3(SPH(),glow,g,10,10,10,0,214,0)})}
 // houses with domes, arches, columns
 for(let i=0;i<34;i++){const a=r()*6.283,d=200+r()*240,x=Math.cos(a)*d,z=Math.sin(a)*d;at(x,z,g=>{g.rotation.y=r()*6;const t=r();
  if(t<.55){const w=40+r()*30,h=34+r()*30;M3(BOX(),mb,g,w,h,w,0,h/2,0);M3(SPH(),r()<.5?tq:gd,g,w*.45,w*.4,w*.45,0,h,0);M3(BOX(),SM(0x1a3a4a),g,12,20,3,0,10,w/2+1)}
  else if(t<.8){for(let k=0;k<4;k++){const h=r()<.35?20+r()*40:80;M3(CYL(),mb,g,6,h,6,k*22-33,h/2,0)}M3(BOX(),mb,g,90,8,14,0,84,0)}
  else{const s=new T.Group();g.add(s);P_.statue(s,r)}})}
 // glowing streets of light orbs
 for(let i=0;i<24;i++){const a=i/24*6.283;at(Math.cos(a)*320,Math.sin(a)*320,g=>{M3(CYL(),mb,g,3,30,3,0,15,0);M3(SPH(),glow,g,7,7,7,0,34,0)})}
 // coral overgrowing the city
 for(let i=0;i<40;i++){const a=r()*6.283,d=150+r()*360;at(Math.cos(a)*d,Math.sin(a)*d,g=>P_.coral(g,r))}
}
function worldProps(G,W,r){
 if(W.biomes&&!W._inner){W.biomes.forEach((b,k)=>{SCAT_F=(x,z)=>biomeIx(x,z)===k;worldProps(G,Object.assign({},W,{deco:b.deco,biomes:null,_inner:1,_sc:b.sc||1.05}),r)});SCAT_F=null;if(W.name==='The Great Ocean'&&!RT.surf)atlantis(G,r);if(W.name==='The Great World'||W.deco==='sky'||(W.name==='The Great Ocean'&&!RT.surf))towns(G,W,r);
  const mc=SM(0x6a6a6a,{flat:1});for(let i=0;i<70;i++){const a=i/70*6.283,d=WS+80+r()*120,x=Math.cos(a)*d,z=Math.sin(a)*d,h=260+r()*260,rad=220+r()*140;M3(CONE7(),mc,G,rad,h,rad,x,h/2+hgt(x,z)-40,z).rotation.y=r()*3}return}
 const S_=(n,f,...a)=>scatter(G,r,Math.round(n*1.8*(W._sc||1)),(g,rr)=>P_[f](g,rr,...a));
 if(W.deco==='tomb'){S_(70,'rock',0xb08a5e);S_(45,'cactus');S_(18,'palm');S_(22,'ruin');S_(10,'obelisk');S_(25,'bones');S_(14,'campfire');S_(14,'flag');S_(14,'deadtree');S_(8,'tent')}
 if(W.deco==='ice'){S_(80,'pine');S_(40,'rock',0xe8f2ff);S_(26,'crystal',0x6ad1ff);S_(14,'crystal',0xc77dff);S_(16,'snowman');S_(14,'lamp');S_(10,'house',0x5a6b85)}
 if(W.deco==='lava'){S_(45,'spike');S_(35,'lavapool');S_(18,'geyser');S_(50,'rock',0x241010);S_(25,'deadtree',0x1a0e08);S_(12,'crystal',0xff5a00)}
 if(W.deco==='garden'){S_(90,'tree');S_(40,'flowers');S_(30,'mushroom');S_(25,'hedge');S_(10,'pond');S_(30,'rock',0x7a8a6a)}
 if(W.deco==='greek'){S_(70,'olive');S_(45,'column');S_(10,'temple');S_(30,'flowers');S_(30,'rock',0xd8d4c8);S_(10,'pond');S_(14,'campfire');S_(12,'flag')}
 if(W.deco==='storm'){S_(80,'pine');S_(30,'column',0x9aa0b0);S_(40,'rock',0x5a6070);S_(25,'crystal',0xffe14d);S_(20,'deadtree');S_(8,'temple')}
 if(W.deco==='reef'){S_(110,'kelp');S_(80,'coral');S_(40,'shell');S_(50,'bubbles');S_(40,'rock',0x5a7a8a);S_(14,'column',0xb8d8e0);S_(10,'boat')}
 if(W.deco==='reef'&&W.name==='The Great Ocean'){S_(90,'kelp');S_(90,'coral');S_(40,'fallencol');S_(20,'ruintemple');S_(25,'statue');S_(30,'shell');S_(30,'bubbles');S_(12,'boat')}
 if(W.deco==='beach'){S_(80,'palm');S_(40,'rock',0x9a8a6a);S_(40,'shell');S_(16,'boat');S_(14,'campfire');S_(12,'tent');S_(20,'column')}
 if(W.deco==='atlas'){S_(40,'pine');S_(45,'rock',0x8a8a90);S_(55,'column',0xe8e4da);S_(18,'temple');S_(20,'ruintemple');S_(40,'fallencol');S_(30,'statue');S_(14,'crystal',0xffe14d)}
 if(W.deco==='sky'){S_(70,'column',0xfff6e0);S_(28,'temple');S_(22,'ruintemple');S_(40,'fallencol');S_(30,'statue');S_(35,'olive');S_(30,'flowers');S_(25,'crystal',0xffd23f)}
 if(W.deco==='dead'){S_(60,'grave');S_(30,'deadtree');S_(20,'pumpkin');S_(18,'fence');S_(20,'crystal',0xb14cff);S_(30,'ghostlight');S_(25,'rock',0x3a3050)}
 // edge mountains
 const mc=SM(new T.Color(W.gAcc).multiplyScalar(.8).getHex(),{flat:1}),cc=SM(W.deco==='lava'?0xff5a00:W.deco==='garden'||W.deco==='reef'?0x3f8f3a:0xffffff,{flat:1,e:W.deco==='lava'?0xff4a00:0,ei:1});
 for(let i=0;i<46;i++){const a=i/46*6.283,d=WS+80+r()*120,x=Math.cos(a)*d,z=Math.sin(a)*d,h=260+r()*260,rad=220+r()*140;const m=M3(CONE7(),mc,G,rad,h,rad,x,h/2+hgt(x,z)-40,z);m.rotation.y=r()*3;M3(CONE7(),cc,G,rad*.28,h*.28,rad*.28,x,h*.86+hgt(x,z)-40,z).rotation.y=m.rotation.y}
}

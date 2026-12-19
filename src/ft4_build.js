 const GC={},geo=(k,f)=>GC[k]||(GC[k]=f());
 const SPH=()=>geo('s',()=>new T.SphereGeometry(1,40,28));
 const CAP=q=>{q=Math.round(q*10)/10;return geo('c'+q,()=>new T.CapsuleGeometry(1,q,8,16))};
 const CONE=()=>geo('k',()=>new T.ConeGeometry(1,1,32));
 const CYL=()=>geo('y',()=>new T.CylinderGeometry(1,1,1,32));
 const ROBE=()=>geo('r',()=>new T.CylinderGeometry(.5,1,1,28));
 const BOX=()=>geo('b',()=>new T.BoxGeometry(1,1,1));
 const TOR=()=>geo('t',()=>new T.TorusGeometry(1,.14,14,48));
 const HALF=()=>geo('h',()=>new T.TorusGeometry(1,.06,8,24,Math.PI));
 const WINGC=()=>geo('wc',()=>{const sh=new T.Shape();sh.moveTo(0,.15);sh.quadraticCurveTo(1.1,.75,2.1,.85);sh.quadraticCurveTo(1.95,.3,1.85,-.15);sh.quadraticCurveTo(1.55,-.2,1.35,-.55);sh.quadraticCurveTo(1.05,-.45,.75,-.62);sh.quadraticCurveTo(.45,-.4,0,-.45);sh.lineTo(0,.15);const g=new T.ShapeGeometry(sh,10);const P2=g.attributes.position;for(let i=0;i<P2.count;i++){const x=P2.getX(i),y=P2.getY(i);P2.setZ(i,-.32*(x/2.1)**2-.12*Math.sin(x*2.2)*Math.max(0,-y))}g.computeVertexNormals();return g});
 const WING=()=>geo('w',()=>{const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(1.9,.7);sh.lineTo(1.7,-.2);sh.lineTo(1.2,-.1);sh.lineTo(1,-.6);sh.lineTo(.5,-.4);sh.lineTo(0,-.5);return new T.ShapeGeometry(sh)});

 const TEXC={};function TEX(k){if(TEXC[k])return TEXC[k];const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,256,256);let rep=3;
  if(k==='scale'||k==='plate'){const s=k==='plate'?64:32;for(let r=0;r<=256/s*2+1;r++)for(let q=-1;q<=256/s;q++){const cx=q*s+(r%2?s/2:0),cy=r*s*.5;const g=x.createRadialGradient(cx,cy-s*.2,2,cx,cy,s*.62);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#a8a8a8');x.fillStyle=g;x.beginPath();if(k==='plate')x.rect(cx-s/2+2,cy-s*.25,s-4,s*.5-3);else x.arc(cx,cy,s*.55,0,Math.PI);x.fill();x.strokeStyle='rgba(40,40,40,.45)';x.lineWidth=2;x.stroke()}rep=k==='plate'?2:4}
  else if(k==='belly'){for(let i=0;i<256;i+=24){x.fillStyle='#d8d8d8';x.fillRect(0,i,256,10);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,i+10,256,2)}rep=2}
  else if(k==='bark'){x.fillStyle='#d8c8b0';x.fillRect(0,0,256,256);for(let i=0;i<70;i++){const X=Math.random()*256;x.strokeStyle='rgba(50,30,10,'+(.25+Math.random()*.4)+')';x.lineWidth=1+Math.random()*4;x.beginPath();x.moveTo(X,0);for(let y=0;y<=256;y+=32)x.lineTo(X+Math.sin(y*.05+i)*6,y);x.stroke()}for(let i=0;i<6;i++){x.strokeStyle='rgba(40,20,5,.6)';x.lineWidth=3;x.beginPath();x.ellipse(Math.random()*256,Math.random()*256,8,14,0,0,6.3);x.stroke()}rep=2}
  else if(k==='leaf'){for(let i=0;i<20;i++){x.strokeStyle='rgba(20,70,10,.5)';x.lineWidth=2;x.beginPath();x.moveTo(0,i*13);x.quadraticCurveTo(128,i*13-30,256,i*13);x.stroke()}rep=1}
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep,rep);if(T.sRGBEncoding)t.encoding=T.sRGBEncoding;TEXC[k]=t;return t}
 function kit(){
  const mats=[];
  const mat=(c,o={})=>{const m=new T.MeshStandardMaterial({color:c,roughness:o.r??.6,metalness:o.m??0,emissive:o.e||0x000000,emissiveIntensity:o.ei??1,side:o.ds?T.DoubleSide:T.FrontSide});m.userData.e0=m.emissive.clone();m.userData.ei0=m.emissiveIntensity;mats.push(m);return m};
  const add=(g,m,p,sx,sy,sz,x,y,z)=>{const o=new T.Mesh(g,m);o.scale.set(sx,sy??sx,sz??sx);o.position.set(x||0,y||0,z||0);p.add(o);return o};
  return{mats,mat,add};
 }
 function build(e){
  const {mats,mat,add}=kit(),G=new T.Group(),U=G.userData;U.mats=mats;U.legs=[];
  const sph=(m,sx,sy,sz,x,y,z,p)=>add(SPH(),m,p||G,sx,sy,sz,x,y,z);
  const glow=e.tier>=4,eyeC=glow?0x7dff9a:0xffd23f;
  const eye=(x,y,z,c,p,r)=>sph(mat(0x111111,{e:c||0,ei:1.2}),r||.08,r||.08,r||.08,x,y,z,p);
  const pivot=(x,y,z,p)=>{const o=new T.Group();o.position.set(x,y,z);(p||G).add(o);return o};
  const swordIn=(p)=>{add(BOX(),mat(0xdfe6ee,{m:.9,r:.25}),p,.09,1,.03,0,.6,0);add(BOX(),mat(0xc9a227,{m:.6,r:.3}),p,.36,.06,.1,0,.08,0);add(CYL(),mat(0x6b4423),p,.04,.22,.04,0,-.06,0)};
  let headY=1.8;
  if(e.kind==='zombie'){
   const skin=mat(e.col),cloth=mat(0x6b5a4a,{r:.9}),pants=mat(0x3b4a5c,{r:.9});
   for(const sd of[-1,1]){const lg=pivot(sd*.26,.62,0);add(CAP(2.4),pants,lg,.17,.17,.17,0,-.32,0);U.legs.push([lg,sd])}
   sph(cloth,.58,.62,.46,0,1.05,0);
   sph(skin,.45,.45,.45,0,1.78,0);
   eye(-.17,1.84,.38,0);eye(.17,1.82,.38,0xff2a2a);
   add(BOX(),mat(0x2e3d23),G,.3,.06,.05,0,1.62,.42);
   const al=pivot(-.6,1.35,0);add(CAP(3),skin,al,.12,.12,.12,0,-.32,0);al.rotation.x=-1.4;
   const ar=pivot(.6,1.35,0);add(CAP(3),skin,ar,.12,.12,.12,0,-.32,0);const sw=pivot(0,-.62,0,ar);sw.rotation.x=Math.PI/2;swordIn(sw);U.arm=ar;U.armBase=-1.2;
  }else if(e.kind==='skeleton'){
   const bone=mat(e.col,{r:.45});
   for(const sd of[-1,1]){const lg=pivot(sd*.16,.66,0);add(CAP(6),bone,lg,.07,.07,.07,0,-.33,0);U.legs.push([lg,sd])}
   sph(bone,.3,.12,.2,0,.7,0);
   add(CYL(),bone,G,.06,.75,.06,0,1.05,0);
   for(const [y,r] of[[1.32,.3],[1.17,.29],[1.02,.24]]){const t=add(TOR(),bone,G,r,r,r*1.1,0,y,0);t.rotation.x=Math.PI/2}
   sph(bone,.42,.42,.42,0,1.78,0);
   sph(mat(0x111111,{e:glow?0x7dff9a:0,ei:1}),.12,.12,.12,-.15,1.8,.32);sph(mat(0x111111,{e:glow?0x7dff9a:0,ei:1}),.12,.12,.12,.15,1.8,.32);
   add(BOX(),bone,G,.32,.12,.26,0,1.48,.1);
   const al=pivot(-.38,1.35,0);add(CAP(6),bone,al,.06,.06,.06,0,-.3,0);al.rotation.x=-1.5;
   const bow=add(HALF(),mat(0x8a5a2b,{r:.7}),al,.6,.6,.6,0,-.65,0);bow.rotation.set(0,Math.PI/2,Math.PI/2);
   add(CYL(),mat(0xdddddd),al,.01,1.2,.01,0,-.65,-.05).rotation.x=Math.PI/2;
   const ar=pivot(.38,1.35,0);add(CAP(6),bone,ar,.06,.06,.06,0,-.3,0);ar.rotation.x=-1.3;U.arm=ar;U.armBase=-1.3;U.draw=1;
  }else if(e.kind==='witch'){
   const robe=mat(e.col,{r:.8}),skin=mat(glow?0xb8c4b0:0x8fd16a),hat=mat(0x1b1030,{r:.8});
   const broom=pivot(0,.15,0);U.broom=broom;add(CYL(),mat(0x8a5a2b),broom,.05,2.4,.05,0,0,0).rotation.x=Math.PI/2;const br=add(CONE(),mat(0xc9a227,{r:.9}),broom,.28,.6,.28,0,0,-1.35);br.rotation.x=Math.PI/2;
   add(ROBE(),robe,G,.75,1.3,.75,0,.85,0);
   sph(skin,.36,.36,.36,0,1.72,0);
   const nose=add(CONE(),skin,G,.07,.28,.07,0,1.68,.42);nose.rotation.x=Math.PI/2;U.nose=nose;
   eye(-.13,1.78,.31,0,G,.06);eye(.13,1.78,.31,0,G,.06);
   const hb=add(CYL(),hat,G,.58,.05,.58,0,1.98,0);const hc=add(CONE(),hat,G,.34,.9,.34,0,2.42,-.05);hc.rotation.x=-.18;U.hat=[hb,hc];
   const ar=pivot(.5,1.3,0);add(CAP(3),robe,ar,.11,.11,.11,0,-.3,0);ar.rotation.x=-1.2;U.arm=ar;U.armBase=-1.2;
   U.orb=sph(mat(0x7dff6a,{e:0x7dff6a,ei:1.5}),.18,.18,.18,0,-.68,0,ar);U.orb.visible=false;
   U.hover=.45;headY=2.2;
  }else if(e.kind==='dragon'){
   const nm=e.name||'',DV=['classic','serpent','wyvern','armored','crystal','frilled'],dv=(e.spec&&e.spec.dv)||DV[[...nm].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7)%6];U.dv=dv;
   const wood=dv==='wood',snake=wood||dv==='serpent';
   const sk=mat(e.col,{r:wood?.95:dv==='crystal'?.3:.5,m:dv==='crystal'?.25:0});sk.map=TEX(wood?'bark':dv==='armored'?'plate':'scale');
   const bel=mat(wood?0x9a7a4a:glow?0xbdb7a8:0xf4a261,{r:.7});bel.map=TEX(wood?'bark':'belly');
   const accH=wood?0x3fcf5b:new T.Color(e.acc||e.col).offsetHSL(e.acc?0:.45,0,.15).getHex(),gold=mat(wood?0x5a3a1c:0xffd23f,{m:wood?0:.5,r:wood?.9:.35});if(wood)gold.map=TEX('bark');
   const leaf=mat(0x3fcf5b,{r:.7}),dk=new T.Color(e.col).multiplyScalar(.6).getHex();
   // legs
   if(!snake){const LP=dv==='wyvern'?[[-.45,-.4],[.45,-.4]]:[[-.5,.5],[.5,.5],[-.5,-.5],[.5,-.5]],lw=dv==='armored'?.28:dv==='wyvern'?.26:.2;
    for(const [x,z] of LP){const lg=pivot(x,.55,z);add(CAP(1.5),sk,lg,lw,lw,lw,0,-.3,0);U.legs.push([lg,x*z>0?1:-1]);if(dv==='armored')add(BOX(),mat(dk),lg,.38,.18,.38,0,-.62,.05)}}
   // body
   if(snake){U.seg=[];for(let i=0;i<11;i++){const r0=.62*(1-i*.065),x=Math.sin(i*.8)*.4,o=sph(sk,r0,r0*.9,r0*1.1,x,1.05-i*.055,.45-i*.44);o.userData.bx=x;U.seg.push([o,i]);
     const bb=sph(bel,.8,.7,.9,0,-.25,.12,o);if(wood&&i%2===0){sph(leaf,.35,.25,.35,.3,.8,0,o);sph(leaf,.28,.2,.28,-.35,.75,-.2,o)}
     if(wood&&i%3===1){const br=add(CYL(),gold,o,.08,.7,.08,.2,.95,0);br.rotation.z=-.5}}
    const tip=add(CONE(),sk,U.seg[10][0],.5,1.6,.5,0,0,-1.3);tip.rotation.x=-Math.PI/2;if(wood){const lf=add(SPH(),leaf,U.seg[10][0],.7,.18,1,0,0,-2.1)}}
   else{const bs=dv==='armored'?1.15:dv==='wyvern'?.85:1;sph(sk,.9*bs,.75*bs,1.2*bs,0,1.1,0);sph(bel,.68*bs,.55*bs,.95*bs,0,.98,.18)}
   // neck and head (same spot for every dragon)
   const nk=add(CAP(2.5),sk,G,.36,.36,.36,0,1.6,.8);nk.rotation.x=.8;sph(sk,.42,.42,.5,0,1.78,1.0);
   sph(sk,.5,.44,.58,0,2.0,1.18);sph(sk,.36,.26,.46,0,1.86,1.55);sph(bel,.3,.12,.4,0,1.72,1.52);
   if(wood){for(const sd of[-1,1]){const a1=add(CYL(),gold,G,.06,.6,.06,sd*.25,2.45,.95);a1.rotation.z=-sd*.5;a1.rotation.x=-.4;const a2=add(CYL(),gold,G,.04,.35,.04,sd*.45,2.75,.85);a2.rotation.z=sd*.4;sph(leaf,.12,.08,.12,sd*.52,2.9,.82);eye(sd*.2,2.08,1.48,0x7dff6a)}}
   else for(const sd of[-1,1]){const big=dv==='armored'||dv==='classic',h=add(CONE(),gold,G,big?.11:.08,big?.65:.45,big?.11:.08,sd*.2,2.38,.95);h.rotation.x=-.5;if(dv==='armored'){const h2=add(CONE(),gold,G,.07,.35,.07,sd*.36,2.25,1.0);h2.rotation.z=-sd*.9}eye(sd*.2,2.08,1.48,dv==='crystal'?0x9af0ff:eyeC)}
   // tails
   if(!snake){const tl=add(CONE(),sk,G,.3,dv==='wyvern'?2.4:1.5,.3,0,.95,dv==='wyvern'?-2:-1.6);tl.rotation.x=-Math.PI/2;
    if(dv==='wyvern'){const sp=add(CONE4(),mat(accH,{ds:1}),G,.35,.5,.06,0,.95,-3.2);sp.rotation.x=-Math.PI/2}
    if(dv==='armored'){sph(mat(dk,{r:.5}),.32,.32,.32,0,.95,-2.35);for(let k=0;k<6;k++){const a=k/6*6.283,c=add(CONE(),gold,G,.06,.25,.06,Math.cos(a)*.32,.95+Math.sin(a)*.32,-2.35);c.rotation.z=a-Math.PI/2}
     for(let k=0;k<5;k++)add(BOX(),mat(accH,{r:.4}),G,.5-k*.05,.12,.3,0,1.78-k*.05,.55-k*.38).rotation.x=-.15}
    if(dv==='frilled'){const fn=add(CONE4(),mat(accH,{ds:1,r:.6}),G,.04,.9,.8,0,1.35,-1.9);fn.rotation.x=-Math.PI/2;
     for(let k=0;k<9;k++){const a=(k/8-.5)*2.6,c=add(CONE(),mat(accH,{ds:1}),G,.12,.75,.03,Math.sin(a)*.55,1.75+Math.cos(a)*.42,.82);c.rotation.z=-a;c.rotation.x=-.4}
     for(const sd of[-1,1]){const wk=add(CAP(4),mat(accH),G,.025,.35,.025,sd*.3,1.82,1.8);wk.rotation.z=sd*1.1}}}
   if(dv==='crystal'){const cr=mat(accH,{e:accH,ei:.8,r:.15,m:.3});cr.transparent=true;cr.opacity=.9;for(let k=0;k<9;k++){const c=add(CONE(),cr,G,.09+k%3*.03,.4+(k%3)*.25,.09+k%3*.03,(k%2?.12:-.12),1.75-k*.06,.55-k*.32);c.rotation.x=-.25;c.rotation.z=(k%2?-.3:.3)}
    for(let k=0;k<3;k++)add(CONE(),cr,G,.08,.35,.08,0,1.0,-2.0-k*.2).rotation.x=-Math.PI/2}
   // wings
   const memC=wood?new T.Color(0x5fbf4a):new T.Color(e.col).lerp(new T.Color(dv==='crystal'?0xbff6ff:0xffffff),glow?.2:.45),memM=mat(memC.getHex(),{ds:1,r:.8}),boneM=mat(wood?0x5a3a1c:dk,{r:.6});if(wood){boneM.map=TEX('bark');memM.map=TEX('leaf')}memM.transparent=true;memM.opacity=dv==='crystal'?.75:.92;
   const wsz=dv==='wyvern'?1.7:snake?1.05:dv==='armored'?1.1:1.25,wy=snake?1.3:1.55,wz=snake?.2:.1;
   U.wings=[];for(const sd of[-1,1]){const w=pivot(sd*.45,wy,wz);const wg=new T.Group();wg.scale.set(sd*wsz,wsz,wsz);w.add(wg);add(WINGC(),memM,wg,1,1,1,0,0,0);
    for(const [tx,ty] of[[2.1,.85],[1.85,-.15],[1.35,-.55],[.75,-.62]]){const L=Math.hypot(tx,ty),b=add(CAP(4),boneM,wg,.045,L/4.5,.045,tx/2,ty/2,-.08*(tx/2)**2);b.rotation.z=Math.atan2(ty,tx)-Math.PI/2}
    add(CONE(),boneM,wg,.07,.25,.07,2.15,.95,-.35).rotation.z=-.6;
    wg.rotation.x=-.2;U.wings.push([w,sd])}
   U.orb=sph(mat(wood?0x7dff6a:0xff7a1a,{e:wood?0x3fcf5b:0xff7a1a,ei:1.6}),.3,.3,.3,0,1.85,1.95);U.orb.visible=false;headY=2.3;
  }else if(e.kind==='wolf'){
   const fur=mat(e.col,{r:.85});
   for(const [x,z] of[[-.22,.4],[.22,.4],[-.22,-.4],[.22,-.4]]){const lg=pivot(x,.55,z);add(CAP(4),fur,lg,.09,.09,.09,0,-.27,0);U.legs.push([lg,x*z>0?1:-1])}
   const b=add(CAP(2.2),fur,G,.4,.4,.4,0,.78,0);b.rotation.x=Math.PI/2;
   sph(fur,.34,.32,.36,0,1.08,.78);
   const sn=add(CONE(),fur,G,.16,.42,.16,0,1.0,1.15);sn.rotation.x=Math.PI/2;sph(mat(0x111111),.06,.06,.06,0,1.01,1.36);
   for(const sd of[-1,1]){add(CONE(),fur,G,.1,.28,.1,sd*.16,1.42,.72);eye(sd*.14,1.15,1.04,e.tier>=1?0xff2a2a:0xffd23f,G,.06)}
   const tl=add(CONE(),fur,G,.11,.75,.11,0,1.0,-.82);tl.rotation.x=-2.3;
   headY=1.4;U.lunge=1;
  }else if(e.kind==='golem'){
   const rock=mat(e.col,{r:.9}),acc=mat(e.acc,{e:e.acc,ei:.6,r:.3});
   for(const sd of[-1,1]){const lg=pivot(sd*.4,.5,0);add(CAP(1),rock,lg,.26,.26,.26,0,-.25,0);U.legs.push([lg,sd])}
   sph(rock,1,.95,.9,0,1.15,0);
   for(const [x,y,z] of[[-.6,1.6,.3],[.5,1.7,.2],[0,2,0],[-.3,1.9,-.4],[.4,1.5,-.5]]){const c=add(CONE(),acc,G,.16,.6,.16,x,y+.25,z);c.rotation.set(z*.6,0,-x*.6)}
   eye(-.3,1.35,.78,e.acc,G,.12);eye(.3,1.35,.78,e.acc,G,.12);
   add(BOX(),mat(0x111111),G,.5,.08,.05,0,1.0,.85);
   const al=pivot(-.95,1.45,0);add(CAP(2),rock,al,.3,.3,.3,0,-.5,0);al.rotation.z=-.2;
   const ar=pivot(.95,1.45,0);add(CAP(2),rock,ar,.3,.3,.3,0,-.5,0);ar.rotation.z=.2;U.arm=ar;U.armBase=0;
   headY=2.2;
  }else{
   const Gd=e.god,robe=mat(Gd.robe,{r:.75}),skin=mat(0xf1c79b,{r:.7}),gold=mat(0xffd23f,{m:.6,r:.3});
   const GIRLS=['Ice Queen','Athena','Artemis','Siren','Hera'];
   if(Gd.girl||GIRLS.includes(Gd.name))add(ROBE(),robe,G,.62,1.3,.62,0,.65,0);
   else{// boys: short tunic or armor, with legs and boots
    const arm=Gd.gear==='helmet',pants=mat(arm?0x6a6a72:new T.Color(Gd.robe).multiplyScalar(.55).getHex(),{r:.7,m:arm?.4:0}),boot=mat(0x3a2414,{r:.8});
    add(ROBE(),robe,G,.5,.3,.5,0,1.1,0);
    for(const sd of[-1,1]){add(CAP(3),pants,G,.15,.26,.15,sd*.19,.42,0);sph(boot,.17,.12,.22,sd*.19,.08,.05)}
    if(arm){const pl=mat(Gd.acc||0xc0c0c0,{m:.6,r:.3});sph(pl,.48,.36,.4,0,1.36,.04);for(const sd of[-1,1])sph(pl,.2,.14,.2,sd*.44,1.62,0)}}
   const belt=add(TOR(),gold,G,.42,.42,.42,0,.98,0);belt.rotation.x=Math.PI/2;
   sph(Gd.shirt?mat(Gd.shirt,{r:.8}):robe,.46,.34,.36,0,1.38,0);
   sph(skin,.3,.3,.3,0,1.78,0);
   eye(-.11,1.82,.27,0,G,.045);eye(.11,1.82,.27,0,G,.045);
   if(Gd.beard){const bd=add(CONE(),mat(Gd.beard,{r:.9}),G,.22,.45,.22,0,1.56,.12);bd.rotation.x=Math.PI}
   if(Gd.gear==='helmet'){sph(mat(0xb9c2cf,{m:.8,r:.3}),.33,.2,.33,0,1.98,-.05);sph(mat(Gd.plume),.07,.26,.32,0,2.22,-.04)}
   else if(Gd.gear==='short'){sph(mat(0x111111,{r:.9}),.32,.2,.32,0,1.93,-.04)}
   else if(Gd.gear==='hair'){sph(mat(0x8a4a1a,{r:.9}),.33,.24,.33,0,1.9,-.04);const pt=add(CAP(2),mat(0x8a4a1a,{r:.9}),G,.1,.1,.1,0,1.62,-.32);pt.rotation.x=.4}
   else for(let i=0;i<6;i++){const a=i/6*6.283,c=add(CONE(),Gd.name==='Hades'?mat(0x6d2bb3,{e:0x6d2bb3,ei:.5}):gold,G,.06,.22,.06,Math.cos(a)*.24,2.08,Math.sin(a)*.24)}
   const ar=pivot(.48,1.4,0);add(CAP(3),robe,ar,.1,.1,.1,0,-.3,0);ar.rotation.x=-.9;U.arm=ar;U.armBase=-.9;
   const hand=pivot(0,-.62,0,ar);
   if(Gd.wpn==='sword'){hand.rotation.x=Math.PI/2;swordIn(hand)}
   else if(Gd.wpn==='scythe'){hand.rotation.x=.9;add(CYL(),mat(0x2a1a10),hand,.045,2.6,.045,0,.5,0);const bl=add(new T.TorusGeometry(1,.07,8,24,Math.PI*.8),mat(0xffd23f,{m:.8,r:.2,e:0xffb000,ei:.4}),hand,.7,.7,.7,-.4,1.75,0);bl.rotation.z=.3}
   else if(Gd.wpn==='bow'){hand.rotation.x=.2;const b=add(new T.TorusGeometry(1,.05,6,20,Math.PI),mat(0x8a5a2b),hand,.55,.55,.55,0,.1,.15);b.rotation.set(0,Math.PI/2,Math.PI/2)}
   else if(Gd.wpn==='spear'){hand.rotation.x=.9;add(CYL(),mat(0x8a5a2b),hand,.03,2.4,.03,0,.3,0);add(CONE(),mat(0xdfe6ee,{m:.9,r:.2}),hand,.07,.3,.07,0,1.6,0);
    const sh=pivot(-.55,1.25,.2);const d=add(CYL(),gold,sh,.42,.05,.42,0,0,0);d.rotation.x=Math.PI/2;const d2=add(CYL(),mat(0x3f6fd8),sh,.3,.06,.3,0,0,.01);d2.rotation.x=Math.PI/2}
   else if(Gd.wpn==='staff'){hand.rotation.x=.9;add(CYL(),mat(0x3b2a4a),hand,.035,2,.035,0,.2,0);U.staff=sph(mat(Gd.acc,{e:Gd.acc,ei:1.4}),.16,.16,.16,0,1.25,0,hand)}
   else{hand.rotation.x=.9;const bm=mat(0xffe14d,{e:0xffe14d,ei:1.2});for(let i=0;i<3;i++){const b=add(BOX(),bm,hand,.07,.45,.07,(i%2?.08:-.08),.2+i*.35,0);b.rotation.z=i%2?.5:-.5}}
   headY=2.1;
  }
  // ---- extra detail ----
  {const dk=mat(0x1b1b1b),wht=mat(0xf5f0e0,{r:.4}),gl=(c,ei)=>mat(c,{e:c,ei:ei||1.2});
  if(e.kind==='zombie'){
   const skin=mats[0];sph(mat(0x3d2e22,{r:.95}),.47,.18,.47,0,2.08,-.04);for(let i=0;i<5;i++){const h=add(CONE(),mat(0x3d2e22),G,.06,.18,.06,-.2+i*.1,2.2,-.05+(i%2)*.1);h.rotation.z=(i-2)*.25}
   for(const sd of[-1,1])sph(skin,.09,.14,.06,sd*.45,1.78,0);
   for(let i=0;i<3;i++)add(BOX(),dk,G,.02,.12,.02,.12+i*.05,2.0,.38).rotation.z=.9;add(BOX(),dk,G,.18,.02,.02,.17,2.0,.38);
   for(let i=-2;i<=2;i++)add(BOX(),wht,G,.04,.06,.03,i*.055,1.6,.44);
   for(const [x,y,z,s2] of[[-.3,1.15,.4,.12],[.25,.85,.42,.1],[.1,1.25,.45,.08]])sph(mat(0x4a3a2c,{r:.95}),s2,s2,.04,x,y,z);
   add(TOR(),mat(0x5a3a1c),G,.5,.5,.4,0,.62,0).rotation.x=Math.PI/2;add(BOX(),mat(0xc9a227,{m:.6}),G,.1,.08,.03,0,.62,.46);
   sph(mat(0xd8d4c8),.07,.07,.07,-.6,1.0,.45);for(const lg of U.legs)sph(mat(0x2a2018),.13,.08,.2,0,-.66,.06,lg[0]);
   sph(mat(0x9be04a,{e:0x3fa02a,ei:.4}),.07,.05,.07,-.22,1.65,.36);
  }else if(e.kind==='skeleton'){
   const bone=mats[0];sph(mat(0x7a5a3a,{m:.5,r:.5}),.44,.22,.44,0,2.0,-.02);add(BOX(),mat(0x7a5a3a,{m:.5}),G,.05,.3,.05,0,2.05,.4);
   for(let i=-3;i<=3;i++)add(BOX(),wht,G,.04,.07,.03,i*.05,1.52,.32);
   for(const [y,r2] of[[.88,.22],[1.45,.27]]){const t=add(TOR(),bone,G,r2,r2,r2*1.1,0,y,0);t.rotation.x=Math.PI/2}
   for(const sd of[-1,1]){sph(bone,.08,.08,.08,sd*.38,1.36,0);sph(bone,.06,.06,.06,sd*.15,.4,.05)}
   const q=pivot(-.15,1.2,-.3);add(CYL(),mat(0x6b4423),q,.1,.6,.1,0,0,0).rotation.z=.4;for(let i=0;i<3;i++){const a=add(CYL(),mat(0xd9c9a3),q,.015,.5,.015,-.12+i*.05,.32,0);a.rotation.z=.4;sph(mat(0xd6283a),.04,.08,.02,-.22+i*.05,.55,0,q)}
   add(BOX(),mat(0x5a3a1c,{r:.9}),G,.4,.25,.32,0,.72,0);
  }else if(e.kind==='witch'){
   const robe=mats[0],skin=mats[1];
   for(let i=0;i<7;i++){const a=(i/6-.5)*2.6;const h=add(CAP(4),mat(0x3a1a5a,{r:.9}),G,.05,.05,.05,Math.sin(a)*.34,1.55,-Math.cos(a)*.2);h.rotation.z=Math.sin(a)*.3}
   add(CYL(),mat(0x9b2fe0),G,.36,.08,.36,0,2.05,-.02);add(BOX(),mat(0xffd23f,{m:.6}),G,.12,.1,.04,0,2.05,.34);
   add(CONE(),skin,G,.08,.2,.08,0,1.42,.22).rotation.x=Math.PI*.85;sph(mat(0x5a9a3a),.03,.03,.03,.06,1.66,.48);
   for(const sd of[-1,1])sph(skin,.09,.09,.09,sd*.52,.95,.25);
   const col=add(CONE(),mat(0x1b1030,{ds:1}),G,.5,.35,.5,0,1.32,0);col.rotation.x=Math.PI;
   for(let i=0;i<8;i++){const a=i*.8;sph(gl(0xffd23f,.8),.04,.04,.02,Math.cos(a)*.55,.4+i*.09,Math.sin(a)*.55+.05)}
   add(TOR(),mat(0xffd23f,{m:.5}),G,.72,.72,.72,0,.22,0).rotation.x=Math.PI/2;
   for(const z of[-.5,-.8])add(TOR(),mat(0xc9a227),G,.07,.07,.07,0,.15,z);
   const cat=pivot(0,.32,-.7);sph(mat(0x111111),.14,.12,.18,0,0,0,cat);sph(mat(0x111111),.1,.1,.1,0,.1,.12,cat);for(const sd of[-1,1]){add(CONE(),mat(0x111111),cat,.04,.1,.04,sd*.05,.22,.12);sph(gl(0xffd23f),.02,.02,.02,sd*.04,.12,.21,cat)}
  }else if(e.kind==='dragon'){
   const sk=mats[0];if(U.seg){if(U.dv!=='wood')for(const [o] of U.seg)add(CONE(),mat(0xffd23f,{m:.4}),o,.18,.55,.18,0,.95,0).rotation.x=-.3}
   else if(U.dv!=='armored'&&U.dv!=='crystal'){for(let i=0;i<7;i++)add(CONE(),mat(0xffd23f,{m:.4}),G,.09,.3,.09,0,1.75-i*.05,.6-i*.3).rotation.x=-.3}
   if(!U.seg)for(let i=0;i<4;i++){const t=add(TOR(),mat(0xe8945a),G,.42-i*.04,.42-i*.04,.3,0,.85+i*.16,.4);t.rotation.x=Math.PI/2+.2}
   for(const sd of[-1,1]){add(CONE(),wht,G,.04,.12,.04,sd*.12,1.72,1.72).rotation.x=Math.PI;sph(dk,.04,.04,.04,sd*.08,1.95,1.9)}
   for(const lg of U.legs)for(let i=-1;i<=1;i++){const c=add(CONE(),wht,lg[0],.04,.12,.04,i*.08,-.58,.16);c.rotation.x=Math.PI/2}
  }else if(e.kind==='wolf'){
   const fur=mats[0];for(let i=0;i<7;i++)sph(fur,.18,.2,.16,Math.cos(i)*.2,1.15+Math.sin(i*2)*.08,.45+(i%3)*.05);
   for(const sd of[-1,1])add(CONE(),wht,G,.03,.1,.03,sd*.06,.9,1.3).rotation.x=Math.PI;
   sph(mat(0x2a2a2a,{r:.9}),.36,.1,.6,0,1.12,-.05);
   for(const lg of U.legs)sph(mat(0xdddddd),.1,.06,.13,0,-.56,.04,lg[0]);
  }else if(e.kind==='golem'){
   for(let i=0;i<8;i++){const a=i*.8;sph(mat(e.col,{r:.95}),.22,.18,.2,Math.cos(a)*.85,.9+Math.sin(i*1.7)*.4,Math.sin(a)*.75)}
   for(let i=0;i<4;i++)add(BOX(),gl(e.acc,1),G,.03,.4,.03,-.5+i*.3,1.1+(i%2)*.3,.86).rotation.z=(i-1.5)*.4;
  }else{
   const Gd=e.god,robe=mats[0];
   const al=pivot(-.48,1.4,0);add(CAP(3),robe,al,.1,.1,.1,0,-.3,0);al.rotation.x=-.3;sph(mat(0xf1c79b),.08,.08,.08,0,-.62,0,al);
   const cp=add(BOX(),mat(Gd.gear==='helmet'?Gd.plume:Gd.name==='Hades'?0x120818:0x3f6fd8,{ds:1,r:.9}),G,.7,1.1,.03,0,.95,-.38);cp.rotation.x=.15;
   if(Gd.gear!=='helmet'&&Gd.gear!=='short')sph(mat(Gd.beard||0x3a2a1a,{r:.95}),.31,.2,.31,0,1.9,-.05);
   for(const sd of[-1,1])sph(mat(0x8a5a2b),.08,.05,.13,sd*.15,.05,.08);
   add(BOX(),mat(0xffd23f,{m:.6}),G,.04,1.1,.02,0,.7,.55);
  }}
  // ---- big cartoon faces ----
  {const W2=mat(0xffffff,{r:.3}),Bk=mat(0x111111,{r:.3}),Br=mat(0x2a1a10,{r:.9}),Th=mat(0xf5f0e0,{r:.4});
   const face=(y,z,s,o={})=>{
    for(const sd of[-1,1]){sph(o.white||W2,.1*s,.11*s,.06*s,sd*.14*s,y,z);
     sph(o.iris||Bk,.055*s,.06*s,.04*s,sd*.13*s,y-.01*s,z+.045*s);
     if(o.slit)add(BOX(),Bk,G,.015*s,.09*s,.02*s,sd*.13*s,y-.01*s,z+.075*s);
     sph(W2,.018*s,.018*s,.018*s,sd*.11*s,y+.025*s,z+.08*s);
     const b=add(BOX(),o.brow||Br,G,.16*s,.035*s,.04*s,sd*.14*s,y+.12*s,z+.01*s);b.rotation.z=sd*(o.sad?-.35:.35)}
    if(o.mouth!==false){add(BOX(),Bk,G,.24*s,.05*s,.04*s,0,y-.2*s,z-.01*s);for(let i=-1;i<=1;i+=2){const t=add(CONE(),Th,G,.025*s,.07*s,.025*s,i*.07*s,y-.19*s,z+.02*s);t.rotation.x=Math.PI}}};
   if(e.kind==='zombie')face(1.84,.4,1.1,{iris:mat(0x111111),sad:true});
   else if(e.kind==='skeleton')face(1.8,.36,1,{white:mat(0x111111),iris:mat(0xff3b3b,{e:0xff2a2a,ei:1.2}),mouth:false,brow:mat(e.col)});
   else if(e.kind==='witch')face(1.76,.31,.95,{brow:mat(0x3a1a5a)});
   else if(e.kind==='wolf')face(1.16,1.02,.8,{iris:mat(e.tier>=1?0xff2a2a:0xffd23f,{e:e.tier>=1?0xff2a2a:0xffb000,ei:1}),slit:1,mouth:false});
   else if(e.kind==='golem'&&!e.cyclops)face(1.4,.86,1.9,{white:mat(0x111111),iris:mat(e.acc,{e:e.acc,ei:1.4}),brow:mat(e.col,{r:.95})});
   else if(e.kind==='god')face(1.83,.26,.8,{mouth:false});
   else if(e.kind==='dragon'){
    const yc=mat(0xffd23f,{e:0xffb000,ei:.8});
    for(const sd of[-1,1]){sph(W2,.14,.12,.1,sd*.22,2.12,1.42);sph(yc,.09,.1,.06,sd*.22,2.12,1.5);add(BOX(),Bk,G,.025,.13,.03,sd*.22,2.12,1.56);sph(W2,.025,.025,.025,sd*.19,2.16,1.57);
     const b=add(BOX(),mat(0x3a0008),G,.3,.07,.1,sd*.22,2.22,1.5);b.rotation.z=sd*.75;
     sph(mat(0x111111,{e:0xff4a00,ei:.8}),.04,.04,.04,sd*.1,1.95,1.9)}
    add(BOX(),Bk,G,.42,.05,.12,0,1.78,1.68);
    for(let i=0;i<6;i++){const t=add(CONE(),Th,G,.035,.11,.035,-.17+i*.068,1.76,1.74);t.rotation.x=Math.PI}
    for(let i=0;i<4;i++){const t=add(CONE(),Th,G,.03,.09,.03,-.1+i*.068,1.81,1.72)}
   }}
  if(e.horns){const hm=mat(0xf5ecd8,{r:.4});for(const sd of[-1,1]){const h=add(CONE(),hm,G,.09,.5,.09,sd*.42,2.05,.05);h.rotation.z=-sd*1.15}sph(mats[0],.26,.2,.2,0,1.66,.4);add(TOR(),mat(0xffd23f,{m:.6,r:.3}),G,.08,.08,.06,0,1.56,.55)}
  if(e.hydra){for(const sd of[-1,1]){const nk=add(CAP(2.5),mats[0],G,.22,.22,.22,sd*.55,1.6,.7);nk.rotation.x=.8;nk.rotation.z=-sd*.5;sph(mats[0],.36,.32,.44,sd*.85,2.05,1.0);for(const s2 of[-1,1])sph(mat(0x111111,{e:0xffd23f,ei:1}),.06,.06,.06,sd*.85+s2*.15,2.15,1.38);for(let i=0;i<3;i++){const t=add(CONE(),mat(0xf5f0e0),G,.03,.09,.03,sd*.85-.08+i*.08,1.9,1.4);t.rotation.x=Math.PI}}}
  if(e.cyclops){sph(mat(0xffffff,{r:.3}),.38,.38,.2,0,1.45,.8);sph(mat(0x4aa3ff,{e:0x2a6aa0,ei:.6}),.2,.2,.1,0,1.45,.97);sph(mat(0x111111),.1,.1,.06,0,1.45,1.04);sph(mat(0xffffff),.04,.04,.04,-.06,1.52,1.08);const br=add(BOX(),mat(0x5a3a1a),G,.8,.12,.12,0,1.88,.84);add(BOX(),mat(0x111111),G,.55,.09,.05,0,.98,.88);for(let i=-2;i<=2;i++){const t=add(CONE(),mat(0xf5f0e0),G,.045,.14,.045,i*.11,.95,.9);t.rotation.x=Math.PI}const club=add(CAP(3),mat(0x6b4423),U.arm,.16,.16,.16,0,-1.1,.2);club.rotation.x=.4}
  if(e.god&&e.god.name==='Kronos'){const gc=mat(0xffd23f,{e:0xffb000,ei:1.4});for(let i=0;i<7;i++){const b=add(BOX(),gc,G,.025,.3,.02,-.3+i*.1,.5+(i%3)*.25,.58-(i%3)*.06);b.rotation.z=(i%2?.5:-.5)}const h=add(TOR(),gc,G,.5,.5,.5,0,1.4,-.1);h.rotation.x=Math.PI/2}
  if(e.tier>=2&&e.tier<4&&e.kind!=='god'&&e.kind!=='golem'){const sm=mat(e.tier===2?0xff5a1a:0x3c8f3c,{r:.5});for(let i=0;i<5;i++){const c=add(CONE(),sm,G,.1,.4,.1,0,1.0+i*.18,-.45-Math.sin(i/4*3)*.1);c.rotation.x=-.9}}
  if(e.tier===3&&e.kind!=='god'){const gm=mat(0xffd23f,{m:.6,r:.3});for(let i=0;i<6;i++){const a=i/6*6.283;add(CONE(),gm,G,.06,.22,.06,Math.cos(a)*.24,headY+.12,Math.sin(a)*.24)}add(TOR(),gm,G,.26,.26,.26,0,headY,0).rotation.x=Math.PI/2}
  if(e.name&&typeof decorate==='function')decorate(G,e);
  if(e.tier>=3||(e.r||0)>=1.5)gfxBossDetail(G,e,mats,mat,add,headY);
  if(glow)for(const m of mats)if(m.emissive.getHex()===0){m.emissive.setHex(0x0f3a1c);m.userData.e0=m.emissive.clone()}
  return G;
 }

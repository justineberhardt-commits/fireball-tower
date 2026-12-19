 const K=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:o.r??.4,metalness:o.m??.3,emissive:o.e||0,emissiveIntensity:o.ei??1,side:o.ds?T.DoubleSide:T.FrontSide,transparent:o.op!==undefined,opacity:o.op??1});
 function hero(w){
  const kn=new T.Group();kn.position.set(0,TH+6,0);kn.scale.setScalar(25);kn.visible=false;tw.add(kn);
  const kp=(g,m,p,sx,sy,sz,x,y,z)=>{const o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);p.add(o);return o};
  const kpiv=(x,y,z,p)=>{const o=new T.Group();o.position.set(x,y,z);(p||kn).add(o);return o};
  const gold=K(0xffd23f,{m:.7,r:.3}),skin=K(0xf1c79b,{m:0,r:.7}),dark=K(0x111111,{m:0});
  const P=[
   {body:K(0xc4ccd8),trim:K(0x5c6573),cape:0xb3202a,fl:0xff7a1a,cr:0xffd23f},
   {body:K(0x3f6fd8,{m:0,r:.7}),trim:K(0xdfe9f2,{m:0}),cape:0x9fd0ff,fl:0x6ad1ff,cr:0xffffff,robe:1},
   {body:K(0x8b1e1e,{m:.5}),trim:gold,cape:0x2a0a05,fl:0xff5a00,cr:0xffe14d},
   {body:K(0x3f7a3a,{m:0,r:.8}),trim:K(0x6b4423,{m:0,r:.8}),cape:0x2f5e2c,fl:0xff7a1a,cr:0xffd23f},
   {body:K(0x2a2a36,{m:.6}),trim:K(0x50506a,{m:.6}),cape:0x5a2a8a,fl:0x7dff9a,cr:0xeafff0},
   {body:K(0xc8913a,{m:.75,r:.3}),trim:K(0x8a5a2b,{m:0,r:.8}),cape:0xb3202a,fl:0xff7a1a,cr:0xffd23f}
  ][w];
  const B=P.body,Tm=P.trim,red=K(P.cape,{m:0,r:.8,ds:1});
  if(P.robe){kp(ROBE(),B,kn,.5,1.3,.5,0,.65,0);kp(TOR(),Tm,kn,.33,.33,.33,0,1.05,0).rotation.x=Math.PI/2}
  else for(const sd of[-1,1]){const lg=kpiv(sd*.2,.8,0);kp(CAP(2.6),w===3?K(0x6b4423,{m:0}):B,lg,.16,.16,.16,0,-.36,0);kp(SPH(),Tm,lg,.17,.12,.24,0,-.74,.06)}
  kp(SPH(),B,kn,.46,.56,.36,0,1.22,0);
  if(w===0){kp(BOX(),red,kn,.5,.62,.05,0,1.08,.33);kp(SPH(),gold,kn,.1,.1,.03,0,1.2,.36)}
  if(w!==1)kp(TOR(),w===3?Tm:gold,kn,.44,.44,.36,0,.86,0).rotation.x=Math.PI/2;
  const cape=kp(BOX(),red,kn,.78,1.15,.03,0,1.08,-.36);cape.rotation.x=.12;
  if(w!==1&&w!==3)for(const sd of[-1,1])kp(SPH(),B,kn,.22,.18,.22,sd*.48,1.6,0);
  // heads
  if(w===0){kp(SPH(),B,kn,.32,.34,.32,0,1.98,0);kp(BOX(),dark,kn,.34,.05,.05,0,2.0,.29);kp(BOX(),Tm,kn,.04,.3,.04,0,1.98,.31);kp(SPH(),red,kn,.06,.26,.32,0,2.33,-.06)}
  else if(w===1){kp(SPH(),skin,kn,.28,.28,.28,0,1.95,0);const bd=kp(CONE(),K(0xffffff,{m:0,r:.9}),kn,.24,.6,.22,0,1.62,.14);bd.rotation.x=Math.PI;
   kp(CYL(),B,kn,.42,.04,.42,0,2.12,0);const hat=kp(CONE(),B,kn,.28,.85,.28,0,2.55,-.06);hat.rotation.x=-.22;kp(SPH(),K(0xffffff,{e:0xbfe6ff,ei:1.2,m:0}),kn,.07,.07,.07,0,2.98,-.16);
   for(const sd of[-1,1])kp(SPH(),dark,kn,.04,.04,.04,sd*.1,1.98,.25)}
  else if(w===2){kp(SPH(),skin,kn,.3,.3,.3,0,1.96,0);for(const sd of[-1,1])kp(SPH(),K(0x111111,{e:0xff7a1a,ei:.6,m:0}),kn,.045,.045,.045,sd*.11,1.98,.27);
   const hm=K(0xff6a00,{e:0xff5a00,ei:1.3,m:0});for(let i=0;i<7;i++){const a=(i/6-.5)*2.4,c=kp(CONE(),i%2?hm:K(0xffd23f,{e:0xffb000,ei:1.3,m:0}),kn,.1,.42+(i%3)*.1,.1,Math.sin(a)*.2,2.25,-Math.cos(a)*.08-.05);c.rotation.z=-a*.45;c.rotation.x=-.3}}
  else if(w===3){kp(SPH(),skin,kn,.28,.28,.28,0,1.95,0);for(const sd of[-1,1])kp(SPH(),dark,kn,.04,.04,.04,sd*.1,1.98,.25);
   const hood=kp(SPH(),B,kn,.34,.34,.34,0,2.0,-.06);hood.scale.z=.3;hood.position.z=-.12;kp(SPH(),B,kn,.33,.3,.2,0,2.02,-.12);const pt=kp(CONE(),B,kn,.14,.4,.14,0,2.1,-.38);pt.rotation.x=-2.2;
   for(const sd of[-1,1])kp(SPH(),B,kn,.2,.16,.2,sd*.45,1.58,0);kp(SPH(),K(0x6fcf5b,{m:0}),kn,.06,.06,.06,-.2,1.4,.33)}
  else if(w===4){kp(SPH(),B,kn,.32,.36,.32,0,1.98,0);kp(BOX(),K(0x0a0a0a,{e:0x7dff9a,ei:1.5,m:0}),kn,.3,.06,.05,0,2.0,.29);for(const sd of[-1,1]){const h=kp(CONE(),Tm,kn,.06,.32,.06,sd*.26,2.25,0);h.rotation.z=-sd*.5}}
  else{kp(SPH(),B,kn,.32,.34,.32,0,1.98,0);kp(BOX(),dark,kn,.06,.3,.05,-.07,1.95,.29);kp(BOX(),dark,kn,.06,.3,.05,.07,1.95,.29);kp(SPH(),K(0xb3202a,{m:0,r:.9}),kn,.05,.24,.42,0,2.3,-.02)}
  // left arm
  const la=kpiv(-.5,1.55,0);kp(CAP(3),w===1?B:w===3?B:B,la,.11,.11,.11,0,-.3,0);la.rotation.x=-.5;
  const lh=kpiv(0,-.6,.18,la);
  if(w===0||w===5||w===4){const sh=kp(CYL(),w===5?K(0xc8913a,{m:.8,r:.3}):w===4?K(0x3a2a4a,{m:.4}):K(0x2b4fa8,{m:.2,r:.5}),lh,.38,.05,.38,0,0,0);sh.rotation.x=Math.PI/2+.5;const rim=kp(TOR(),gold,lh,.38,.38,.38,0,0,.02);rim.rotation.x=.5;if(w===4)kp(SPH(),K(0x7dff9a,{e:0x7dff9a,ei:1.2}),lh,.08,.08,.08,0,.05,.1)}
  else if(w===1)kp(SPH(),K(0xcfeaff,{e:0x6ad1ff,ei:1.2,op:.8}),lh,.13,.13,.13,0,0,0);
  else if(w===2)kp(SPH(),K(0xff7a1a,{e:0xff5a00,ei:1.6}),lh,.16,.16,.16,0,0,0);
  // right arm + weapon
  const ra=kpiv(.52,1.55,0);kp(CAP(3),B,ra,.11,.11,.11,0,-.3,0);
  const sw=kpiv(0,-.62,0,ra);sw.rotation.x=Math.PI/2;let tipY=1.3;
  if(w===0||w===4){kp(BOX(),K(w===4?0x9aa0b4:0xe8eef5,{m:.9,r:.15}),sw,.09,1.1,.03,0,.65,0);kp(BOX(),gold,sw,.4,.07,.1,0,.08,0);kp(CYL(),K(0x5a3a1c,{m:0,r:.8}),sw,.04,.24,.04,0,-.07,0)}
  else if(w===1){kp(CYL(),K(0x8a5a2b,{m:0,r:.8}),sw,.04,1.8,.04,0,.5,0);for(let i=0;i<3;i++){const c=kp(CONE(),K(0xcfeaff,{e:0x2a6aa0,ei:.6,op:.85,r:.1}),sw,.08,.35,.08,(i-1)*.08,1.45,0);c.rotation.z=(1-i)*.4}tipY=1.75}
  else if(w===2){kp(BOX(),K(0xff8a2a,{e:0xff5a00,ei:1.2,m:.2}),sw,.12,1.1,.04,0,.65,0);kp(BOX(),gold,sw,.4,.08,.1,0,.08,0)}
  else if(w===3){kp(CYL(),K(0x6b4423,{m:0,r:.85}),sw,.045,1.6,.045,0,.4,0);for(let i=0;i<4;i++)kp(SPH(),K(0x56a84a,{m:0}),sw,.09,.06,.12,Math.cos(i*1.6)*.12,1.1+i*.05,Math.sin(i*1.6)*.12);for(let i=0;i<5;i++){const a=i/5*6.283;kp(SPH(),K(0xff6fb5,{m:0}),sw,.08,.04,.08,Math.cos(a)*.1,1.25,Math.sin(a)*.1)}tipY=1.38}
  else{kp(CYL(),K(0x6b4423,{m:0,r:.8}),sw,.035,2.2,.035,0,.5,0);kp(CONE(),K(0xc8913a,{m:.8,r:.3}),sw,.07,.3,.07,0,1.7,0);tipY=1.9}
  const flame=kp(SPH(),new T.MeshStandardMaterial({color:P.fl,emissive:P.fl,emissiveIntensity:1.5}),sw,.26,.26,.26,0,tipY,0);
  const core=kp(SPH(),new T.MeshStandardMaterial({color:P.cr,emissive:P.cr,emissiveIntensity:1.7}),sw,.14,.14,.14,0,tipY,.08);
  gfxHeroDetail(w,kn,kp,kpiv,P,la,ra,sw,tipY,B,Tm,gold,skin,K);
  kn.userData={ra,la,cape,flame,core};return kn;
 }

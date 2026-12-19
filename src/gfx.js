// ================= GRAPHICS (Low / Medium / High) =================
// Saved under its own key 'fbt-gfx' (shared by games 4-8). Does not touch the game save.
const GFXK='fbt-gfx',GFXN={low:'Low',medium:'Medium',high:'High'};
var gfxL='medium';try{const s=localStorage.getItem(GFXK);if(GFXN[s])gfxL=s}catch(e){}
const gfxU={uStr:{value:0},uMac:{value:0},tG:{value:null},tS:{value:null},tR:{value:null},tN:{value:null}};
let gfxTex=null,gfxWN=null,gfxLastW=null,gfxLastDun=null,gfxSwayT=0,gfxSwayOn=false;
const gfxCfg=()=>({low:{pr:1,sh:2048,bloom:0,tex:0,mac:0,wat:0,fog:1,sway:0,tint:0},
 medium:{pr:1.5,sh:2048,bloom:.45,tex:.75,mac:0,wat:1,fog:.9,sway:1,tint:1},
 high:{pr:2,sh:4096,bloom:.6,tex:1,mac:1,wat:2,fog:.75,sway:1,tint:1}})[gfxL];

// ---- seamless canvas textures ----
function gfxNoise(n,seed){const r=mulberry(seed),v=new Float32Array(n*n);for(let i=0;i<v.length;i++)v[i]=r();return v}
function gfxFbm(sz,oct,seed,base){ // tileable fractal noise, returns Float32Array 0..1
 const out=new Float32Array(sz*sz);let amp=1,tot=0;
 for(let o=0;o<oct;o++){const n=base<<o,lat=gfxNoise(n,seed+o*31),a=amp;tot+=a;
  for(let y=0;y<sz;y++){const fy=y/sz*n,y0=Math.floor(fy),ty=fy-y0,sy=ty*ty*(3-2*ty);
   for(let x=0;x<sz;x++){const fx=x/sz*n,x0=Math.floor(fx),tx=fx-x0,sx=tx*tx*(3-2*tx);
    const x1=(x0+1)%n,y1=(y0+1)%n,xa=x0%n,ya=y0%n;
    const a0=lat[ya*n+xa],a1=lat[ya*n+x1],b0=lat[y1*n+xa],b1=lat[y1*n+x1];
    out[y*sz+x]+=a*((a0+(a1-a0)*sx)*(1-sy)+(b0+(b1-b0)*sx)*sy)}}
  amp*=.5}
 for(let i=0;i<out.length;i++)out[i]/=tot;return out}
function gfxCanvasTex(sz,fn){const c=document.createElement('canvas');c.width=c.height=sz;const g=c.getContext('2d'),im=g.createImageData(sz,sz);
 for(let i=0;i<sz*sz;i++){const v=Math.max(0,Math.min(1,fn(i,i%sz,(i/sz)|0)));im.data[i*4]=im.data[i*4+1]=im.data[i*4+2]=v*255;im.data[i*4+3]=255}
 g.putImageData(im,0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t}
function gfxMakeTex(){
 if(gfxTex)return gfxTex;const S=256;
 const f1=gfxFbm(S,5,11,4),f2=gfxFbm(S,4,57,8),f3=gfxFbm(S,5,93,3),f4=gfxFbm(S,3,7,16);
 const rr=mulberry(5),blade=new Float32Array(S*S);
 for(let k=0;k<2600;k++){const x=rr()*S,y=rr()*S,l=3+rr()*6,d=(rr()-.5)*.5,a=.12+rr()*.18;for(let j=0;j<l;j++){const px=((x+d*j)%S+S)%S|0,py=((y-j)%S+S)%S|0;blade[py*S+px]+=a*(1-j/l)}}
 // grass: blotchy with fine blades (mean ~.5 so the shader can double it)
 const tG=gfxCanvasTex(S,(i)=>.28+f1[i]*.42+f4[i]*.14+Math.min(.22,blade[i])-.04);
 // sand: soft ripples + grain
 const tS=gfxCanvasTex(S,(i,x,y)=>.45+Math.sin((x/S+f2[i]*.6)*Math.PI*10)*.07+(f4[i]-.5)*.22+(f2[i]-.5)*.18);
 // rock: ridged cracks
 const tR=gfxCanvasTex(S,(i)=>{const rd=1-Math.abs(f3[i]-.5)*2;return .3+f3[i]*.28+Math.pow(rd,5)*-.22+(f4[i]-.5)*.2+.2});
 // snow: gentle, bright
 const tN=gfxCanvasTex(S,(i)=>.5+(f1[i]-.5)*.24+(f4[i]-.5)*.1);
 gfxTex={tG,tS,tR,tN};
 gfxU.tG.value=tG;gfxU.tS.value=tS;gfxU.tR.value=tR;gfxU.tN.value=tN;return gfxTex}
function gfxMakeWaterN(){
 if(gfxWN)return gfxWN;const S=256,h=gfxFbm(S,5,203,3),h2=gfxFbm(S,4,311,6),c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d'),im=g.createImageData(S,S);
 const H=(x,y)=>{const i=((y+S)%S)*S+((x+S)%S);return h[i]*.6+h2[i]*.4};
 for(let y=0;y<S;y++)for(let x=0;x<S;x++){const dx=(H(x+1,y)-H(x-1,y))*7,dy=(H(x,y+1)-H(x,y-1))*7,l=Math.hypot(dx,dy,1),i=(y*S+x)*4;
  im.data[i]=(-dx/l*.5+.5)*255;im.data[i+1]=(-dy/l*.5+.5)*255;im.data[i+2]=(1/l*.5+.5)*255;im.data[i+3]=255}
 g.putImageData(im,0,0);gfxWN=new T.CanvasTexture(c);gfxWN.wrapS=gfxWN.wrapT=T.RepeatWrapping;gfxWN.anisotropy=4;return gfxWN}

// ---- terrain: blend grass / sand / rock / snow by what the ground colour and slope look like ----
function gfxTerr(mesh){
 const g=mesh.geometry,pos=g.attributes.position,col=g.attributes.color,nor=g.attributes.normal,n=pos.count,w=new Float32Array(n*4);
 const sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
 for(let i=0;i<n;i++){const r=col.getX(i),gg=col.getY(i),b=col.getZ(i),mx=Math.max(r,gg,b),mn=Math.min(r,gg,b),lum=.3*r+.59*gg+.11*b,sat=mx-mn,ny=nor.getY(i);
  const snow=sm(.55,.8,lum)*(1-sm(.12,.3,sat));
  const rock=Math.max(sm(.2,.5,1-ny)*.95,sm(.0,.1,.14-sat)*sm(.55,.2,lum)*.8);
  const grass=sm(-.02,.07,gg-r)*sm(-.05,.05,gg-b);
  const sand=(1-grass)*sm(.05,.2,r-b)*sm(.4,.55,lum);
  let a=grass*(1-snow),s=sand*(1-snow),k=rock*(1-snow),sn=snow;
  const rest=Math.max(0,1-a-s-k-sn);a+=rest;const t=a+s+k+sn||1;
  w[i*4]=a/t;w[i*4+1]=s/t;w[i*4+2]=k/t;w[i*4+3]=sn/t}
 g.setAttribute('aTex',new T.BufferAttribute(w,4));gfxMakeTex();
 const m=mesh.material;
 m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,gfxU);
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aTex;varying vec4 vTx;varying vec2 vWP;')
   .replace('#include <begin_vertex>','#include <begin_vertex>\nvTx=aTex;vWP=position.xz;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vTx;varying vec2 vWP;uniform float uStr;uniform float uMac;uniform sampler2D tG;uniform sampler2D tS;uniform sampler2D tR;uniform sampler2D tN;')
   .replace('#include <color_fragment>',`#include <color_fragment>
 if(uStr>0.001){vec2 p=vWP/150.;vec2 q=vWP/37.;
  float g1=texture2D(tG,p).r*2.,g2=texture2D(tG,q).r*2.;float s1=texture2D(tS,p).r*2.,s2=texture2D(tS,q).r*2.;
  float r1=texture2D(tR,p*.8).r*2.,r2=texture2D(tR,q*.8).r*2.;float n1=texture2D(tN,p).r*2.,n2=texture2D(tN,q).r*2.;
  float mac=mix(1.,texture2D(tG,vWP/1900.).r*2.*.7+.3,uMac);
  float d=vTx.x*mix(g1,g1*g2,.6)+vTx.y*mix(s1,s1*s2,.5)+vTx.z*mix(r1,r1*r2,.7)+vTx.w*mix(n1,n1*n2,.5);
  diffuseColor.rgb*=mix(1.,d*mac,uStr);}`)}}

// ---- water ----
function gfxWater(wm){wm.userData.m0=wm.material;wm.userData.m1=null;(RT.waterMs=RT.waterMs||[]).push(wm);gfxWaterApply()}
function gfxWaterApply(){const c=gfxCfg();for(const wm of RT.waterMs||[]){
  if(c.wat&&!wm.userData.m1){const o=wm.userData.m0,nm=gfxMakeWaterN().clone();nm.needsUpdate=true;nm.repeat.set(70,70);
   const m=new T.MeshStandardMaterial({color:o.color,roughness:.06,metalness:.25,emissive:o.emissive,emissiveIntensity:o.emissiveIntensity,transparent:true,opacity:Math.min(.86,o.opacity+.08),normalMap:nm,normalScale:new T.Vector2(.7,.7)});
   wm.userData.m1=m}
  wm.material=c.wat?wm.userData.m1:wm.userData.m0}}

// ---- trees sway ----
function gfxSway(g){(RT.swayG=RT.swayG||[]).push(g)}

// ---- post-processing: our own small bloom (the three.js example passes are not on the CDN for r149) ----
const GFX_VS='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const GFX_BRIGHT=`uniform sampler2D t;uniform float th;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(th,th+.03,l),1.);}`;
const GFX_BLUR=`uniform sampler2D t;uniform vec2 d;varying vec2 vUv;void main(){vec3 s=texture2D(t,vUv).rgb*.2270270;
 s+=(texture2D(t,vUv+d*1.3846154).rgb+texture2D(t,vUv-d*1.3846154).rgb)*.3162162;s+=(texture2D(t,vUv+d*3.2307692).rgb+texture2D(t,vUv-d*3.2307692).rgb)*.0702703;gl_FragColor=vec4(s,1.);}`;
const GFX_FIN=`uniform sampler2D t;uniform sampler2D b1;uniform sampler2D b2;uniform sampler2D b3;uniform sampler2D b4;uniform float k;uniform float ex;varying vec2 vUv;
 void main(){vec3 c=texture2D(t,vUv).rgb+k*(texture2D(b1,vUv).rgb*.4+texture2D(b2,vUv).rgb*.3+texture2D(b3,vUv).rgb*.2+texture2D(b4,vUv).rgb*.1)*2.2;
  gl_FragColor=vec4(clamp(c,0.,1.),1.);}`; // (three r149 already tone-maps while drawing into the target)
let gfxP=null; // renders the scene (already tone-mapped by three) into a target, blurs the bright parts, adds them back

function gfxMkRT(w,h,ms){return new T.WebGLRenderTarget(Math.max(2,w|0),Math.max(2,h|0),{type:T.HalfFloatType,samples:ms||0,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:!!ms})}
function gfxPostInit(){
 const v=ren.getDrawingBufferSize(new T.Vector2()),W=v.x,H=v.y;
 if(gfxP&&gfxP.W===W&&gfxP.H===H)return true;
 if(gfxP){gfxP.rts.forEach(r=>r.dispose())}
 try{const mk=(u,f)=>new T.ShaderMaterial({uniforms:u,vertexShader:GFX_VS,fragmentShader:f,depthTest:false,depthWrite:false});
  const P_={W,H,scene:gfxMkRT(W,H,4),lv:[],rts:[],fs:new T.Scene(),fc:new T.OrthographicCamera(-1,1,1,-1,0,1)};
  P_.fq=new T.Mesh(new T.PlaneGeometry(2,2),null);P_.fq.frustumCulled=false;P_.fs.add(P_.fq);P_.rts.push(P_.scene);
  for(let i=1;i<=4;i++){const w=W>>(i+0),h=H>>(i+0),a=gfxMkRT(w,h),b=gfxMkRT(w,h);P_.lv.push({a,b,w,h});P_.rts.push(a,b)}
  P_.mBright=mk({t:{value:null},th:{value:.7}},GFX_BRIGHT);P_.mBlur=mk({t:{value:null},d:{value:new T.Vector2()}},GFX_BLUR);
  P_.mFin=mk({t:{value:null},b1:{value:null},b2:{value:null},b3:{value:null},b4:{value:null},k:{value:.5},ex:{value:1.25}},GFX_FIN);
  gfxP=P_;return true}catch(e){gfxP=null;return false}}
function gfxPass(m,rt){gfxP.fq.material=m;ren.setRenderTarget(rt);ren.render(gfxP.fs,gfxP.fc)}
function gfxPost(k,th){
 const P_=gfxP;ren.setRenderTarget(P_.scene);ren.clear();ren.render(scene,cam);
 P_.mBright.uniforms.t.value=P_.scene.texture;P_.mBright.uniforms.th.value=th;
 let src=null;
 for(let i=0;i<4;i++){const L=P_.lv[i];
  if(i===0){gfxPass(P_.mBright,L.a)}else{P_.mBlur.uniforms.t.value=P_.lv[i-1].a.texture;P_.mBlur.uniforms.d.value.set(0,0);gfxPass(P_.mBlur,L.a)}
  P_.mBlur.uniforms.t.value=L.a.texture;P_.mBlur.uniforms.d.value.set(1/L.w,0);gfxPass(P_.mBlur,L.b);
  P_.mBlur.uniforms.t.value=L.b.texture;P_.mBlur.uniforms.d.value.set(0,1/L.h);gfxPass(P_.mBlur,L.a)}
 const u=P_.mFin.uniforms;u.t.value=P_.scene.texture;u.b1.value=P_.lv[0].a.texture;u.b2.value=P_.lv[1].a.texture;u.b3.value=P_.lv[2].a.texture;u.b4.value=P_.lv[3].a.texture;u.k.value=k;u.ex.value=ren.toneMappingExposure;
 gfxPass(P_.mFin,null)}

// ---- apply settings ----
function gfxApply(){
 const c=gfxCfg();
 ren.setPixelRatio(Math.min(c.pr,window.devicePixelRatio||1));resize();
 if(sun.shadow.mapSize.x!==c.sh){sun.shadow.mapSize.set(c.sh,c.sh);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
 sun.shadow.normalBias=c.tint?.5:0;
 gfxU.uStr.value=c.tex;gfxU.uMac.value=c.mac;
 if(c.tex)gfxMakeTex();
 gfxWaterApply();gfxDetailApply();gfxLastW=null;
 if(c.bloom)gfxPostInit();
 const b=$('gfxb');if(b)b.textContent='Graphics: '+GFXN[gfxL]}
function gfxSet(l){gfxL=l;try{localStorage.setItem(GFXK,l)}catch(e){}gfxApply()}
function gfxCycle(){gfxSet(gfxL==='low'?'medium':gfxL==='medium'?'high':'low')}
addEventListener('resize',()=>{if(gfxCfg().bloom)gfxPostInit()});

// ---- per-world look: light colour + haze ----
function gfxWorldLook(){
 const W=RT.W||WORLDS[P.world],c=gfxCfg();
 if(RT.dun){sun.color.setHex(0xfff1dc);return}
 let col=0xfff1dc;
 if(c.tint){
  if(W.sunI===.55||W.deco==='lava')col=0xff7a48;      // Underworld / lava: warm red
  else if(W.deco==='sky')col=0xfffbe8;                  // Skylands: bright and clean
  else if(W.deco==='dead')col=0xb8a8e8;
  else if(W.deco==='ice')col=0xe4f0ff;
  else if(W.deco==='tomb')col=0xffe0a8;
  else if(W.deco==='reef'||W.deco==='beach')col=0xfff6e0}
 sun.color.setHex(col)}

// ---- render hook (replaces ren.render in the main loop) ----
function gfxRender(dt){
 const c=gfxCfg();
 if(gfxLastW!==RT.W||gfxLastDun!==RT.dun){gfxLastW=RT.W;gfxLastDun=RT.dun;gfxWorldLook()}
 if(scene.fog){const f=scene.fog;if(f._n===undefined){f._n=f.near;f._f=f.far}if(!RT.dun){f.near=f._n*c.fog;f.far=f._f*(c.fog<1?.93:1)}}
 // water motion
 if(c.wat)for(const wm of RT.waterMs||[]){const m=wm.userData.m1;if(m){const nm=m.normalMap;nm.offset.x=(RT.t*.006)%1;nm.offset.y=(RT.t*.0042)%1;m.normalScale.setScalar(c.wat===2?.9+Math.sin(RT.t*.8)*.15:.6)}}
 // tree sway (only near the hero)
 if(c.sway&&RT.player){gfxSwayOn=true;const px=RT.player.x,pz=RT.player.z,t=RT.t;for(const g of RT.swayG||[]){const dx=g.position.x-px,dz=g.position.z-pz;if(dx*dx+dz*dz>2200*2200)continue;const s=Math.sin(t*1.4+g.position.x*.013+g.position.z*.009);g.rotation.z=s*.028;g.rotation.x=Math.sin(t*1.1+g.position.z*.011)*.02}}
 else if(gfxSwayOn){gfxSwayOn=false;for(const g of RT.swayG||[]){g.rotation.z=0;g.rotation.x=0}}
 if(c.bloom&&gfxPostInit())gfxPost(c.bloom*(((RT.W||{}).deco==='sky')?.2:1),gfxL==='high'?.965:.975);else ren.render(scene,cam)}

// ---- buttons ----
(()=>{const b=$('gfxb');if(b)b.onclick=gfxCycle;
 addEventListener('keydown',e=>{if(e.key!=='g'&&e.key!=='G')return;if(e.ctrlKey||e.metaKey||e.altKey)return;if(RT.menu||!$('title').hidden)return;gfxCycle();if(typeof toastHint==='function')toastHint('Graphics: '+GFXN[gfxL])})})();
gfxApply();

// ---- extra model detail (High only): flagged groups are shown or hidden when the setting changes ----
function gfxDetG(p){const g=new T.Group();g.userData.gfxD=true;g.visible=(gfxL==='high');p.add(g);return g}
function gfxDetailApply(){const hi=gfxL==='high';scene.traverse(o=>{if(o.userData&&o.userData.gfxD)o.visible=hi})}
function gfxHeroDetail(w,kn,kp,kpiv,P,la,ra,sw,tipY,B,Tm,gold,skin,K){
 const d=gfxDetG(kn),hand=w===1||w===2||w===3?skin:K(0x2a2a30,{m:.3,r:.6});
 // hands on the end of each arm
 kp(SPH(),hand,gfxDetG(la),.12,.12,.12,0,-.62,0);kp(SPH(),hand,gfxDetG(ra),.12,.12,.12,0,-.62,0);
 // chest gem and belt buckle
 kp(SPH(),new T.MeshStandardMaterial({color:P.fl,emissive:P.fl,emissiveIntensity:1.6}),d,.07,.07,.04,0,1.38,.34);
 if(w!==1){kp(BOX(),gold,d,.14,.1,.04,0,.86,.37)}
 // shoulder pauldron rims and spikes
 if(w===0||w===2||w===4||w===5)for(const sd of[-1,1]){const r=kp(TOR(),Tm,d,.2,.2,.14,sd*.48,1.6,0);r.rotation.y=Math.PI/2;const sp=kp(CONE(),Tm,d,.05,.2,.05,sd*.58,1.82,0);sp.rotation.z=-sd*.5}
 // cape edge trim
 kp(BOX(),gold,d,.78,.045,.04,0,.52,-.375);for(const sd of[-1,1])kp(BOX(),gold,d,.04,1.1,.04,sd*.39,1.08,-.375);
 // belt tassels / knee guards
 if(w!==1)for(const sd of[-1,1]){kp(SPH(),Tm,d,.12,.1,.14,sd*.2,.52,.1)}
 // head extras
 if(w===0){const r=kp(TOR(),gold,d,.3,.3,.2,0,2.04,0);r.rotation.x=Math.PI/2;for(let i=0;i<4;i++)kp(BOX(),P.cape?new T.MeshStandardMaterial({color:P.cape,roughness:.8}):Tm,d,.05,.12,.05,0,2.3+i*.02,-.1-i*.06)}
 if(w===1){const r=kp(TOR(),gold,d,.3,.3,.3,0,2.16,0);r.rotation.x=Math.PI/2;for(let i=0;i<4;i++)kp(SPH(),new T.MeshStandardMaterial({color:0xffffff,emissive:0xbfe6ff,emissiveIntensity:1.2}),d,.035,.035,.035,Math.sin(i*1.6)*.24,2.5+i*.1,Math.cos(i*1.6)*.1-.05)}
 if(w===3)for(let i=0;i<5;i++){const l=kp(SPH(),new T.MeshStandardMaterial({color:0x6fcf5b,roughness:.8}),d,.07,.03,.1,Math.sin(i*1.3)*.26,2.12,Math.cos(i*1.3)*.2-.05);l.rotation.z=(i-2)*.4}
 if(w===4||w===5)for(const sd of[-1,1])kp(SPH(),new T.MeshStandardMaterial({color:P.fl,emissive:P.fl,emissiveIntensity:1.8}),d,.035,.035,.035,sd*.1,1.99,.3);
 // weapon: pommel gem and a soft glow around the flame
 const gs=gfxDetG(sw);kp(SPH(),new T.MeshStandardMaterial({color:P.fl,emissive:P.fl,emissiveIntensity:1.6}),gs,.05,.05,.05,0,-.17,0);
 kp(SPH(),new T.MeshBasicMaterial({color:P.fl,transparent:true,opacity:.16,blending:T.AdditiveBlending,depthWrite:false}),gs,.4,.4,.4,0,tipY,0)}
function gfxBossDetail(G,e,mats,mat,add,headY){
 const d=gfxDetG(G),dark=mats[0]?mats[0].color.clone().multiplyScalar(.55):new T.Color(0x333333),rm=new T.MeshStandardMaterial({color:dark,roughness:.55,metalness:.2});
 // spine ridge down the back
 for(let i=0;i<8;i++){const c=add(CONE(),rm,d,.09-i*.005,.34-i*.015,.09,0,headY-.1-i*(headY-.5)/8,-.42-Math.sin(i/7*2)*.12);c.rotation.x=-.9}
 // shoulder spikes
 for(const sd of[-1,1])for(let i=0;i<2;i++){const c=add(CONE(),rm,d,.07,.3-i*.08,.07,sd*(.5+i*.08),headY-.38+i*.12,0);c.rotation.z=-sd*(.7+i*.2)}
 // glowing ground ring and orbiting embers
 const col=e.tier>=4?0x7dff9a:e.tier>=3?0xffd23f:0xff7a1a;
 const ring=add(TOR(),new T.MeshBasicMaterial({color:col,transparent:true,opacity:.35,blending:T.AdditiveBlending,depthWrite:false}),d,1.05,1.05,.5,0,.06,0);ring.rotation.x=Math.PI/2;
 const orb=new T.Group();d.add(orb);const em=new T.MeshBasicMaterial({color:col,transparent:true,opacity:.9,blending:T.AdditiveBlending,depthWrite:false});
 for(let i=0;i<6;i++){const a=i/6*6.283;add(SPH(),em,orb,.05,.05,.05,Math.cos(a)*1.15,.8+(i%3)*.35,Math.sin(a)*1.15)}
 ring.onBeforeRender=()=>{orb.rotation.y=(RT.t||0)*.9}}

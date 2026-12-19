 const tw=new T.Group();scene.add(tw);
 function texT(base,draw){const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,256,128);draw(x);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(3,3);return t}
 const bricks=(pal,h)=>x=>{h=h||16;for(let r=0;r<128/h;r++)for(let c=0;c<9;c++){const X=c*32-(r%2?16:0),Y=r*h;x.fillStyle=pal[(r*7+c*3)%pal.length];x.fillRect(X+1,Y+1,30,h-2)}};
 const TW=[
  {map:texT('#b08a5e',bricks(['#c9a070','#d9b07a','#b8905e','#e3bd86'])),trim:0x8a6a44,top:0x5a4028,door:0x5a3a1c,win:0xffb84d},
  {map:texT('#bfe6ff',x=>{for(let i=0;i<40;i++){x.strokeStyle=i%2?'rgba(255,255,255,.7)':'rgba(120,190,240,.6)';x.lineWidth=1+Math.random()*3;x.beginPath();const X=Math.random()*256;x.moveTo(X,0);x.lineTo(X+(Math.random()-.5)*30,128);x.stroke()}}),trim:0xe8f6ff,top:0x9fd0ff,door:0x4a7ab0,win:0x9fe3ff,ice:1},
  {map:texT('#241418',bricks(['#2a1a20','#1e1216','#33222a'])),emap:texT('#000000',x=>{x.strokeStyle='#ff6a00';x.lineWidth=3;for(let i=0;i<12;i++){x.beginPath();let X=Math.random()*256,Y=Math.random()*128;x.moveTo(X,Y);for(let k=0;k<4;k++){X+=(Math.random()-.5)*60;Y+=Math.random()*30;x.lineTo(X,Y)}x.stroke()}}),trim:0x1a0e10,top:0x3a1a12,door:0x120808,win:0xff5a00},
  {map:texT('#6b4423',x=>{for(let i=0;i<60;i++){x.strokeStyle=['#5a3a1c','#7a5230','#4a2e14'][i%3];x.lineWidth=2+Math.random()*4;x.beginPath();const X=Math.random()*256;x.moveTo(X,0);x.bezierCurveTo(X+10,40,X-10,90,X+5,128);x.stroke()}}),trim:0x3f8f3a,top:0x4f9a3f,door:0x3a2414,win:0xffe14d,tree:1},
  {map:texT('#2a2338',bricks(['#2e2640','#241e34','#3a3050','#1e1a2a'])),trim:0x16121e,top:0x0e0b14,door:0x050208,win:0x7dff9a,dead:1},
  {map:texT('#f2efe6',x=>{for(let i=0;i<16;i++){x.fillStyle=i%2?'#e6e1d4':'#faf8f2';x.fillRect(i*16,0,16,128)}x.fillStyle='#ffd23f';x.fillRect(0,0,256,5);x.fillRect(0,62,256,4)}),trim:0xffd23f,top:0xf2efe6,door:0xc9a227,win:0x9fe3ff,gold:1}
 ];
 const towers=TW.map((cf,w)=>{
  const G=new T.Group();G.visible=false;tw.add(G);
  const body=new T.MeshStandardMaterial({map:cf.map,roughness:cf.ice?.15:cf.gold?.35:.92,metalness:cf.ice?.2:0,transparent:!!cf.ice,opacity:cf.ice?.88:1,emissiveMap:cf.emap||null,emissive:cf.emap?0xffffff:0,emissiveIntensity:cf.emap?1.2:1});
  const trim=new T.MeshStandardMaterial({color:cf.trim,roughness:cf.gold?.3:.85,metalness:cf.gold?.7:0}),top=new T.MeshStandardMaterial({color:cf.top,roughness:.9});
  const tm=(g,m,sx,sy,sz,x,y,z,p)=>{const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;o.scale.set(sx,sy,sz);o.position.set(x,y,z);(p||G).add(o);return o};
  tm(CYL(),trim,46,10,46,0,5,0);
  if(cf.tree){for(let i=0;i<6;i++){const a=i/6*6.283,rt=tm(CAP(2),body,8,8,8,Math.cos(a)*40,6,Math.sin(a)*40);rt.rotation.z=Math.cos(a)*1.2;rt.rotation.x=-Math.sin(a)*1.2}}
  tm(CYL(),body,36,TH,36,0,TH/2,0);
  tm(CYL(),trim,41,9,41,0,TH-2,0);
  tm(CYL(),top,33,2,33,0,TH+2.5,0);
  for(let i=0;i<10;i++){const a=i/10*6.283,m=tm(cf.ice?CONE():BOX(),cf.ice?trim:body,cf.ice?8:13,cf.ice?24:15,cf.ice?8:10,Math.cos(a)*36,TH+(cf.ice?14:9),Math.sin(a)*36);m.rotation.y=-a}
  tm(BOX(),new T.MeshStandardMaterial({color:cf.door,roughness:.8,metalness:cf.gold?.6:0}),18,28,6,0,14,35);
  tm(SPH(),new T.MeshStandardMaterial({color:cf.door}),9,9,3,0,28,35);
  for(const y of[70,45])tm(BOX(),new T.MeshStandardMaterial({color:0x221100,emissive:cf.win,emissiveIntensity:1.2}),8,13,3,0,y,35.5);
  if(cf.ice)for(let i=0;i<14;i++){const a=i/14*6.283;const ic=tm(CONE(),trim,3,14+Math.random()*12,3,Math.cos(a)*42,TH-14,Math.sin(a)*42);ic.rotation.x=Math.PI}
  if(w===0)for(const sd of[-1,1]){const b=tm(BOX(),new T.MeshStandardMaterial({color:0xd6283a,roughness:.9,side:T.DoubleSide}),14,40,1,sd*22,62,35.2);tm(BOX(),new T.MeshStandardMaterial({color:0xffd23f}),6,6,1.2,sd*22,66,35.8)}
  if(w===2){const lv=new T.MeshStandardMaterial({color:0xff6a00,emissive:0xff4a00,emissiveIntensity:1.4});for(const y of[25,60,88]){const t=tm(TOR(),lv,37,37,37,0,y,0);t.rotation.x=Math.PI/2;t.scale.z=20}}
  if(cf.tree){const lf=[0x3f8f3a,0x56a84a,0x2f7a35];for(let i=0;i<9;i++){const a=i/9*6.283;tm(SPH(),new T.MeshStandardMaterial({color:lf[i%3],roughness:.8}),16,12,16,Math.cos(a)*40,TH+2,Math.sin(a)*40)}
   const vine=new T.MeshStandardMaterial({color:0x2f7a35});for(let i=0;i<30;i++){const a=i*.9,y=i*3.2;tm(SPH(),vine,4,4,4,Math.cos(a)*37,y+5,Math.sin(a)*37)}
   const fc=[0xff6fb5,0xffd23f,0xc77dff,0xff3b3b];for(let i=0;i<14;i++){const a=i*1.7;tm(SPH(),new T.MeshStandardMaterial({color:fc[i%4]}),3.5,3.5,3.5,Math.cos(a)*38,15+i*6,Math.sin(a)*38)}}
  if(cf.gold){for(let i=0;i<12;i++){const a=i/12*6.283;tm(CYL(),body,4,TH-14,4,Math.cos(a)*41,(TH-14)/2+10,Math.sin(a)*41)}for(const y of[10,TH-4])tm(CYL(),trim,43,3,43,0,y,0)}
  if(cf.dead){
   const pit=new T.Mesh(new T.CircleGeometry(1,40),new T.MeshStandardMaterial({color:0x07020c,emissive:0x3a0a5a,emissiveIntensity:.6}));pit.rotation.x=-Math.PI/2;pit.scale.setScalar(40);pit.position.set(70,.6,60);G.add(pit);
   const glow=new T.Mesh(new T.TorusGeometry(1,.08,8,40),new T.MeshStandardMaterial({color:0xb14cff,emissive:0xb14cff,emissiveIntensity:1.4}));glow.rotation.x=Math.PI/2;glow.scale.setScalar(40);glow.position.set(70,1,60);G.add(glow);
   const stepM=new T.MeshStandardMaterial({color:0x3a3050,roughness:.9}),path=[];
   const N=28;for(let i=0;i<N;i++){const t=i/(N-1),a=Math.atan2(60,70)-t*Math.PI*1.75,rad=50,y=t*(TH-6),x=Math.cos(a)*rad,z=Math.sin(a)*rad;path.push([x,y,z,a]);
    const st=tm(BOX(),stepM,16,4,9,x,y+2,z);st.rotation.y=-a;if(i%4===0)tm(CYL(),new T.MeshStandardMaterial({color:0x2a2338}),1.2,y+4,1.2,Math.cos(a)*(rad+7),(y+4)/2,Math.sin(a)*(rad+7))}
   const tor=[];for(let i=0;i<6;i++){const tc=tm(CYL(),new T.MeshStandardMaterial({color:0x2a2a30}),1.5,16,1.5,Math.cos(i)*58,TH*.15*i+10,Math.sin(i)*58);const f=tm(SPH(),new T.MeshStandardMaterial({color:0x7dff9a,emissive:0x7dff9a,emissiveIntensity:1.5}),3.5,5,3.5,Math.cos(i)*58,TH*.15*i+20,Math.sin(i)*58);tor.push(f)}
   G.userData.path=path;G.userData.tor=tor;
  }
  return G;
 });

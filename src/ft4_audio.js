// ---------- sound ----------
const AU={ctx:null,sfx:true,music:true,last:{}};
try{const p=JSON.parse(localStorage.getItem('fbt-audio')||'{}');if(p.sfx===false)AU.sfx=false;if(p.music===false)AU.music=false}catch(e){}
function au(){
 if(!AU.ctx){try{const C=window.AudioContext||window.webkitAudioContext;AU.ctx=new C();AU.out=AU.ctx.createGain();AU.out.gain.value=.55;AU.out.connect(AU.ctx.destination);
  AU.mus=AU.ctx.createGain();AU.mus.gain.value=0;AU.mus.connect(AU.out);
  const len=AU.ctx.sampleRate;AU.nb=AU.ctx.createBuffer(1,len,len);const d=AU.nb.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1}catch(e){AU.ctx=null}}
 if(AU.ctx&&AU.ctx.state==='suspended')AU.ctx.resume().catch(()=>{});
 return AU.ctx;
}
function tone(f,d,type,vol,f2,t0,dest){const c=AU.ctx,t=t0||c.currentTime,o=c.createOscillator(),gn=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
 gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(vol,t+.01);gn.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(gn);gn.connect(dest||AU.out);o.start(t);o.stop(t+d+.05)}
function noise(d,vol,lp,lp2,t0){const c=AU.ctx,t=t0||c.currentTime,s=c.createBufferSource(),f=c.createBiquadFilter(),gn=c.createGain();s.buffer=AU.nb;f.type='lowpass';f.frequency.setValueAtTime(lp,t);if(lp2)f.frequency.exponentialRampToValueAtTime(lp2,t+d);
 gn.gain.setValueAtTime(vol,t);gn.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(gn);gn.connect(AU.out);s.start(t,Math.random()*.5);s.stop(t+d+.05)}
const GAP={shoot:.07,hit:.05,die:.04,hurt:.15,arrow:.1,whoosh:.12,zap:.1,boom:.06,crit:.06};
function sfx(n){
 if(!AU.sfx||!AU.ctx||AU.ctx.state!=='running')return;const now=AU.ctx.currentTime;
 if(GAP[n]&&AU.last[n]&&now-AU.last[n]<GAP[n])return;AU.last[n]=now;
 try{switch(n){
  case 'shoot':noise(.14,.06,1800,300);tone(260,.12,'sine',.05,120);break;
  case 'hit':noise(.07,.07,2500);break;
  case 'crit':noise(.12,.12,3000);tone(900,.12,'triangle',.06,1600);break;
  case 'die':tone(520,.16,'square',.035,110);break;
  case 'bossdie':noise(1.2,.35,900,80);tone(140,1.1,'sawtooth',.12,40);break;
  case 'hurt':tone(110,.2,'sine',.22,45);noise(.12,.08,500);break;
  case 'arrow':noise(.08,.04,5000,1500);break;
  case 'whoosh':noise(.25,.06,600,2400);break;
  case 'spell':noise(.8,.18,400,3000);tone(160,.6,'sawtooth',.07,640);tone(240,.6,'triangle',.06,960);break;
  case 'thunder':noise(1.3,.45,1400,60);tone(70,.9,'sawtooth',.08,35);break;
  case 'zap':noise(.3,.2,3000,300);break;
  case 'rumble':noise(1.8,.4,300,40);tone(55,1.6,'sine',.25,30);break;
  case 'boom':noise(.5,.3,900,60);tone(90,.4,'sine',.2,40);break;
  case 'level':[523,659,784,1047].forEach((f,i)=>tone(f,.25,'triangle',.08,0,now+i*.09));break;
  case 'wave':[392,523,659,784,1047].forEach((f,i)=>tone(f,i===4?.6:.2,'square',.045,0,now+i*.11));break;
  case 'boss':tone(70,1.4,'sawtooth',.12,48);noise(1,.12,400,80);break;
  case 'buy':tone(880,.07,'square',.035);tone(1320,.1,'square',.035,0,now+.07);break;
  case 'lose':[392,330,262,196].forEach((f,i)=>tone(f,.35,'triangle',.09,0,now+i*.2));break;
 }}catch(e){}
}
const SONGS=[{root:110,sc:[0,1,4,5,7,8,10],bpm:112},{root:146.8,sc:[0,2,3,5,7,8,10],bpm:100},{root:82.4,sc:[0,1,3,5,6,8,10],bpm:132},{root:98,sc:[0,2,4,7,9],bpm:108},{root:130.8,sc:[0,1,3,5,7,8,11],bpm:88},{root:87.3,sc:[0,2,4,5,7,9,11],bpm:120}];
let musT=0,step=0;
function nf(sg,deg,oct){const L=sg.sc.length,o=Math.floor(deg/L);return sg.root*Math.pow(2,(sg.sc[((deg%L)+L)%L]+12*(o+oct))/12)}
setInterval(()=>{
 const c=AU.ctx;if(!c||c.state!=='running'||!S)return;
 const on=AU.music&&S.running&&!S.paused;AU.mus.gain.setTargetAtTime(on?.22:(AU.music?.07:0),c.currentTime,.3);
 if(!AU.music)return;
 const sg=SONGS[S.world]||SONGS[0],dur=60/sg.bpm/2;
 if(musT<c.currentTime)musT=c.currentTime+.05;
 while(musT<c.currentTime+.25){
  const bar=Math.floor(step/8)%4,ch=[0,5,3,4][bar],st=step%8;
  if(st===0)tone(nf(sg,ch,0),dur*7,'triangle',.5,0,musT,AU.mus);
  if(st===4)tone(nf(sg,ch+4,0),dur*3,'triangle',.3,0,musT,AU.mus);
  if(st%2===0)tone(nf(sg,ch+[0,2,4,2][(st/2)%4],2),dur*1.5,'sine',.22,0,musT,AU.mus);
  if((step>>5)%2===1&&(st===1||st===5||st===6))tone(nf(sg,ch+[4,2,5,3,6,4,7,2][(step+bar)%8],3),dur*1.8,'triangle',.12,0,musT,AU.mus);
  musT+=dur;step++;
 }
},60);
function setAudioBtns(){$('sndb').textContent='Sound: '+(AU.sfx?'on':'off');$('musb').textContent='Music: '+(AU.music?'on':'off');try{localStorage.setItem('fbt-audio',JSON.stringify({sfx:AU.sfx,music:AU.music}))}catch(e){}}
$('sndb').addEventListener('click',()=>{au();AU.sfx=!AU.sfx;setAudioBtns()});
$('musb').addEventListener('click',()=>{au();AU.music=!AU.music;setAudioBtns()});
setAudioBtns();

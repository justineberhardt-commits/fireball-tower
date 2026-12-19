function paintSky(x,w,h,k){
 let sd=k*977+3;const r=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
 const gr=(stops)=>{const g2=x.createLinearGradient(0,0,0,h);stops.forEach(([o,c])=>g2.addColorStop(o,c));x.fillStyle=g2;x.fillRect(0,0,w,h)};
 const cloud=(X,Y,s2,col)=>{x.fillStyle=col;for(let i=0;i<6;i++){x.beginPath();x.ellipse(X+(i-2.5)*s2*.55,Y+Math.sin(i*1.7)*s2*.18,s2*.5,s2*.32,0,0,7);x.fill()}};
 const sun=(X,Y,R2,c1,c2)=>{const g2=x.createRadialGradient(X,Y,0,X,Y,R2*3);g2.addColorStop(0,c1);g2.addColorStop(.3,c2);g2.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g2;x.fillRect(0,0,w,h);x.fillStyle=c1;x.beginPath();x.arc(X,Y,R2,0,7);x.fill()};
 if(k===0){gr([[0,'#c9502a'],[.55,'#ff9a52'],[1,'#ffe0a8']]);sun(w*.72,h*.6,h*.12,'#fff3c8','rgba(255,200,120,.55)');for(let i=0;i<7;i++){x.fillStyle='rgba(255,230,190,.18)';x.fillRect(0,h*(.35+i*.08),w,h*.025)}for(let i=0;i<8;i++)cloud(r()*w,h*(.15+r()*.4),h*(.12+r()*.1),'rgba(255,190,140,.35)')}
 if(k===1){gr([[0,'#07142e'],[.55,'#2d5a8e'],[1,'#cfe8ff']]);for(let i=0;i<120;i++){x.fillStyle='rgba(255,255,255,'+(.4+r()*.6)+')';x.fillRect(r()*w,r()*h*.6,1.5,1.5)}
  for(const [c,o] of[['rgba(80,255,170,.35)',0],['rgba(170,110,255,.3)',1.5]]){x.strokeStyle=c;x.lineWidth=h*.09;x.beginPath();for(let X=0;X<=w;X+=10)x.lineTo(X,h*(.22+o*.06)+Math.sin(X/w*9+o)*h*.07);x.stroke()}}
 if(k===2){gr([[0,'#120202'],[.5,'#4a0c06'],[1,'#ff6a1a']]);for(let i=0;i<10;i++)cloud(r()*w,h*(.1+r()*.5),h*(.15+r()*.12),'rgba(20,8,8,.55)');for(let i=0;i<80;i++){x.fillStyle=['#ffb04d','#ff5a00'][i%2];x.fillRect(r()*w,r()*h,2,2)}}
 if(k===3){gr([[0,'#2f86e0'],[.6,'#7cc4ff'],[1,'#dff3ff']]);sun(w*.82,h*.22,h*.09,'#fffbe0','rgba(255,240,150,.45)');for(let i=0;i<9;i++)cloud(r()*w,h*(.15+r()*.5),h*(.1+r()*.1),'rgba(255,255,255,.92)')}
 if(k===4){gr([[0,'#000000'],[.6,'#0c0614'],[1,'#1e0e2e']]);x.fillStyle='rgba(220,210,255,.5)';x.beginPath();x.arc(w*.2,h*.22,h*.06,0,7);x.fill();
  for(let i=0;i<16;i++)cloud(r()*w,h*(.05+r()*.55),h*(.14+r()*.14),['rgba(58,26,90,.75)','rgba(42,20,64,.8)','rgba(80,36,120,.6)'][i%3]);
  x.strokeStyle='rgba(170,160,210,.35)';x.lineWidth=1;for(let i=0;i<220;i++){const X=r()*w,Y=r()*h;x.beginPath();x.moveTo(X,Y);x.lineTo(X-3,Y+h*.05);x.stroke()}}
 if(k===5){gr([[0,'#9cc0ff'],[.5,'#fff3d6'],[1,'#ffe39a']]);sun(w*.5,h*.35,h*.1,'#ffffff','rgba(255,225,120,.6)');x.save();x.globalAlpha=.25;x.fillStyle='#fff6c9';for(let i=0;i<14;i++){const a=i/14*6.283;x.beginPath();x.moveTo(w*.5,h*.35);x.lineTo(w*.5+Math.cos(a)*w,h*.35+Math.sin(a)*w);x.lineTo(w*.5+Math.cos(a+.12)*w,h*.35+Math.sin(a+.12)*w);x.fill()}x.restore();for(let i=0;i<10;i++)cloud(r()*w,h*(.3+r()*.5),h*(.1+r()*.12),'rgba(255,255,255,.95)')}
}
function paintSky2(x,w,h,k){let sd=k*977+3;const r=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
 const gr=(stops)=>{const g2=x.createLinearGradient(0,0,0,h);stops.forEach(([o,c])=>g2.addColorStop(o,c));x.fillStyle=g2;x.fillRect(0,0,w,h)};
 if(k===6){gr([[0,'#6ad1ff'],[.35,'#1f7fb0'],[1,'#062a44']]);x.save();x.globalAlpha=.18;x.fillStyle='#e8fbff';for(let i=0;i<12;i++){const X=r()*w;x.beginPath();x.moveTo(X,0);x.lineTo(X+60,0);x.lineTo(X+220,h);x.lineTo(X+120,h);x.fill()}x.restore();
  for(let i=0;i<140;i++){x.strokeStyle='rgba(220,250,255,'+(.3+r()*.5)+')';x.lineWidth=1.2;x.beginPath();x.arc(r()*w,r()*h,1+r()*5,0,7);x.stroke()}}
 if(k===7){gr([[0,'#0a0e1e'],[.6,'#2a3450'],[1,'#5a6a8a']]);for(let i=0;i<14;i++){x.fillStyle='rgba(20,24,40,.6)';for(let j=0;j<5;j++){x.beginPath();x.ellipse(r()*w,h*(.05+r()*.45),h*.18,h*.07,0,0,7);x.fill()}}
  for(let b=0;b<5;b++){x.strokeStyle='rgba(255,240,140,.9)';x.lineWidth=3;x.beginPath();let X=r()*w,Y=h*.1;x.moveTo(X,Y);while(Y<h*.7){X+=(r()-.5)*60;Y+=20+r()*30;x.lineTo(X,Y)}x.stroke()}}
}
const SkyC={};function skyCanvas(k){if(SkyC[k])return SkyC[k];const c=document.createElement('canvas');c.width=1024;c.height=512;(k>=6?paintSky2:paintSky)(c.getContext('2d'),1024,512,k);return SkyC[k]=c}

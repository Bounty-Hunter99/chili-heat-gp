// the-sun-hangs-over-the-hills.js
function skyAndHills(t,curve){
  const g=ctx.createLinearGradient(0,0,0,330);
  g.addColorStop(0,'#8fd8e8'); g.addColorStop(0.45,'#cdeec9'); g.addColorStop(0.78,'#ffe9b8'); g.addColorStop(1,'#ffd9a0');
  ctx.fillStyle=g; ctx.fillRect(0,0,W,340);
  // sun disc + litho rays
  ctx.save(); ctx.translate(640+curve*60,318);
  for(let i=0;i<12;i++){ctx.rotate(Math.PI/6);
    poly([[0,0],[420,-26],[420,26]], i%2?'rgba(255,190,90,.20)':'rgba(255,220,140,.20)');}
  ctx.restore();
  ell(640+curve*60,306,96,96,'#ffb627');
  ell(640+curve*60,306,96,96,null,'#e07b12',5);
  ell(640+curve*60,306,74,74,'#ffc94d');
  cloud(250,64,1); cloud(560,42,0.8); cloud(905,58,0.95); cloud(1150,120,0.7);
  // birds
  ctx.strokeStyle='#17301f'; ctx.lineWidth=3.4; ctx.lineCap='round';
  for(const [bx,by] of [[420,96],[478,78],[820,104]]){
    ctx.beginPath(); ctx.moveTo(bx-13,by); ctx.quadraticCurveTo(bx-4,by-9,bx,by);
    ctx.quadraticCurveTo(bx+5,by-9,bx+14,by); ctx.stroke();
  }
  // layered hills
  const hill=(base,amp,color,ph)=>{
    ctx.beginPath(); ctx.moveTo(0,base);
    for(let x=0;x<=W;x+=40) ctx.lineTo(x, base-Math.abs(Math.sin(x*0.004+ph))*amp-Math.sin(x*0.011+ph)*14);
    ctx.lineTo(W,360); ctx.lineTo(0,360); ctx.closePath(); ctx.fillStyle=color; ctx.fill();
  };
  hill(336,86,'#7cc46a',1.2);
  hill(348,58,'#4da653',3.4);
  // distant chili rows on hills
  for(let i=0;i<26;i++){
    const hx=30+i*50+((i*37)%23), hy=318-((i*53)%44);
    chili(hx,hy,0.16,(i%5-2)*0.3, i%3?'#e8321e':'#ff7a1a');
  }
  // farmhouse left horizon (clear of title block above, sign below)
  poly([[150,318],[150,288],[196,288],[196,318]],'#fff6d6','#8a5a2b',3);
  poly([[142,290],[173,266],[204,290]],'#a31a0d','#7d1408',3);
  ctx.fillStyle='#6e4212'; ctx.fillRect(166,298,14,20);
  ctx.fillStyle='#8fd8e8'; ctx.fillRect(154,294,10,10); ctx.fillRect(184,294,10,10);
  ctx.fillStyle='#8a5a2b'; ctx.fillRect(188,268,8,16);
  // windmill right horizon, blades turning
  const wx=1018, wy=300;
  poly([[wx-16,wy+22],[wx+16,wy+22],[wx+6,wy-44],[wx-6,wy-44]],'#d9c9a8','#8a5a2b',3);
  ctx.save(); ctx.translate(wx,wy-52); ctx.rotate(t*0.55);
  for(let i=0;i<4;i++){ctx.rotate(Math.PI/2);
    poly([[0,0],[7,-38],[16,-34],[5,-4]],'#fff6d6','#8a5a2b',2.5);}
  ctx.restore(); ell(wx,wy-52,6,6,'#a31a0d','#7d1408',2.5);
  // chili hot-air balloon, clear of map + clouds (hidden behind gantry scenes)
  if(SCENE!=='grid'&&SCENE!=='finish'){
  const balY=96+Math.sin(t*0.8)*6;
  ell(824,balY,34,40,'#fff6d6','#7d1408',3.5);
  ctx.beginPath(); ctx.ellipse(824,balY,15,40,0,0,Math.PI*2);
  ctx.strokeStyle='rgba(232,50,30,.65)'; ctx.lineWidth=4; ctx.stroke();
  chili(824,balY-2,0.40,0.2);
  ctx.strokeStyle='#6e4212'; ctx.lineWidth=2.5;
  ctx.beginPath(); ctx.moveTo(806,balY+34); ctx.lineTo(814,balY+52);
  ctx.moveTo(842,balY+34); ctx.lineTo(834,balY+52); ctx.stroke();
  poly([[812,balY+52],[836,balY+52],[832,balY+68],[816,balY+68]],'#b5762f','#6e4212',2.5); }
  // water tower far left
  ctx.strokeStyle='#6e4212'; ctx.lineWidth=5;
  ctx.beginPath(); ctx.moveTo(64,322); ctx.lineTo(78,272); ctx.moveTo(104,322); ctx.lineTo(92,272); ctx.stroke();
  rr(56,246,58,34,10); ctx.fillStyle='#3ec6e0'; ctx.fill(); ctx.strokeStyle='#1e6f86'; ctx.lineWidth=3.5; ctx.stroke();
  txt('H2O',85,269,15,'#17301f','center',900);
  poly([[52,248],[85,230],[118,248]],'#a31a0d','#7d1408',3);
}

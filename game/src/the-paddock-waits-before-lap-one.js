// the paddock waits before lap one
function drawPaddock(){
  const t=S.t;
  // workshop interior: warm wall, big open door to dusk track on right
  const wg=ctx.createLinearGradient(0,0,0,HUD_Y);
  wg.addColorStop(0,'#4a3220');wg.addColorStop(0.55,'#6e4a2a');wg.addColorStop(1,'#54371e');
  ctx.fillStyle=wg;ctx.fillRect(0,0,W,HUD_Y);
  ctx.strokeStyle='rgba(0,0,0,.28)';ctx.lineWidth=3;
  for(let y=64;y<HUD_Y;y+=64){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
  for(let x=80;x<W;x+=160){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,HUD_Y);ctx.stroke();}
  // open roller door right: dusk sky, track, chili rows outside
  ctx.fillStyle='#2b1d12';ctx.fillRect(948,86,316,436);
  const dg=ctx.createLinearGradient(0,96,0,522);
  dg.addColorStop(0,'#7a4a8f');dg.addColorStop(0.45,'#e86a4a');dg.addColorStop(0.75,'#ffb627');dg.addColorStop(1,'#3e8f35');
  ctx.fillStyle=dg;ctx.fillRect(958,96,296,416);
  ell(1106,330,52,52,'#ffd23f');ell(1106,330,52,52,null,'#e07b12',4);
  poly([[958,512],[1058,392],[1154,392],[1254,512]],'#3c4652');
  ctx.strokeStyle='rgba(255,246,214,.9)';ctx.lineWidth=5;ctx.setLineDash([16,14]);
  ctx.beginPath();ctx.moveTo(1106,512);ctx.lineTo(1106,396);ctx.stroke();ctx.setLineDash([]);
  for(let i=0;i<7;i++){chili(978+i*8,430+i*11,0.20,0.4);chili(1234-i*8,430+i*11,0.20,-0.4);}
  ctx.fillStyle='#8a5a2b';
  for(let i=0;i<5;i++)ctx.fillRect(948,86+i*17,316,12); // rolled slats
  ctx.strokeStyle='#2b1d12';ctx.lineWidth=8;ctx.strokeRect(948,86,316,436);
  txt('EMBER ROW · DUSK',1106,548,16,'#ffd23f','center',900);
  // string lights across the workshop
  ctx.strokeStyle='rgba(20,12,6,.8)';ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(0,44);ctx.quadraticCurveTo(480,104,948,40);ctx.stroke();
  for(let i=0;i<13;i++){
    const lx=36+i*74, ly=52+Math.sin(i/12*Math.PI)*34;
    ell(lx,ly,17,17,'rgba(255,210,63,.30)');
    ell(lx,ly,7,9,i%3?'#ffd23f':'#ff8a5c','#7d4a08',2);
  }
  // tool wall left + shelves with item crates / chili jars
  rr(22,116,252,300,12);ctx.fillStyle='rgba(43,29,18,.92)';ctx.fill();
  ctx.strokeStyle='#ffd23f';ctx.lineWidth=4;ctx.stroke();
  txt('PIT WALL',148,148,24,'#ffd23f','center');
  // labeled shelves: spare tires, brake discs, chili jars — no mystery icons
  for(let cI=0;cI<4;cI++){
    const tx=62+cI*57;
    ell(tx,186,21,21,'#1d2126','#fff6d6',3); ell(tx,186,9,9,'#f3ead8','#0c0e11',2);
    ell(tx,232,17,17,'#c8d2da','#6e7a84',3); ell(tx,232,6,6,'#3a3f45');
    for(let hI=0;hI<5;hI++)ell(tx+Math.cos(hI*1.26)*11,232+Math.sin(hI*1.26)*11,2.2,2.2,'#6e7a84');
  }
  txt('SPARES · BRAKES',148,265,12,'#fff6d6','center',900);
  // tire telemetry diagram + brake bias, numbers lock to hot-tires refit
  txt('TIRES 92°C · BIAS '+BRAKE_BIAS+'/'+(100-BRAKE_BIAS),148,282,15,'#ffd23f','center',900);
  TIRE_TELEMETRY.forEach((tt,i)=>{
    const bx=34+(i%2)*114, by=292+Math.floor(i/2)*36;
    rr(bx,by,108,30,7);ctx.fillStyle='rgba(255,246,214,.14)';ctx.fill();
    ctx.strokeStyle='rgba(255,210,63,.65)';ctx.lineWidth=2;ctx.stroke();
    ell(bx+16,by+15,9,9,'#1d2126','#fff6d6',2);
    txt(tt.pos+' '+tt.bar+' BAR',bx+28,by+20,12,'#fff6d6','left',900);
  });
  for(let i=0;i<4;i++){itemBox(58+i*60,378,0.46,t+i);}
  txt('ITEM BOXES +66',148,410,13,'#fff6d6','center',900);
  // atlas board: multiplication drawn, 12 genuinely different track layouts
  rr(300,108,330,210,12);ctx.fillStyle='rgba(255,246,214,.97)';ctx.fill();
  ctx.strokeStyle='#17301f';ctx.lineWidth=4;ctx.stroke();
  txt('12 TRACKS · 96 CORNERS · 768 RACES',465,134,16,'#a31a0d','center');
  for(let i=0;i<12;i++){
    const lay=TRACK_LAYOUTS[i];
    const ax=343+(i%4)*81, ay=154+Math.floor(i/4)*42;
    const P=lay.pts.map(p=>[ax+p[0]*30, ay+p[1]*24]);
    ctx.beginPath();
    if(lay.angular){
      ctx.moveTo(P[0][0],P[0][1]);
      for(let j=1;j<P.length;j++)ctx.lineTo(P[j][0],P[j][1]);
      ctx.closePath();
    }else{
      const mid=j=>[(P[j][0]+P[(j+1)%P.length][0])/2,(P[j][1]+P[(j+1)%P.length][1])/2];
      let m=mid(P.length-1); ctx.moveTo(m[0],m[1]);
      for(let j=0;j<P.length;j++){const n=mid(j);ctx.quadraticCurveTo(P[j][0],P[j][1],n[0],n[1]);}
      ctx.closePath();
    }
    ctx.strokeStyle=lay.color;ctx.lineWidth=i===0?5:3.6;ctx.lineJoin='round';ctx.stroke();
    if(i===9)ell(ax,ay,4.5,4.5,'#3ec6e0','#17301f',1.5); // basin eye
    ell(P[0][0],P[0][1],3.6,3.6,'#fff6d6','#17301f',2); // start/finish dot
    txt(lay.short,ax,ay+24,10,'#17301f','center',900);
  }
  // multiplication drawn: 8 kart types + 4 weathers as icons
  KART_TYPES.forEach((kt,i)=>{
    const kx=328+i*26, ky=282;
    rr(kx-13,ky-9,26,11,4);ctx.fillStyle=kt.body;ctx.fill();
    ctx.strokeStyle='rgba(23,48,31,.6)';ctx.lineWidth=1.5;ctx.stroke();
    ell(kx-8,ky+4,5,5,'#1d2126');ell(kx+9,ky+4,5,5,'#1d2126');
  });
  txt('8 KARTS',316,302,11,'#17301f','left',900);
  WEATHERS.forEach((wth,i)=>{
    const wx2=540+i*24;
    ell(wx2,280,10,10,['#ffd23f','#3ec6e0','#8fd8e8','#ff8a5c'][i],'#17301f',2);
    txt(wth.name[0],wx2,285,11,'#17301f','center',900);
  });
  txt('4 WEATHERS',532,302,11,'#17301f','left',900);
  // refit decision board top centre-right
  rr(652,108,272,196,12);ctx.fillStyle='rgba(23,48,31,.96)';ctx.fill();
  ctx.strokeStyle='#ffd23f';ctx.lineWidth=4;ctx.stroke();
  txt('CHOOSE REFIT',788,140,23,'#ffd23f','center');
  rr(668,154,240,62,9);ctx.fillStyle='#e8321e';ctx.fill();
  txt('1  HOT TIRES',684,180,23,'#fff','left');txt('GRIP +6% · 0 S',684,199,16,'#ffe9b8','left',900);
  rr(684,205,208,6,3);ctx.fillStyle='rgba(255,255,255,.3)';ctx.fill();
  rr(684,205,208,6,3);ctx.fillStyle='#58b531';ctx.fill();
  rr(668,224,240,62,9);ctx.fillStyle='#fff6d6';ctx.fill();
  txt('2  BIG HARVEST',684,250,23,'#17301f','left');txt('+66 → +78 · PIT 4 S',684,269,16,'#a31a0d','left',900);
  rr(684,275,208,6,3);ctx.fillStyle='rgba(23,48,31,.18)';ctx.fill();
  rr(684,275,208,6,3);ctx.fillStyle='#ff8a1e';ctx.fill();
  ctx.fillStyle='#17301f';ctx.fillRect(684+208*66/78-2,272,4,12); // +66 marker on the +78 bar
  // floor + lift
  ctx.fillStyle='#3a3f45';ctx.fillRect(0,522,W,HUD_Y-522);
  ctx.strokeStyle='rgba(255,255,255,.14)';ctx.lineWidth=3;
  for(let x=0;x<W;x+=128){ctx.beginPath();ctx.moveTo(x,522);ctx.lineTo(x-60,HUD_Y);ctx.stroke();}
  rr(330,540,520,26,8);ctx.fillStyle='#e8b921';ctx.fill();ctx.strokeStyle='#17301f';ctx.lineWidth=4;ctx.stroke();
  for(const lx of [392,748]){poly([[lx,540],[lx+34,540],[lx+58,HUD_Y],[lx-24,HUD_Y]],'#8a5a2b','#54371e',3);}
  txt('LIFT 7',590,559,17,'#17301f','center',900);
  // hero kart side view on lift + mechanics working
  kartSide(600,536,0.80);
  mechanic(300,592,0.86,'#3ec6e0','#8a5a3b',false,'wrench');
  mechanic(900,592,0.86,'#58b531','#f2b183',true,'clip');
  mechanic(150,596,0.80,'#ffd23f','#6b4226',false,'tire');
  // tire stacks + crates foreground corners
  for(let i=0;i<3;i++){ell(88,566-i*38,52,24,i%2?'#fff6d6':'#e8321e','#17301f',4);ell(88,560-i*38,24,10,'#262b31');}
  chiliStack(1206,596,0.56,t,'+66','HARVEST');
  rr(22,22,430,40,20);ctx.fillStyle='rgba(23,48,31,.94)';ctx.fill();
  txt('PADDOCK · BEFORE LAP 1',42,49,22,'#ffd23f','left',900);
  bottomHUD({pos:'12TH',posW:118,posSub:'/12',lap:'LAP 1/3',lapSub:'REFIT CHOICE',
    leftFoot:'START LAST. HARVEST FIRST.',
    mid1:'THE KART YOU BUILD IS THE BRAKE YOU GET',
    mid2:'33 M EARLY x 2 = +66 KM/H',
    mid3:'1 HOT TIRES GRIP +6% · 2 BIG HARVEST +78, PIT 4 S',
    lapNum:1,panel:['REFIT: PICK 1 OR 2','1 HOT TIRES · GRIP +6% · 0 S','2 BIG HARVEST +78 · PIT 4 S']});
}

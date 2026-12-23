// the result map fills the other half
/* ===== SCENE 4: HALF PODIUM / HALF RESULT MAP ===== */
function drawResultMap2D(){
  drawPodiumHalf();
  // RIGHT HALF (640..1280): parchment result map on top, standings below
  const X=640;
  const pg=ctx.createLinearGradient(X,0,W,HUD_Y);
  pg.addColorStop(0,'#f3e2b8');pg.addColorStop(0.6,'#ecd9ac');pg.addColorStop(1,'#e2c98f');
  ctx.fillStyle=pg;ctx.fillRect(X,0,W-X,HUD_Y);
  ctx.save();ctx.beginPath();ctx.rect(X,0,W-X,HUD_Y);ctx.clip();
  for(let i=0;i<130;i++){const fx=X+(i*173)%640,fy=(i*97)%HUD_Y;
    ell(fx,fy,2.4,1.6,'rgba(140,100,50,.20)');}
  for(let i=0;i<22;i++){const fx=X+24+(i*61)%592,fy=104+(i*83)%210;
    chili(fx,fy,0.15,(i%5-2)*0.35,i%3?'rgba(232,50,30,.7)':'rgba(255,122,26,.75)');}
  ctx.restore();
  ctx.fillStyle='#17301f';ctx.fillRect(X-3,0,6,HUD_Y);
  ctx.strokeStyle='rgba(140,100,50,.45)';ctx.lineWidth=3;ctx.strokeRect(X+12,12,W-X-24,HUD_Y-24);
  txt('RESULT MAP',X+28,120,30,'#5a3a14','left',900);
  txt('EMBER ROW \u00b7 LAP 3/3',X+28,140,14,'#a31a0d','left',900);
  // circuit loop, top of the right half
  const loopPath=()=>{ctx.beginPath();
    ctx.moveTo(X+150,292);
    ctx.bezierCurveTo(X+80,224,X+120,146,X+250,134);
    ctx.bezierCurveTo(X+380,122,X+540,140,X+552,202);
    ctx.bezierCurveTo(X+562,262,X+430,306,X+310,304);
    ctx.bezierCurveTo(X+232,304,X+182,316,X+150,292);ctx.closePath();};
  loopPath();ctx.strokeStyle='#5a3a14';ctx.lineWidth=28;ctx.lineJoin='round';ctx.stroke();
  loopPath();ctx.strokeStyle='#fff6d6';ctx.lineWidth=19;ctx.stroke();
  loopPath();ctx.strokeStyle='#a31a0d';ctx.lineWidth=4;ctx.setLineDash([13,10]);ctx.stroke();ctx.setLineDash([]);
  const pins=[[X+250,134,'T1',''],[X+462,138,'T4','33 M \u2192 +66'],[X+552,214,'T6',''],
              [X+360,304,'T8',''],[X+112,218,'T3','PIP 12 M \u2192 +24']];
  for(const [px,py,pl,sub] of pins){
    ell(px,py,17,17,'#ffd23f','#5a3a14',4);
    txt(pl,px,py+6,15,'#5a3a14','center',900);
    if(sub){const cx2=pl==='T3'?px+62:px-6,cy2=pl==='T3'?py-58:py+26;
      ctx.strokeStyle='#a31a0d';ctx.lineWidth=3;ctx.beginPath();
      ctx.moveTo(px+12,py-10);ctx.lineTo(cx2-64,cy2+(pl==='T3'?28:2));ctx.stroke();
      rr(cx2-82,cy2,164,30,8);ctx.fillStyle='#a31a0d';ctx.fill();
      txt(sub,cx2,cy2+21,16,'#fff6d6','center',900);}
  }
  for(let i=0;i<4;i++)for(let j=0;j<2;j++){
    ctx.fillStyle=(i+j)%2?'#17301f':'#fff6d6';ctx.fillRect(X+132+i*12,272+j*12,12,12);}
  txt('★',X+150,264,34,'#e8b921','center',900,'#5a3a14',2);
  txt('FINISH',X+150,326,15,'#5a3a14','center',900);
  // compass + scale + speed trap
  ell(X+592,286,27,27,'rgba(255,246,214,.9)','#5a3a14',3);
  poly([[X+592,264],[X+600,286],[X+592,279],[X+584,286]],'#a31a0d');
  poly([[X+592,308],[X+584,286],[X+592,293],[X+600,286]],'#5a3a14');
  txt('N',X+592,252,16,'#5a3a14','center',900);
  rr(X+196,318,196,28,8);ctx.fillStyle='#17301f';ctx.fill();
  txt('SPEED TRAP 191 KM/H',X+294,338,15,'#ffd23f','center',900);
  // v18 photo-finish replay strip: EMBER crosses first, PIP +0.10, MAIZ +0.20
  rr(X+16,12,608,72,12);ctx.fillStyle='#17301f';ctx.fill();
  ctx.strokeStyle='#ffd23f';ctx.lineWidth=3.5;ctx.stroke();
  txt('PHOTO FINISH REPLAY',X+32,38,15,'#ffd23f','left',900);
  txt('191 KM/H AT THE LINE',X+32,60,12,'#fff6d6','left',900);
  // finish gantry + checker line in the strip
  for(let i=0;i<2;i++)for(let j=0;j<6;j++){
    ctx.fillStyle=(i+j)%2?'#fff6d6':'#14171b';ctx.fillRect(X+448+i*10,18+j*10,10,10);}
  
  kart(X+500,80,66,0,{t:S.t,phase:0,name:'EMBER',plate:'7',boost:true});
  kart(X+404,80,60,1,{t:S.t,phase:1.3,name:'PIP',plate:'2'});
  kart(X+322,80,54,2,{t:S.t,phase:2.2,name:'MAIZ',plate:'3'});
  txt('PIP +0.10',X+404,26,12,'#cbb8e6','center',900);
  txt('MAIZ +0.20',X+322,26,12,'#ffd95e','center',900);
  // harvest-by-lap graph, bars = +42 / +54 / +66 (sum +162, locked below)
  txt('HARVEST/LAP',X+578,26,11,'#ffd23f','center',900);
  HARVEST_LAPS.forEach((hv,i)=>{
    const bx=X+540+i*26, bh=hv*0.58;
    rr(bx,76-bh,20,bh,3);ctx.fillStyle=['#ff8a1e','#e86a4a','#e8321e'][i];ctx.fill();
    ctx.strokeStyle='#fff6d6';ctx.lineWidth=1.5;ctx.stroke();
    txt('+'+hv,bx+10,72,10,'#fff6d6','center',900);
  });
  // standings panel, bottom of the right half — aligned columns, tidy rows
  const x=X+24,y=344,w=592,h=244;
  rr(x,y,w,h,14);ctx.fillStyle='rgba(255,246,214,.97)';ctx.fill();
  ctx.strokeStyle='#5a3a14';ctx.lineWidth=5;ctx.stroke();
  ctx.save();rr(x,y,w,h,14);ctx.clip();
  ctx.fillStyle='#17301f';ctx.fillRect(x,y,w,44);
  ctx.fillStyle='#ffd23f';ctx.fillRect(x,y+44,w,4);
  txt('RACE RESULT',x+18,y+31,25,'#ffd23f','left');
  txt('EMBER ROW · 3 LAPS',x+w-18,y+29,14,'#fff6d6','right',900);
  // column headers over fixed columns: pos | racer | gap/time | medal pill
  txt('POS',x+30,y+64,11,'#8a6a3a','center',900);
  txt('RACER',x+56,y+64,11,'#8a6a3a','left',900);
  txt('TIME / GAP',x+w-118,y+64,11,'#8a6a3a','right',900);
  txt('MEDAL',x+w-52,y+64,11,'#8a6a3a','center',900);
  const rows=[['1','YOU · EMBER','2:41.08','GOLD','#e8321e','#ffd23f'],
    ['2','PIP · EGGPLANT','+0.10','SILVER','#7b3fa0','#e8edf2'],
    ['3','MAIZ · CORN','+0.20','BRONZE','#f5b921','#e8a56b'],
    ['4','LIMA · LIME','+1.84','—','#58b531',null],
    ['5','ZANA · CARROT','+2.37','—','#f97316',null],
    ['6','CEBO · ONION','+3.05','—','#a98fc4',null]];
  rows.forEach((r,i)=>{
    const ry=y+76+i*22;                       // row top, 22px pitch
    if(i===0){ctx.fillStyle='#ffe27a';ctx.fillRect(x+6,ry-3,w-12,24);
      ctx.strokeStyle='#a31a0d';ctx.lineWidth=2.5;ctx.strokeRect(x+6,ry-3,w-12,24);}
    else if(i%2===1){ctx.fillStyle='rgba(140,100,50,.10)';ctx.fillRect(x+6,ry-3,w-12,24);}
    ell(x+30,ry+9,11,11,r[4],'#17301f',2.5);
    txt(r[0],x+30,ry+15,14,'#fff6d6','center',900,
        r[4]==='#f5b921'?'rgba(90,58,0,.75)':'rgba(0,0,0,.35)',3);
    txt(r[1],x+56,ry+15,16,'#17301f','left',900);
    txt(r[2],x+w-118,ry+15,17,'#17301f','right',900);
    if(r[5]){rr(x+w-92,ry,80,19,9);ctx.fillStyle=r[5];ctx.fill();
      ctx.strokeStyle='#8a5a12';ctx.lineWidth=2;ctx.stroke();
      txt('★ '+r[3],x+w-52,ry+14,12,'#5a3a00','center',900);}
    else txt(r[3],x+w-52,ry+15,14,'#b09a6a','center',900);
  });
  ctx.fillStyle='rgba(140,100,50,.45)';ctx.fillRect(x+16,y+206,w-32,2);
  txt('BEST LAP',x+18,y+224,12,'#a31a0d','left',900);
  txt('52.41 ★',x+92,y+224,15,'#17301f','left',900);
  txt('S1 17.20 + S2 18.44 + S3 16.77',x+w-18,y+224,13,'#5a3a14','right',900);
  txt('HARVEST',x+18,y+240,12,'#a31a0d','left',900);
  txt('+162',x+92,y+240,15,'#17301f','left',900);
  txt('+42 +54 +66 · P12 → P4 → P3 → P1',x+w-18,y+240,13,'#5a3a14','right',900);
  ctx.restore();
  ctx.save();ctx.translate(X+320,202);ctx.rotate(-0.14);
  rr(-62,-21,124,42,9);ctx.strokeStyle='#a31a0d';ctx.lineWidth=4;ctx.stroke();
  txt('GOLD',0,9,24,'#a31a0d','center',900);ctx.restore();
  resultBottom();
}


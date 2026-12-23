// the-bottom-strip-does-the-arithmetic.js
function bottomHUD(c){
  ctx.fillStyle='#fff6d6'; ctx.fillRect(0,HUD_Y,W,FOOT_Y-HUD_Y);
  ctx.fillStyle='#17301f'; ctx.fillRect(0,HUD_Y,W,4);
  // left: position / lap, measured so nothing overlaps
  txt(c.pos,16,HUD_Y+46,47,'#17301f','left');
  ctx.font='900 47px "Arial Black",Arial,sans-serif';
  const posW=ctx.measureText(c.pos).width;
  txt(c.posSub,20+posW,HUD_Y+46,23,'#17301f','left',900);
  txt(c.lap,16,HUD_Y+70,20,'#17301f','left');
  ctx.font='900 20px "Arial Black",Arial,sans-serif';
  const lapW=ctx.measureText(c.lap).width;
  txt('· '+c.lapSub,22+lapW,HUD_Y+70,16,'#a31a0d','left',900);
  txt(c.leftFoot,16,HUD_Y+86,fitSize(c.leftFoot,224,14,800),'#17301f','left',800);
  // centre: arithmetic / decision
  ctx.fillStyle='#ffd23f'; ctx.fillRect(252,HUD_Y+4,586,FOOT_Y-HUD_Y-4);
  ctx.strokeStyle='#17301f'; ctx.lineWidth=3; ctx.strokeRect(252,HUD_Y+4,586,FOOT_Y-HUD_Y-4);
  if(c.decision){
    for(let i=0;i<2;i++){
      const bx=264+i*290, bw=278;
      rr(bx,HUD_Y+12,bw,72,10);
      ctx.fillStyle=i===0?'#e8321e':'#fff6d6'; ctx.fill();
      ctx.strokeStyle='#17301f'; ctx.lineWidth=4; ctx.stroke();
      ell(bx+34,HUD_Y+48,24,24,i===0?'#fff6d6':'#17301f');
      txt(String(i+1),bx+34,HUD_Y+59,30,i===0?'#a31a0d':'#ffd23f','center');
      txt(i===0?'EAT NOW +66':'BANK IT',bx+68,HUD_Y+42,27,i===0?'#ffffff':'#17301f','left');
      txt(i===0?'125 → 191 KM/H':'FINAL LAP +66',bx+68,HUD_Y+70,19,i===0?'#ffe9b8':'#a31a0d','left',900);
    }
  }else{
    txt(c.mid1,545,HUD_Y+28,fitSize(c.mid1,566,19),'#17301f','center',900);
    txt(c.mid2,545,HUD_Y+62,fitSize(c.mid2,566,36),'#17301f','center');
    txt(c.mid3,545,HUD_Y+84,fitSize(c.mid3,566,17),'#7d1408','center',900);
  }
  // lap pips, top-right of the position zone
  const lapNum=c.lapNum||1;
  rr(190,HUD_Y+9,54,32,8); ctx.fillStyle='rgba(23,48,31,.08)'; ctx.fill();
  ctx.strokeStyle='rgba(23,48,31,.45)'; ctx.lineWidth=2; ctx.stroke();
  txt('LAP',217,HUD_Y+22,11,'#17301f','center',900);
  for(let i=0;i<3;i++){
    rr(198+i*15,HUD_Y+27,12,8,3);
    ctx.fillStyle=i<lapNum?'#e8321e':'rgba(23,48,31,.22)'; ctx.fill();
  }
  if(c.panel){
    // pre-race strip: what happens next, not race telemetry
    rr(852,HUD_Y+10,412,72,12); ctx.fillStyle='#17301f'; ctx.fill();
    ctx.strokeStyle='#ffd23f'; ctx.lineWidth=3; ctx.stroke();
    if(c.startLights===undefined){
      txt(c.panel[0],1058,HUD_Y+32,fitSize(c.panel[0],392,22),'#ffd23f','center',900);
      txt(c.panel[1],1058,HUD_Y+56,fitSize(c.panel[1],392,16),'#fff6d6','center',900);
      txt(c.panel[2],1058,HUD_Y+76,fitSize(c.panel[2],392,14),'#9fe870','center',900);
      footer(); return;
    }
    txt(c.panel[0],962,HUD_Y+36,fitSize(c.panel[0],190,21),'#ffd23f','center',900);
    // start-light indicator mirrors the gantry: 3 red lit, 2 dark
    for(let i=0;i<5;i++){
      const on=i<(c.startLights||0);
      if(on) ell(1096+i*34,HUD_Y+28,15,15,'rgba(232,50,30,.35)');
      ell(1096+i*34,HUD_Y+28,11,11,on?'#ff2d1e':'#2c3138','#fff6d6',2.5);
    }
    // RPM bar with redline, launch revs held
    txt('RPM',872,HUD_Y+54,13,'#fff6d6','left',900);
    rr(912,HUD_Y+44,300,12,6); ctx.fillStyle='rgba(255,246,214,.22)'; ctx.fill();
    rr(912,HUD_Y+44,300*Math.min(1,c.rpm||0),12,6);
    ctx.fillStyle=(c.rpm||0)>0.8?'#e8321e':'#ffd23f'; ctx.fill();
    txt('8,200',1224,HUD_Y+54,14,'#ffd23f','right',900);
    txt(c.panel[1],1058,HUD_Y+74,fitSize(c.panel[1],392,15),'#fff6d6','center',900);
    footer(); return;
  }
  // gaps with delta bars (bar length = seconds, capped at 0.3 s)
  txt('12 KARTS IN 2.8 S',852,HUD_Y+26,20,'#17301f','left');
  txt('▲ '+c.gapA,852,HUD_Y+58,fitSize('▲ '+c.gapA,112,17),'#1e7a34','left',900);
  rr(852,HUD_Y+62,110,5,2.5); ctx.fillStyle='rgba(30,122,52,.22)'; ctx.fill();
  rr(852,HUD_Y+62,110*Math.min(1,(c.gapAVal||0)/0.3),5,2.5); ctx.fillStyle='#1e7a34'; ctx.fill();
  txt('▼ '+c.gapB,852,HUD_Y+84,fitSize('▼ '+c.gapB,112,17),'#a31a0d','left',900);
  rr(852,HUD_Y+88,110,4,2); ctx.fillStyle='rgba(163,26,13,.22)'; ctx.fill();
  rr(852,HUD_Y+88,110*Math.min(1,(c.gapBVal||0)/0.3),4,2); ctx.fillStyle='#a31a0d'; ctx.fill();
  // harvest / item chip with charge bar
  rr(972,HUD_Y+36,136,50,10); ctx.fillStyle='#17301f'; ctx.fill();
  ctx.strokeStyle='#ffd23f'; ctx.lineWidth=3; ctx.stroke();
  chili(990,HUD_Y+58,0.30,0.45);
  txt(c.itemLabel||'+66 ARMED',1006,HUD_Y+60,fitSize(c.itemLabel||'+66 ARMED',96,15),'#ffd23f','left',900);
  rr(982,HUD_Y+70,116,8,4); ctx.fillStyle='rgba(255,246,214,.25)'; ctx.fill();
  rr(982,HUD_Y+70,116*Math.max(0,Math.min(1,c.charge||0)),8,4);
  ctx.fillStyle=(c.charge||0)>=1?'#58b531':'#ff8a1e'; ctx.fill();
  // shift lights above the chip, lit by rpm
  const rpm=c.rpm||0;
  // brake indicator (red, lit: braking 33 m early) + RPM shift lights
  ell(1052,HUD_Y+20,7,7,'#e8321e','#17301f',2);
  for(let i=0;i<5;i++){
    const lit=rpm>=(i+1)/5.6;
    ell(1072+i*15,HUD_Y+20,6,6,lit?(i<3?'#58b531':(i<4?'#ffd23f':'#e8321e')):'rgba(23,48,31,.20)',
        '#17301f',2);
  }
  // speed
  ctx.fillStyle='#17301f'; rr(1148,HUD_Y+10,112,26,6); ctx.fill();
  txt('GEAR '+c.gear,1204,HUD_Y+29,18,'#ffd23f','center',900);
  txt(String(c.speed),1196,HUD_Y+82,50,'#17301f','right');
  txt('KM/H',1204,HUD_Y+82,19,'#17301f','left',900);
  footer();
}

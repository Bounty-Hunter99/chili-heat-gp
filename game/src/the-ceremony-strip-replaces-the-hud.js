// the ceremony strip replaces the hud
/* result bottom: ceremony strip, NOT the race HUD (no speed/gear after the flag) */
function resultBottom(){
  ctx.fillStyle='#17301f';ctx.fillRect(0,HUD_Y,W,FOOT_Y-HUD_Y);
  ctx.fillStyle='#ffd23f';ctx.fillRect(0,HUD_Y,W,5);
  const cols=['#e8321e','#ffd23f','#58b531','#3ec6e0','#ff7a1a'];
  for(let i=0;i<46;i++){ctx.save();ctx.translate(18+(i*173)%1244,HUD_Y+14+(i*37)%66);
    ctx.rotate(i*0.8);ctx.fillStyle=cols[i%5]+'55';ctx.fillRect(-5,-2,10,4);ctx.restore();}
  // left: medal + placing
  ell(56,HUD_Y+46,33,33,'#ffd23f','#8a5a12',5);
  ell(56,HUD_Y+46,24,24,'#ffe27a','#c99700',2);
  txt('★',56,HUD_Y+57,30,'#8a5a12','center',900);
  txt('1ST',102,HUD_Y+44,42,'#fff6d6','left');
  txt('/12',102+ctx.measureText('1ST').width+8,HUD_Y+44,20,'#ffd23f','left',900);
  txt('EMBER · GOLD',102,HUD_Y+72,16,'#ffd23f','left',900);
  ctx.fillStyle='rgba(255,246,214,.35)';ctx.fillRect(272,HUD_Y+14,3,64);
  // centre: 3 ceremony stat cards, numbers locked to the board above
  const cards=[['WINNING TIME','2:41.08','PIP +0.10 · MAIZ +0.20'],
               ['BEST LAP','52.41 ★','LAP 3 · S1+S2+S3'],
               ['HARVEST TOTAL','+162','+42 +54 +66 · 33 M x 2']];
  cards.forEach((cd,i)=>{
    const bx=292+i*214,bw=200;
    rr(bx,HUD_Y+13,bw,66,10);ctx.fillStyle='#fff6d6';ctx.fill();
    ctx.strokeStyle='#8a5a12';ctx.lineWidth=3;ctx.stroke();
    txt(cd[0],bx+bw/2,HUD_Y+33,13,'#a31a0d','center',900);
    txt(cd[1],bx+bw/2,HUD_Y+60,29,'#17301f','center');
    txt(cd[2],bx+bw/2,HUD_Y+75,12,'#5a3a14','center',900);
  });
  // right: next-track call to action instead of gear/speed
  rr(946,HUD_Y+13,318,42,10);ctx.fillStyle='#e8321e';ctx.fill();
  ctx.strokeStyle='#ffd23f';ctx.lineWidth=3;ctx.stroke();
  txt('NEXT TRACK: VINEYARD →',1105,HUD_Y+41,20,'#fff6d6','center',900);
  txt('PRESS ENTER · 48 MEDALS TO CHASE',1105,HUD_Y+75,14,'#ffd23f','center',900);
  // ticker footer, podium order + multiplication, replaces the generic footer here
  ctx.fillStyle='#a31a0d';ctx.fillRect(0,FOOT_Y,W,H-FOOT_Y);
  txt('PODIUM 1 EMBER · 2 PIP +0.10 · 3 MAIZ +0.20   —   12 TRACKS x 2 WAYS x 4 WEATHERS x 8 KARTS = 768 RACES',
      W/2,FOOT_Y+22,fitSize('PODIUM 1 EMBER · 2 PIP +0.10 · 3 MAIZ +0.20   —   12 TRACKS x 2 WAYS x 4 WEATHERS x 8 KARTS = 768 RACES',1240,17,800),
      '#fff6d6','center',800);
}


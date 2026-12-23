// the harvest gate waits at the apex
/* v19: gate + ribbon + 33 M board only. Grandstand, terraces, bunting,
   foreground arch and banner deleted - they were the amburadul wok saw.
   Depth now comes from hills, road curve and rival scale alone. */
function coverDepthAndHarvestGate(curve,heroX){
  const mir=curve<0?-1:1;
  const t=S.t;
  const gate=proj(21,0.55*mir,curve,S.player.x);
  const gw=gate.half*1.04, gy=gate.y;
  ctx.strokeStyle='#7d1408'; ctx.lineCap='round';
  for(const sx of [-1,1]){
    ctx.lineWidth=9;
    ctx.beginPath(); ctx.moveTo(gate.x+sx*gw,gy+6);
    ctx.quadraticCurveTo(gate.x+sx*gw*0.94,gy-84,gate.x+sx*gw*0.62,gy-104); ctx.stroke();
    chili(gate.x+sx*gw,gy-26,0.5,sx*0.5);
  }
  ctx.lineWidth=9; ctx.strokeStyle='#e8321e';
  ctx.beginPath(); ctx.moveTo(gate.x-gw*0.64,gy-102);
  ctx.quadraticCurveTo(gate.x,gy-138,gate.x+gw*0.64,gy-102); ctx.stroke();
  ctx.lineWidth=3.5; ctx.strokeStyle='#ffd23f';
  ctx.beginPath(); ctx.moveTo(gate.x-gw*0.64,gy-102);
  ctx.quadraticCurveTo(gate.x,gy-138,gate.x+gw*0.64,gy-102); ctx.stroke();
  const hero={x:(heroX===undefined?500:heroX),y:HUD_Y-14};
  for(const [dx,col,wid] of [[-110,'rgba(255,122,26,.8)',15],[-110,'rgba(255,246,214,.9)',4.5],[86,'rgba(255,210,63,.8)',12]]){
    ctx.strokeStyle=col; ctx.lineWidth=wid; ctx.lineCap='round';
    ctx.beginPath(); ctx.moveTo(hero.x+dx,hero.y);
    ctx.bezierCurveTo(hero.x+dx-mir*24,hero.y-110,gate.x-mir*110,gy+40,gate.x-mir*48,gy-2);
    ctx.stroke();
  }
  for(let i=0;i<5;i++){
    const sx=hero.x-78+(i%2)*156+Math.sin(t*3+i)*6, sy=hero.y-8-i*12;
    ell(sx,sy,15-i*1.5,9-i*0.8,'rgba(255,246,214,.45)');
  }
  const bd=proj(2,1.02*mir,curve,S.player.x);
  ctx.fillStyle='#6e4212'; ctx.fillRect(bd.x-4,bd.y-60,8,60);
  rr(bd.x-50,bd.y-112,100,54,10); ctx.fillStyle='#ffd23f'; ctx.fill();
  ctx.strokeStyle='#17301f'; ctx.lineWidth=4; ctx.stroke();
  txt('33 M',bd.x,bd.y-84,29,'#a31a0d','center');
  txt('BRAKED HERE',bd.x,bd.y-65,12.5,'#17301f','center',900);
}

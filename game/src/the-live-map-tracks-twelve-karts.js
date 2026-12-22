// the-live-map-tracks-twelve-karts.js
function trackMap(){
  const x=1040,y=14,w=226,h=172;
  rr(x,y,w,h,12); ctx.fillStyle='rgba(255,246,214,.97)'; ctx.fill();
  ctx.strokeStyle='#17301f'; ctx.lineWidth=4; ctx.stroke();
  txt('LIVE MAP',x+14,y+24,15,'#a31a0d','left',900);
  txt('LAP '+(S.mode==='grid'?'1':S.mode==='finished'?'3':Math.min(3,S.player.lap))+'/3',x+w-14,y+24,15,'#17301f','right',900);
  // chili-shaped circuit loop: fat top, curving tip bottom-left
  const loop=()=>{ctx.beginPath();
    ctx.moveTo(x+56,y+122);
    ctx.bezierCurveTo(x+30,y+76,x+54,y+36,x+104,y+32);
    ctx.bezierCurveTo(x+154,y+28,x+196,y+52,x+190,y+86);
    ctx.bezierCurveTo(x+184,y+120,x+130,y+132,x+94,y+126);
    ctx.bezierCurveTo(x+74,y+123,x+62,y+128,x+56,y+122);
    ctx.closePath();};
  loop(); ctx.strokeStyle='#17301f'; ctx.lineWidth=15; ctx.lineJoin='round'; ctx.stroke();
  loop(); ctx.strokeStyle='#fff6d6'; ctx.lineWidth=3; ctx.setLineDash([7,7]); ctx.stroke(); ctx.setLineDash([]);
  // named corners on the loop
  const corners=[[x+104,y+32,'T1'],[x+188,y+66,'T4'],[x+120,y+130,'T6'],[x+44,y+96,'T8']];
  for(const [cx,cy,cl] of corners){ell(cx,cy,11,11,'#ffd23f','#17301f',2.5);
    txt(cl,cx,cy+4,11,'#17301f','center',900);}
  // start/finish checker
  for(let i=0;i<4;i++)for(let j=0;j<2;j++){
    ctx.fillStyle=(i+j)%2?'#17301f':'#fff6d6'; ctx.fillRect(x+40+i*8,y+110+j*8,8,8);}
  // live positions: YOU red, PIP purple ahead, MAIZ yellow behind (story-locked per scene)
  const you = S.mode==='grid'?[x+86,y+120]:S.mode==='finished'?[x+62,y+116]:
              SCENE==='item'?[x+150,y+38]:[x+158,y+48];
  const pip = S.mode==='grid'?[x+104,y+110]:S.mode==='finished'?[x+84,y+126]:
              SCENE==='item'?[x+176,y+56]:[x+186,y+88];
  const maiz= S.mode==='grid'?[x+70,y+100]:S.mode==='finished'?[x+106,y+128]:
              SCENE==='item'?[x+126,y+34]:[x+130,y+38];
  ell(maiz[0],maiz[1],7,7,'#f5b921','#fff6d6',2.5);
  ell(pip[0],pip[1],7.5,7.5,'#7b3fa0','#fff6d6',2.5);
  ell(you[0],you[1],10,10,'#e8321e','#fff6d6',3);
  txt('7',you[0],you[1]+4,11,'#fff6d6','center',900);
  // legend + race progress bar
  ell(x+18,y+148,6,6,'#e8321e','#17301f',2); txt('YOU',x+28,y+152,12,'#17301f','left',900);
  ell(x+76,y+148,6,6,'#7b3fa0','#17301f',2); txt('PIP',x+86,y+152,12,'#17301f','left',900);
  ell(x+128,y+148,6,6,'#f5b921','#17301f',2); txt('MAIZ',x+138,y+152,12,'#17301f','left',900);
  const prog=S.mode==='grid'?0.02:S.mode==='finished'?1:SCENE==='item'?0.55:0.86;
  rr(x+14,y+158,w-28,8,4); ctx.fillStyle='rgba(23,48,31,.18)'; ctx.fill();
  rr(x+14,y+158,(w-28)*prog,8,4); ctx.fillStyle='#e8321e'; ctx.fill();
}

// item boxes line the road
function itemBox(x,y,s,t){
  const bob = Math.sin(t*3+x*0.01)*5*s;
  ctx.save(); ctx.translate(x,y+bob);
  const g=ctx.createRadialGradient(0,0,4,0,0,58*s);
  g.addColorStop(0,'rgba(255,220,90,.85)'); g.addColorStop(1,'rgba(255,220,90,0)');
  ctx.fillStyle=g; ctx.beginPath(); ctx.arc(0,0,58*s,0,Math.PI*2); ctx.fill();
  rr(-34*s,-34*s,68*s,68*s,12*s); ctx.fillStyle='rgba(255,246,214,.92)'; ctx.fill();
  ctx.strokeStyle='#e8321e'; ctx.lineWidth=5*s; ctx.stroke();
  rr(-34*s,-34*s,68*s,20*s,10*s); ctx.fillStyle='#e8321e'; ctx.fill();
  chili(2*s,8*s,0.52*s,0.5);
  ctx.restore();
}


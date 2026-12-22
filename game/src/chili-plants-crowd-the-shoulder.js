// chili-plants-crowd-the-shoulder.js
function chiliPlant(x,y,s,flip,t){
  ctx.save(); ctx.translate(x,y); ctx.scale((flip?-1:1)*s,s);
  const sway = Math.sin(t*1.4+x*0.01)*3;
  ctx.strokeStyle='#2c7a1e'; ctx.lineWidth=11; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(0,0); ctx.quadraticCurveTo(8+sway,-90,2+sway,-168); ctx.stroke();
  // big leaves
  for(const [lx,ly,rot,ls] of [[-58,-120,-0.8,1],[62,-138,0.75,1.1],[-44,-178,-0.45,0.85],[48,-196,0.4,0.9],[0,-222,0,0.8]]){
    ctx.save(); ctx.translate(lx+sway,ly); ctx.rotate(rot); ctx.scale(ls,ls);
    ctx.beginPath(); ctx.moveTo(0,0);
    ctx.bezierCurveTo(52,-30,96,-16,118,14);
    ctx.bezierCurveTo(78,38,30,34,0,0); ctx.closePath();
    ctx.fillStyle='#3f9e2c'; ctx.fill(); ctx.strokeStyle='#1e5c14'; ctx.lineWidth=4; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(4,2); ctx.quadraticCurveTo(58,-6,112,12);
    ctx.strokeStyle='rgba(255,255,255,.4)'; ctx.lineWidth=4; ctx.stroke();
    ctx.restore();
  }
  chili(-34+sway,-96,0.72,0.5);
  chili(40+sway,-118,0.8,-0.4,'#f04a1d','#8f1f08');
  chili(2+sway,-168,0.66,0.15,'#ff7a1a','#9a3d05');
  ctx.restore();
}

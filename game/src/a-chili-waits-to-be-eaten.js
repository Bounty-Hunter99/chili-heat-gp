// a chili waits to be eaten
/* a single chili pepper, tip down-left, stem top-right */
function chili(x,y,s,rot,body,dark){
  ctx.save(); ctx.translate(x,y); ctx.rotate(rot||0); ctx.scale(s,s);
  ctx.beginPath();
  ctx.moveTo(6,-46);
  ctx.bezierCurveTo(34,-38, 40,-2, 24,30);
  ctx.bezierCurveTo(14,50, -8,62, -30,58);
  ctx.bezierCurveTo(-12,44, -2,26, -4,2);
  ctx.bezierCurveTo(-6,-24, -4,-40, 6,-46);
  ctx.closePath();
  ctx.fillStyle=body||'#e8321e'; ctx.fill();
  ctx.strokeStyle=dark||'#7d1408'; ctx.lineWidth=4; ctx.lineJoin='round'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(2,-34); ctx.bezierCurveTo(16,-24,18,4,8,30);
  ctx.strokeStyle='rgba(255,255,255,.55)'; ctx.lineWidth=6; ctx.lineCap='round'; ctx.stroke();
  // stem
  poly([[-2,-44],[16,-44],[26,-62],[12,-66],[4,-56],[-8,-60]],'#3f9e2c','#1e5c14',3.5);
  ctx.restore();
}

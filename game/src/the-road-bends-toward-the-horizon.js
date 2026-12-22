// the-road-bends-toward-the-horizon.js
/* projection: dz metres ahead, lane -1..1 across road */
const HORIZON = 292;
function proj(dz,lane,curve,playerX){
  const p = 1/(1+Math.max(0,dz)*0.058);
  const y = HORIZON + (HUD_Y+26-HORIZON)*p;
  const half = 34 + 486*p;
  const cx = 640 + curve*300*Math.pow(1-p,2) - (playerX||0)*190*p;
  return {x:cx+lane*half, y, p, half, cx};
}

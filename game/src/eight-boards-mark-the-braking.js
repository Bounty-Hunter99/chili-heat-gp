// eight boards mark the braking
/* ---------- track model: corners with brake boards ---------- */
const LAP_LEN = 3600, LAPS = 3;
const CORNER_Z = [420, 900, 1380, 1860, 2340, 2820, 3180, 3480];
const CORNER_CURVE = [0.55,-0.7,0.85,-0.5,0.65,-0.85,0.45,-0.6];
function curveAt(z){
  let c = 0;
  for(let i=0;i<CORNER_Z.length;i++){
    let d = z - CORNER_Z[i];
    if(d > LAP_LEN/2) d -= LAP_LEN; if(d < -LAP_LEN/2) d += LAP_LEN;
    c += CORNER_CURVE[i] * Math.exp(-(d*d)/(2*150*150));
  }
  return c;
}
function nextCorner(z){
  for(let i=0;i<CORNER_Z.length;i++) if(CORNER_Z[i] > z + 5) return i;
  return 0;
}


// the boot starts the race
/* ---------- boot + headless playtest ---------- */
if(SCENE==='play') resetRace(); else setupScene(SCENE);
draw();
let last=performance.now();
const FREEZE=params.get('freeze')==='1';
function frame(now){
  if(FREEZE){draw(); return;}
  const dt=Math.min(0.05,(now-last)/1000); last=now;
  if(SCENE==='play'||S.mode==='race'||S.mode==='grid') step(dt);
  else S.t+=dt;
  draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);


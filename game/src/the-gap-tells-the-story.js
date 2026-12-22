// the gap tells the story
function playerPos(){
  let p = 1;
  for(const r of S.rivals) if(r.dist > S.player.dist) p++;
  return p;
}
function gaps(){
  const sorted = S.rivals.slice().sort((a,b)=>b.dist-a.dist);
  const ahead = sorted.filter(r=>r.dist>S.player.dist).pop();
  const behind = sorted.filter(r=>r.dist<=S.player.dist)[0];
  const fmt = r => r ? Math.abs(r.dist-S.player.dist)/Math.max(28,S.player.speed/3.6) : 0;
  return {ahead, behind, aheadS:fmt(ahead), behindS:fmt(behind)};
}


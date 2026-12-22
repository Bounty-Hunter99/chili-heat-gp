// metre-boards-count-down-to-braking.js
/* brake tape: metre boards counting down to the brake board, in-world on the shoulder */
function drawBrakeTape(curve,dist,playerX,toBoard){
  if(toBoard===undefined||toBoard<0||toBoard>70) return;
  for(const remain of [toBoard]){
    const dz=toBoard-remain, pr=proj(dz,-1.08,curve,playerX);
    pr.x=Math.max(58,Math.min(W-58,pr.x));
    const s=Math.min(0.92,Math.max(0.34,pr.p*1.3)), bw=64*s, bh=34*s;
    ctx.fillStyle='#6e4212'; ctx.fillRect(pr.x-2.5*s,pr.y-bh,5*s,bh);
    rr(pr.x-bw/2,pr.y-bh-30*s,bw,32*s,5*s);
    ctx.fillStyle=remain===0?'#e8321e':'#ffd23f'; ctx.fill();
    ctx.strokeStyle='#17301f'; ctx.lineWidth=3*s; ctx.stroke();
    txt(remain===0?'BOARD':String(Math.round(remain))+' M',pr.x,pr.y-bh-8*s,
        (remain===0?15:19)*s,remain===0?'#fff6d6':'#17301f','center',900);
  }
}

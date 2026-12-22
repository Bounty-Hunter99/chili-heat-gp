// confetti-falls-on-the-winner.js
function confettiDraw(t){
  const cols=['#e8321e','#ffd23f','#58b531','#3ec6e0','#ff7a1a','#fff6d6'];
  for(let i=0;i<150;i++){
    const seed=i*137.5;
    const x=(seed*7.3)%W, y=168+(((seed*3.1)+(t*90*(0.6+(i%5)*0.14)))%(HUD_Y-138));
    ctx.save(); ctx.translate(x,y); ctx.rotate(seed+t*(2+(i%4)));
    ctx.fillStyle=cols[i%cols.length]; ctx.fillRect(-7,-3,14,6); ctx.restore();
  }
}

// the-sun-hangs-over-the-hills.js
/* v19: warm dusk gradient, sun, clouds, 3 hill layers. Balloon, water
   tower, farmhouse, windmill, birds and sun rays deleted (clutter). */
function skyAndHills(t,curve){
  const g=ctx.createLinearGradient(0,0,0,340);
  g.addColorStop(0,'#7ec8e3'); g.addColorStop(0.5,'#cfe8c0');
  g.addColorStop(0.82,'#ffe3a3'); g.addColorStop(1,'#ffcf87');
  ctx.fillStyle=g; ctx.fillRect(0,0,W,340);
  ell(640+curve*60,308,118,118,'rgba(255,182,39,.35)');
  ell(640+curve*60,308,88,88,'#ffb627');
  ell(640+curve*60,308,66,66,'#ffc94d');
  cloud(250,70,0.9); cloud(905,62,0.85); cloud(1150,126,0.6);
  const hill=(base,amp,color,ph)=>{
    ctx.beginPath(); ctx.moveTo(0,base);
    for(let x=0;x<=W;x+=40) ctx.lineTo(x, base-Math.abs(Math.sin(x*0.004+ph))*amp-Math.sin(x*0.011+ph)*12);
    ctx.lineTo(W,360); ctx.lineTo(0,360); ctx.closePath(); ctx.fillStyle=color; ctx.fill();
  };
  hill(330,92,'#8fce7d',0.4);
  hill(340,64,'#5db35f',2.1);
  hill(352,40,'#3f9150',4.0);
}

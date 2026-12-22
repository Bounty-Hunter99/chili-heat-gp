// speed-lines-sell-the-harvest.js
function speedLines(t,strength){
  ctx.strokeStyle='rgba(255,255,255,.75)'; ctx.lineCap='round';
  for(let i=0;i<26;i++){
    const a=(i/26)*Math.PI*2 + Math.sin(t*2+i)*0.05;
    const r0=300+((i*67)%130), len=(46+((i*41)%70))*strength;
    const cx=640, cy=430;
    ctx.lineWidth=3+((i*13)%4);
    ctx.beginPath();
    ctx.moveTo(cx+Math.cos(a)*r0, cy+Math.sin(a)*r0*0.62);
    ctx.lineTo(cx+Math.cos(a)*(r0+len), cy+Math.sin(a)*(r0+len)*0.62);
    ctx.stroke();
  }
}

// asphalt-carries-the-brake-band.js
function drawRoad(curve,dist,playerX,brakeBand){
  // fields
  const fg=ctx.createLinearGradient(0,HORIZON,0,HUD_Y+26);
  fg.addColorStop(0,'#69b84f'); fg.addColorStop(1,'#3e8f35');
  ctx.fillStyle=fg; ctx.fillRect(0,HORIZON,W,HUD_Y+26-HORIZON);
  // crop rows converging
  ctx.strokeStyle='rgba(24,74,16,.5)'; ctx.lineWidth=5;
  for(let i=-7;i<=7;i++){
    if(Math.abs(i)<2) continue;
    const a=proj(0,i*0.62,curve,playerX), b=proj(240,i*0.62,curve,playerX);
    ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
  }
  // irrigation arcs + crop speckle so fields read cultivated, not flat
  ctx.strokeStyle='rgba(120,200,230,.5)'; ctx.lineWidth=3; ctx.lineCap='round';
  for(const [ix,iy,ir] of [[210,470,120],[1080,455,130],[150,392,74],[1140,388,80]]){
    ctx.beginPath(); ctx.arc(ix,iy,ir,Math.PI*1.08,Math.PI*1.72); ctx.stroke();
    ctx.beginPath(); ctx.arc(ix,iy,ir*0.72,Math.PI*1.12,Math.PI*1.68); ctx.stroke();
  }
  for(let i=0;i<90;i++){
    const fx=(i*149)%W, fy=HORIZON+18+((i*83)%(HUD_Y-HORIZON-30));
    const pr=proj(Math.max(0,(HUD_Y+26-fy)*0.55),0,curve,playerX);
    if(Math.abs(fx-pr.cx)<pr.half*1.22) continue;
    ell(fx,fy,3.2,2.2,i%4?'rgba(24,74,16,.55)':'rgba(232,50,30,.8)');
  }
  // road strips far -> near
  const steps=42;
  for(let i=steps;i>=0;i--){
    const dz0=i*7, dz1=dz0+7.4;
    const a=proj(dz0,0,curve,playerX), b=proj(dz1,0,curve,playerX);
    const segIdx=Math.floor((dist+dz0)/14);
    // dirt verge, then red/white shoulder
    poly([[a.cx-a.half*1.3,a.y],[a.cx+a.half*1.3,a.y],[b.cx+b.half*1.3,b.y],[b.cx-b.half*1.3,b.y]],
      segIdx%2?'#c99a55':'#d9ac68');
    poly([[a.cx-a.half*1.14,a.y],[a.cx+a.half*1.14,a.y],[b.cx+b.half*1.14,b.y],[b.cx-b.half*1.14,b.y]],
      segIdx%2?'#e8321e':'#fff6d6');
    // asphalt with litho banding
    poly([[a.cx-a.half,a.y],[a.cx+a.half,a.y],[b.cx+b.half,b.y],[b.cx-b.half,b.y]],
      segIdx%2?'#3c4652':'#434f5c');
    // brake zone paint
    if(brakeBand && dist+dz0>=brakeBand[0] && dist+dz0<brakeBand[1]){
      poly([[a.cx-a.half*0.97,a.y],[a.cx+a.half*0.97,a.y],[b.cx+b.half*0.97,b.y],[b.cx-b.half*0.97,b.y]],
        'rgba(255,210,63,.3)');
    }
    // rubbered-in tire marks following the racing line
    if(segIdx%3!==0){
      for(const lane of [-0.52,0.52]){
        const ta=proj(dz0,lane,curve,playerX), tb=proj(dz1,lane,curve,playerX);
        ctx.strokeStyle='rgba(16,20,26,.4)'; ctx.lineWidth=Math.max(1.2,9*a.p); ctx.lineCap='round';
        ctx.beginPath(); ctx.moveTo(ta.x,ta.y); ctx.lineTo(tb.x,tb.y); ctx.stroke();
      }
    }
    if(segIdx%4===0) for(const lane of [-0.97,0.97]){
      const rp=proj(dz0,lane,curve,playerX);
      ell(rp.x,rp.y,Math.max(1.4,4.4*a.p),Math.max(1,2.6*a.p),'#ffd23f');
    }
    // lane dashes
    if(segIdx%2===0){
      for(const lane of [-0.34,0.34]){
        const la=proj(dz0,lane,curve,playerX), lb=proj(dz1,lane,curve,playerX);
        ctx.strokeStyle='rgba(255,246,214,.9)'; ctx.lineWidth=Math.max(1.4,7*a.p);
        ctx.beginPath(); ctx.moveTo(la.x,la.y); ctx.lineTo(lb.x,lb.y); ctx.stroke();
      }
    }
  }
  // start/finish checkers when crossing line is in view
  const lapPos=((dist%LAP_LEN)+LAP_LEN)%LAP_LEN;
  const dzLine=(LAP_LEN-lapPos)%LAP_LEN;
  if(dzLine<130){
    const a=proj(dzLine,0,curve,playerX), b=proj(dzLine+7,0,curve,playerX);
    for(let rI=0;rI<2;rI++)for(let cI=0;cI<10;cI++){
      const l0=-1+cI*0.2, l1=l0+0.2;
      const p0=proj(dzLine+rI*3.5,l0,curve,playerX), p1=proj(dzLine+rI*3.5,l1,curve,playerX);
      const p2=proj(dzLine+(rI+1)*3.5,l1,curve,playerX), p3=proj(dzLine+(rI+1)*3.5,l0,curve,playerX);
      poly([[p0.x,p0.y],[p1.x,p1.y],[p2.x,p2.y],[p3.x,p3.y]],(rI+cI)%2?'#17301f':'#fff6d6');
    }
  }
}

// twelve karts wait for lights out
/* v20 grid fix (wok: "Ini benerin" on the v19 grid). What was broken:
   rows only 26-54 px apart under ~190 px tall karts, so the field
   stacked into a totem and spoilers/names hid behind each other; the
   start lights floated with no gantry; LIGHTS OUT IN 3 was printed
   twice; slot boxes spilled onto the grass; the checker line sat huge
   under the front row; grid order had no story.
   Fix: karts placed by the road projection itself (dz rows, lane
   +-0.5), so scale/spacing/slots all agree with the asphalt; grid
   order tells the race story - EMBER 12TH with PIP directly ahead
   (33 m vs 12 m at the first board), MAIZ beside PIP; lights hang
   from a real gantry truss; one LIGHTS OUT line only; start line
   ahead of pole, small at the horizon; low grandstands fill the
   horizon instead of floating chili plants. */
function drawGrid(){
  const t=S.t, curve=0.08;
  skyAndHills(t,curve);
  const dg=ctx.createLinearGradient(0,0,0,HUD_Y);
  dg.addColorStop(0,'rgba(43,26,77,.50)');dg.addColorStop(0.45,'rgba(163,26,13,.24)');
  dg.addColorStop(0.75,'rgba(255,138,61,.14)');dg.addColorStop(1,'rgba(23,48,31,.08)');
  ctx.fillStyle=dg;ctx.fillRect(0,0,W,HUD_Y);
  for(const side of [-1,1]){
    const gx=side<0?172:868, gw=240;
    poly([[gx,318],[gx+gw,318],[gx+gw-26,262],[gx+26,262]],'rgba(23,48,31,.88)');
    poly([[gx+14,262],[gx+gw-14,262],[gx+gw-40,238],[gx+40,238]],'rgba(125,20,8,.92)');
    for(let r=0;r<3;r++)for(let i=0;i<26;i++)
      ell(gx+24+i*7.7+(r%2)*4,282+r*13,3.1,3.1,
        ['#ffd23f','#fff6d6','#ff8a5c','#7dd3fc'][(i+r*2)%4]);
    txt(side<0?'1 SOFT HEAT +6%':'2 HARD SMOKE -2%',gx+gw/2,254,15,'#fff6d6','center',900);
  }
  drawRoad(curve,LAP_LEN-96,0,null);
  const rows=[
    {dz:2, left:'EMBER', right:'SOL',  lp:12, rp:11},
    {dz:22,left:'PIP',   right:'MAIZ', lp:10, rp:9},
    {dz:44,left:'LIMA',  right:'ZANA', lp:8,  rp:7},
    {dz:68,left:'CEBO',  right:'TOMA', lp:6,  rp:5},
    {dz:94,left:'VERDE', right:'ROJA', lp:4,  rp:3},
    {dz:122,left:'AJO',   right:'LUNA', lp:2,  rp:1}];
  for(const row of rows)for(const lane of [-0.5,0.5]){
    const a=proj(Math.max(0.6,row.dz-3.2),lane,curve,0), b=proj(row.dz+6.5,lane,curve,0);
    const wa=a.half*0.40, wb=b.half*0.40;
    poly([[a.x-wa,a.y],[a.x+wa,a.y],[b.x+wb,b.y],[b.x-wb,b.y]],
      'rgba(255,246,214,.13)','rgba(255,246,214,.85)',Math.max(1.6,4*a.p));
    const pos=lane<0?row.lp:row.rp;
    txt(String(pos),lane<0?a.x+wa-34*a.p:a.x-wa+34*a.p,b.y+18*a.p,Math.max(11,26*a.p),
      pos===12?'#ffd23f':'#fff6d6','center',900,'rgba(23,48,31,.85)',3);
  }
  const typeOf={EMBER:0,PIP:1,MAIZ:2,LIMA:3,ZANA:4,CEBO:5,TOMA:6,AJO:7,ROJA:0,VERDE:3,SOL:2,LUNA:5};
  [...rows].reverse().forEach((row,ri)=>{
    for(const [lane,name] of [[-0.5,row.left],[0.5,row.right]]){
      const pr=proj(row.dz,lane,curve,0);
      kart(pr.x,pr.y,30+210*pr.p,typeOf[name],
        {t,phase:ri*1.3+(lane>0?0.7:0),name,plate:RACER_IDENTITY[name].plate});
    }
  });
  for(const side of [-1,1]){
    const bx=side<0?86:1194;
    for(let i=0;i<3;i++){
      rr(bx-42,HUD_Y-34-i*27,84,26,9);ctx.fillStyle=i===1?'#e8321e':'#23282e';ctx.fill();
      ctx.strokeStyle='#0c0e11';ctx.lineWidth=3.5;ctx.stroke();
      ctx.strokeStyle='rgba(255,246,214,.55)';ctx.lineWidth=3;
      for(let k=-2;k<=2;k++){ctx.beginPath();ctx.moveTo(bx+k*15,HUD_Y-31-i*27);ctx.lineTo(bx+k*15-5,HUD_Y-11-i*27);ctx.stroke();}
    }
  }
  for(const side of [-1,1]){
    const px=side<0?118:1162;
    ctx.fillStyle='#23282e';ctx.fillRect(px-9,64,18,252);
    ctx.fillStyle='rgba(255,246,214,.25)';ctx.fillRect(px-9,64,5,252);
    for(let i=0;i<5;i++){ctx.strokeStyle='rgba(255,246,214,.5)';ctx.lineWidth=3;
      ctx.beginPath();ctx.moveTo(px-9,96+i*48);ctx.lineTo(px+9,120+i*48);ctx.stroke();}
  }
  rr(109,52,1062,30,8);ctx.fillStyle='#17301f';ctx.fill();
  ctx.strokeStyle='#fff6d6';ctx.lineWidth=3;ctx.stroke();
  txt('EMBER ROW',640,73,19,'#ffd23f','center',900);
  rr(470,92,340,78,14);ctx.fillStyle='rgba(20,23,27,.97)';ctx.fill();
  ctx.strokeStyle='#fff6d6';ctx.lineWidth=4;ctx.stroke();
  for(let i=0;i<5;i++){
    const on=i<3;
    if(on)ell(530+i*55,131,27,27,'rgba(232,50,30,.35)');
    ell(530+i*55,131,21,21,on?'#e8321e':'#3a3f45',on?'#fff6d6':'#222',3);
  }
  topStrip('GRID START \u00b7 START LAST, HARVEST FIRST','LAP 1/3');
  bottomHUD({pos:'12TH',posW:118,posSub:'/12',lap:'LAP 1/3',lapSub:'GRID START',
    leftFoot:'START LAST. HARVEST FIRST.',
    mid1:'PIP IS RIGHT AHEAD \u00b7 FIRST BOARD IS THE RACE',
    mid2:'BRAKE 33 M EARLY x 2 = +66 KM/H',
    mid3:'ARROWS / WASD DRIVE \u00b7 SPACE BRAKE / EAT CHILI',
    lapNum:1,panel:['LIGHTS OUT IN 3','REACTION TARGET 0.18 S \u00b7 RPM 8,200','TYRES 1 SOFT HEAT \u00b7 2 HARD SMOKE']});
}

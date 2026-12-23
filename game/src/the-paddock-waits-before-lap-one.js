// the paddock waits before lap one
/* v18 recompose: night garage, hanging lamps, dawn door on the LEFT,
   atlas board centre, chalkboard telemetry right, and the tyre refit as
   two physical tyre stacks in the foreground with their costs on tags -
   the decision is a thing in the room, not a floating panel.
   Locked: 12 tracks/96 corners/1536 races, 8 karts, 4 weathers,
   telemetry bars, bias 58/42, item boxes +66, SOFT +6% 92C vs HARD -2% 78C. */
function drawPaddock2D(){
  const t=S.t;
  // night workshop wall
  const wg=ctx.createLinearGradient(0,0,0,HUD_Y);
  wg.addColorStop(0,'#1d2440');wg.addColorStop(0.55,'#33264a');wg.addColorStop(1,'#241a33');
  ctx.fillStyle=wg;ctx.fillRect(0,0,W,HUD_Y);
  ctx.strokeStyle='rgba(255,246,214,.08)';ctx.lineWidth=3;
  for(let y=64;y<HUD_Y;y+=64){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
  for(let x=80;x<W;x+=160){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,HUD_Y);ctx.stroke();}
  // hanging lamps with light cones
  for(const lx of [210,640,1070]){
    ctx.strokeStyle='#14101f';ctx.lineWidth=5;
    ctx.beginPath();ctx.moveTo(lx,0);ctx.lineTo(lx,58);ctx.stroke();
    poly([[lx-34,86],[lx+34,86],[lx+16,54],[lx-16,54]],'#17301f','#ffd23f',3);
    ell(lx,88,15,11,'#fff3b0','#e8b921',2);
    poly([[lx-30,92],[lx+30,92],[lx+190,540],[lx-190,540]],'rgba(255,243,176,.10)');
  }
  // open roller door LEFT: dawn track outside (cover is day, grid dusk, here dawn)
  ctx.fillStyle='#14101f';ctx.fillRect(16,96,292,426);
  const dg=ctx.createLinearGradient(0,106,0,522);
  dg.addColorStop(0,'#3ec6e0');dg.addColorStop(0.45,'#ffb627');dg.addColorStop(0.78,'#ff8a3d');dg.addColorStop(1,'#3e8f35');
  ctx.fillStyle=dg;ctx.fillRect(26,106,272,406);
  ell(162,330,48,48,'#fff3b0');ell(162,330,48,48,null,'#e07b12',4);
  poly([[26,512],[116,392],[208,392],[298,512]],'#3c4652');
  ctx.strokeStyle='rgba(255,246,214,.9)';ctx.lineWidth=5;ctx.setLineDash([16,14]);
  ctx.beginPath();ctx.moveTo(162,512);ctx.lineTo(162,396);ctx.stroke();ctx.setLineDash([]);
  for(let i=0;i<7;i++){chili(44+i*8,430+i*11,0.20,0.4);chili(280-i*8,430+i*11,0.20,-0.4);}
  ctx.fillStyle='#5b6b7a';
  for(let i=0;i<5;i++)ctx.fillRect(16,96+i*17,292,12);
  ctx.strokeStyle='#14101f';ctx.lineWidth=8;ctx.strokeRect(16,96,292,426);
  txt('EMBER ROW \u00b7 DAWN',162,548,16,'#ffd23f','center',900);
  // atlas board centre: multiplication drawn, 12 different layouts, bigger
  rr(332,84,424,244,12);ctx.fillStyle='rgba(255,246,214,.97)';ctx.fill();
  ctx.strokeStyle='#17301f';ctx.lineWidth=4;ctx.stroke();
  txt('12 TRACKS \u00b7 96 CORNERS \u00b7 '+RACES+' RACES',544,112,17,'#a31a0d','center');
  for(let i=0;i<12;i++){
    const lay=TRACK_LAYOUTS[i];
    const ax=386+(i%4)*106, ay=140+Math.floor(i/4)*52;
    const P=lay.pts.map(p=>[ax+p[0]*38, ay+p[1]*30]);
    ctx.beginPath();
    if(lay.angular){
      ctx.moveTo(P[0][0],P[0][1]);
      for(let j=1;j<P.length;j++)ctx.lineTo(P[j][0],P[j][1]);
      ctx.closePath();
    }else{
      const mid=j=>[(P[j][0]+P[(j+1)%P.length][0])/2,(P[j][1]+P[(j+1)%P.length][1])/2];
      let m=mid(P.length-1);ctx.moveTo(m[0],m[1]);
      for(let j=0;j<P.length;j++){const n=mid(j);ctx.quadraticCurveTo(P[j][0],P[j][1],n[0],n[1]);}
      ctx.closePath();
    }
    ctx.strokeStyle=lay.color;ctx.lineWidth=i===0?5:3.6;ctx.lineJoin='round';ctx.stroke();
    if(i===9)ell(ax,ay,4.5,4.5,'#3ec6e0','#17301f',1.5);
    ell(P[0][0],P[0][1],3.6,3.6,'#fff6d6','#17301f',2);
    txt(lay.short,ax,ay+30,10,'#17301f','center',900);
  }
  KART_TYPES.forEach((kt,i)=>{
    const kx=360+i*24, ky=292;
    rr(kx-14,ky-9,28,11,4);ctx.fillStyle=kt.body;ctx.fill();
    ctx.strokeStyle='rgba(23,48,31,.6)';ctx.lineWidth=1.5;ctx.stroke();
    ell(kx-8,ky+4,5,5,'#1d2126');ell(kx+9,ky+4,5,5,'#1d2126');
  });
  txt('8 KARTS',352,314,11,'#17301f','left',900);
  WEATHERS.forEach((wth,i)=>{
    const wx2=592+i*26;
    ell(wx2,290,11,11,['#ffd23f','#3ec6e0','#8fd8e8','#ff8a5c'][i],'#17301f',2);
    txt(wth.name[0],wx2,295,11,'#17301f','center',900);
  });
  txt('4 WEATHERS',684,295,10,'#17301f','left',900);
  // chalkboard telemetry right: pit wall data, hand-written class
  rr(780,84,476,244,12);ctx.fillStyle='rgba(20,38,30,.97)';ctx.fill();
  ctx.strokeStyle='#8a5a2b';ctx.lineWidth=6;ctx.stroke();
  txt('PIT WALL \u00b7 CHALKBOARD',1018,116,20,'#ffd23f','center',900);
  for(let cI=0;cI<4;cI++){
    const tx=848+cI*62;
    ell(tx,152,21,21,'#1d2126','#fff6d6',3);ell(tx,152,9,9,'#f3ead8','#0c0e11',2);
    ell(tx,196,17,17,'#c8d2da','#6e7a84',3);ell(tx,196,6,6,'#3a3f45');
    for(let hI=0;hI<5;hI++)ell(tx+Math.cos(hI*1.26)*11,196+Math.sin(hI*1.26)*11,2.2,2.2,'#6e7a84');
  }
  txt('SPARES \u00b7 BRAKES',941,228,12,'#fff6d6','center',900);
  txt('TIRES '+TYRE_COMPOUNDS[S.player.tyre||0].temp+'\u00b0C \u00b7 BIAS '+BRAKE_BIAS+'/'+(100-BRAKE_BIAS),
      941,250,15,'#ffd23f','center',900);
  TIRE_TELEMETRY.forEach((tt,i)=>{
    const bx=800+(i%2)*128, by=262+Math.floor(i/2)*34;
    rr(bx,by,120,28,7);ctx.fillStyle='rgba(255,246,214,.12)';ctx.fill();
    ctx.strokeStyle='rgba(255,210,63,.65)';ctx.lineWidth=2;ctx.stroke();
    ell(bx+16,by+14,9,9,'#1d2126','#fff6d6',2);
    txt(tt.pos+' '+tt.bar+' BAR',bx+28,by+19,12,'#fff6d6','left',900);
  });
  for(let i=0;i<3;i++)itemBox(1120+i*52,168,0.52,t+i);
  txt('ITEM BOXES +66',1172,214,13,'#fff6d6','center',900);
  txt('BRAKE 33 M EARLY',1172,262,16,'#ffd23f','center',900);
  txt('\u2192 HARVEST +66',1172,286,16,'#9fe870','center',900);
  // floor + lift, kart bigger and lower, mechanics working
  ctx.fillStyle='#262b31';ctx.fillRect(0,522,W,HUD_Y-522);
  ctx.strokeStyle='rgba(255,255,255,.14)';ctx.lineWidth=3;
  for(let x=0;x<W;x+=128){ctx.beginPath();ctx.moveTo(x,522);ctx.lineTo(x-60,HUD_Y);ctx.stroke();}
  rr(400,540,560,26,8);ctx.fillStyle='#e8b921';ctx.fill();ctx.strokeStyle='#17301f';ctx.lineWidth=4;ctx.stroke();
  for(const lx of [462,838])poly([[lx,540],[lx+34,540],[lx+58,HUD_Y],[lx-24,HUD_Y]],'#8a5a2b','#54371e',3);
  txt('LIFT 7',680,559,17,'#17301f','center',900);
  kartSide(702,536,0.84);
  mechanic(372,592,0.86,'#3ec6e0','#8a5a3b',false,'wrench');
  mechanic(988,592,0.86,'#58b531','#f2b183',true,'clip');
  // physical tyre-stack decision, foreground corners with cost tags
  const tyreStack=(cx,ty,chosen)=>{
    for(let i=0;i<3;i++){
      ell(cx,566-i*36,54,25,i%2?'#fff6d6':ty.stack,'#17301f',4);
      ell(cx,560-i*36,25,11,'#262b31');
    }
    rr(cx-104,404,208,64,10);ctx.fillStyle=chosen?'#e8321e':'#fff6d6';ctx.fill();
    ctx.strokeStyle=chosen?'#ffd23f':'#17301f';ctx.lineWidth=chosen?4:3;ctx.stroke();
    txt(ty.tag,cx,430,fitSize(ty.tag,196,19),chosen?'#ffffff':'#17301f','center',900);
    txt(ty.cost,cx,454,fitSize(ty.cost,196,14),chosen?'#ffe9b8':'#a31a0d','center',900);
    if(chosen){rr(cx-52,376,104,22,11);ctx.fillStyle='#17301f';ctx.fill();ctx.strokeStyle='#9fe870';ctx.lineWidth=2;ctx.stroke();txt('\u2713 FITTED',cx,392,13,'#9fe870','center',900);}
  };
  tyreStack(150,{stack:'#e8321e',tag:'1 SOFT HEAT',cost:'GRIP +6% \u00b7 92\u00b0C \u00b7 FAST WEAR'},(S.player.tyre||0)===0);
  tyreStack(1130,{stack:'#5b6b7a',tag:'2 HARD SMOKE',cost:'GRIP -2% \u00b7 78\u00b0C \u00b7 LASTS 3 LAPS'},(S.player.tyre||0)===1);
  rr(22,18,520,42,21);ctx.fillStyle='rgba(23,48,31,.94)';ctx.fill();
  ctx.strokeStyle='#ffd23f';ctx.lineWidth=3;ctx.stroke();
  txt('PADDOCK \u00b7 BEFORE LAP 1 \u00b7 REFIT: PICK 1 OR 2',42,46,20,'#ffd23f','left',900);
  bottomHUD({pos:'12TH',posW:118,posSub:'/12',lap:'LAP 1/3',lapSub:'REFIT CHOICE',
    leftFoot:'START LAST. HARVEST FIRST.',
    mid1:'THE KART YOU BUILD IS THE BRAKE YOU GET',
    mid2:'33 M EARLY x 2 = +66 KM/H',
    mid3:'1 SOFT HEAT GRIP +6% \u00b7 2 HARD SMOKE GRIP -2%, LASTS 3 LAPS',
    lapNum:1,panel:['REFIT: PICK 1 OR 2','1 SOFT HEAT \u00b7 GRIP +6% \u00b7 92\u00b0C','2 HARD SMOKE \u00b7 GRIP -2% \u00b7 78\u00b0C']});
}

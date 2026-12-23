// the podium fills half the frame
function drawPodiumHalf(){
  // LEFT HALF (0..640): full podium ceremony, people big on steps
  const x=0,w=640;
  const g=ctx.createLinearGradient(0,0,0,HUD_Y);
  g.addColorStop(0,'#2b1a4d');g.addColorStop(0.45,'#a31a0d');g.addColorStop(0.78,'#ff8a3d');g.addColorStop(1,'#ffd98a');
  ctx.fillStyle=g;ctx.fillRect(x,0,w,HUD_Y);
  ctx.save();ctx.beginPath();ctx.rect(x,0,w,HUD_Y);ctx.clip();
  ell(320,300,150,150,'rgba(255,201,77,.45)');
  ell(320,300,105,105,'rgba(255,217,138,.65)');
  // distant chili-field hills + crowd silhouettes
  poly([[0,470],[120,420],[260,458],[400,414],[540,452],[640,424],[640,596],[0,596]],'rgba(23,48,31,.55)');
  for(let i=0;i<26;i++){const cx=14+i*25,cy=552+((i*37)%22);
    ell(cx,cy,11,13,'rgba(23,48,31,.85)');ell(cx,cy+24,15,12,'rgba(23,48,31,.85)');}
  // bunting across the top
  const bunt=['#e8321e','#ffd23f','#58b531','#3ec6e0','#7b3fa0','#f97316'];
  ctx.strokeStyle='#fff6d6';ctx.lineWidth=3;
  for(const [sx,ex,sag] of [[-10,330,64],[310,650,64]]){
    ctx.beginPath();ctx.moveTo(sx,26);ctx.quadraticCurveTo((sx+ex)/2,sag,ex,26);ctx.stroke();
    for(let i=0;i<7;i++){const bx=sx+34+i*44,by=30+Math.sin((i+1)/8*Math.PI)*26;
      poly([[bx-15,by],[bx+15,by],[bx,by+28]],bunt[i%6],'rgba(23,48,31,.5)',2);}
  }
  for(let i=0;i<70;i++){const cx=16+(i*83)%608,cy=70+(i*53)%330;
    ctx.save();ctx.translate(cx,cy);ctx.rotate(i*0.7);
    ctx.fillStyle=bunt[i%6];ctx.fillRect(-5,-2.5,10,5);ctx.restore();}
  ctx.restore();
  // v18 stadium: arch + floodlights + crowd tiers behind the steps
  ctx.strokeStyle='#fff6d6';ctx.lineWidth=10;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(36,470);ctx.quadraticCurveTo(320,60,604,470);ctx.stroke();
  ctx.strokeStyle='#e8321e';ctx.lineWidth=4;
  ctx.beginPath();ctx.moveTo(36,470);ctx.quadraticCurveTo(320,60,604,470);ctx.stroke();
  for(const fx of [58,582]){
    ctx.strokeStyle='#2b1d12';ctx.lineWidth=7;
    ctx.beginPath();ctx.moveTo(fx,470);ctx.lineTo(fx,210);ctx.stroke();
    rr(fx-34,168,68,30,7);ctx.fillStyle='#14171b';ctx.fill();
    ctx.strokeStyle='#ffd23f';ctx.lineWidth=3;ctx.stroke();
    for(let i=0;i<3;i++)ell(fx-19+i*19,183,8,8,'#fff3b0','#e8b921',2);
    poly([[fx-30,198],[fx+30,198],[fx+(fx<320?210:-210),520],[fx+(fx<320?-40:40),520]],
      'rgba(255,243,176,.12)');
  }
  for(let tier=0;tier<3;tier++){
    const ty=452+tier*34;
    ctx.fillStyle='rgba(23,48,31,'+(0.35+tier*0.18)+')';ctx.fillRect(0,ty,640,30);
    for(let i=0;i<24;i++){const cx=16+i*27+((tier*13)%9);
      ell(cx,ty+13,7,8,['#e8321e','#ffd23f','#3ec6e0','#7b3fa0','#58b531','#ff7a1a'][(i+tier*3)%6]);
      ell(cx,ty+4,4.5,4.5,'#f2c79b');}
  }
  rr(150,58,340,54,27);ctx.fillStyle='#17301f';ctx.fill();
  ctx.strokeStyle='#ffd23f';ctx.lineWidth=4;ctx.stroke();
  txt('★ PODIUM ★',320,96,34,'#ffd23f','center',900);
  txt('EMBER ROW',320,142,19,'#fff6d6','center',900,'rgba(23,48,31,.65)',4);
  // steps: 2 left, 1 centre highest, 3 right — names/colours = race result
  const base=566;
  const steps=[
    {p:PODIUM[0],x:52, w:172, top:base-108, fill:'#dfe6ee', edge:'#7d8a99'},
    {p:PODIUM[1],x:224,w:192, top:base-148, fill:'#ffd23f', edge:'#b8860b'},
    {p:PODIUM[2],x:416,w:172, top:base-96,  fill:'#e8a56b', edge:'#9a5a24'}];
  for(const st of steps){
    shadow(st.x+st.w/2,base+8,st.w/2,12,0.3);
    poly([[st.x,st.top],[st.x+st.w,st.top],[st.x+st.w-12,base],[st.x+12,base]],st.fill,st.edge,5);
    poly([[st.x,st.top],[st.x+st.w,st.top],[st.x+st.w-6,st.top+16],[st.x+6,st.top+16]],'rgba(255,255,255,.55)');
    txt(String(st.p.place),st.x+st.w/2,st.top+58,st.p.place===1?52:42,'#17301f','center',900);
    txt(st.p.name,st.x+st.w/2,base-16,26,
        st.p.name==='MAIZ'?'#5a3a00':st.p.suit,'center',900,
        st.p.name==='MAIZ'?null:'rgba(255,246,214,.8)',4);
  }
  podiumPerson(138,base-108,1.42,PODIUM[0],2);  // PIP silver, waving
  podiumPerson(320,base-148,1.56,PODIUM[1],1);  // EMBER gold, trophy up
  podiumPerson(502,base-96, 1.38,PODIUM[2],3);  // MAIZ bronze, arms up
}

